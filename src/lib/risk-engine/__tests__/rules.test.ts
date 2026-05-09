import { describe, it, expect } from 'vitest';
import {
  r001_criticalAssetNoBackupAdmin,
  r002_exMemberStillHasAccess,
  r003_adminWithoutMFA,
  r009_assetNotReviewed90Days,
  r010_onePersonOwnsTooManyCriticalAssets,
} from '../rules';
import { runAllRules, computeResilienceScore } from '../index';
import type { Asset, Person, AccessRecord, Vendor, AgentIdentity, SecretEntry, AssetLink, Risk } from '@/lib/types';

// Test fixtures
const orgA = 'org-a';
const orgB = 'org-b';
type RiskInput = Omit<Risk, 'id'>;

function makeRisk(overrides: Partial<RiskInput> = {}): RiskInput {
  return {
    organization_id: orgA,
    asset_id: 'asset-1',
    severity: 'critical',
    rule_id: 'R001',
    title: 'Test risk',
    recommendation: 'Fix it',
    status: 'open',
    ...overrides,
  };
}

function makeAsset(overrides: Partial<Asset> = {}): Asset {
  return {
    id: 'asset-1',
    organization_id: orgA,
    type: 'database',
    name: 'Test DB',
    owner_person_id: 'person-1',
    criticality: 'critical',
    status: 'active',
    expiry_date: '',
    notes: '',
    ...overrides,
  };
}

function makePerson(overrides: Partial<Person> = {}): Person {
  return {
    id: 'person-1',
    organization_id: orgA,
    name: 'Anh Nguyen',
    role: 'Founder',
    email: 'anh@company.com',
    status: 'active',
    ...overrides,
  };
}

function makeAccessRecord(overrides: Partial<AccessRecord> = {}): AccessRecord {
  return {
    id: 'access-1',
    organization_id: orgA,
    asset_id: 'asset-1',
    person_id: 'person-1',
    role: 'admin',
    mfa_enabled: false,
    backup_admin: false,
    last_reviewed_at: '2026-01-01',
    ...overrides,
  };
}

describe('R001: Critical asset has no backup admin', () => {
  it('flags critical asset without backup admin', () => {
    const assets = [makeAsset()];
    const records = [makeAccessRecord({ backup_admin: false })];
    const risks = r001_criticalAssetNoBackupAdmin(assets, records);
    expect(risks).toHaveLength(1);
    expect(risks[0].rule_id).toBe('R001');
    expect(risks[0].organization_id).toBe(orgA);
  });

  it('does not flag critical asset with backup admin', () => {
    const assets = [makeAsset()];
    const records = [makeAccessRecord({ backup_admin: true })];
    const risks = r001_criticalAssetNoBackupAdmin(assets, records);
    expect(risks).toHaveLength(0);
  });

  it('does not flag non-critical asset', () => {
    const assets = [makeAsset({ criticality: 'low' })];
    const records = [makeAccessRecord({ backup_admin: false })];
    const risks = r001_criticalAssetNoBackupAdmin(assets, records);
    expect(risks).toHaveLength(0);
  });
});

describe('R002: Ex-member still has access', () => {
  it('flags former member with access', () => {
    const people = [makePerson({ status: 'former' })];
    const records = [makeAccessRecord()];
    const assetMap = new Map([['asset-1', makeAsset()]]);
    const risks = r002_exMemberStillHasAccess(people, records, assetMap);
    expect(risks).toHaveLength(1);
    expect(risks[0].rule_id).toBe('R002');
    expect(risks[0].organization_id).toBe(orgA);
  });

  it('derives org from asset when asset exists', () => {
    const people = [makePerson({ status: 'former', organization_id: orgB })];
    const records = [makeAccessRecord({ organization_id: orgB })];
    const assetMap = new Map([['asset-1', makeAsset({ organization_id: orgA })]]);
    const risks = r002_exMemberStillHasAccess(people, records, assetMap);
    expect(risks[0].organization_id).toBe(orgA);
  });

  it('falls back to person org when asset not found', () => {
    const people = [makePerson({ status: 'former', organization_id: orgB })];
    const records = [makeAccessRecord()];
    const assetMap = new Map();
    const risks = r002_exMemberStillHasAccess(people, records, assetMap);
    expect(risks[0].organization_id).toBe(orgB);
  });

  it('does not flag active members', () => {
    const people = [makePerson({ status: 'active' })];
    const records = [makeAccessRecord()];
    const assetMap = new Map([['asset-1', makeAsset()]]);
    const risks = r002_exMemberStillHasAccess(people, records, assetMap);
    expect(risks).toHaveLength(0);
  });
});

describe('R003: Admin without MFA', () => {
  it('flags admin without MFA', () => {
    const records = [makeAccessRecord({ role: 'admin', mfa_enabled: false })];
    const assetMap = new Map([['asset-1', makeAsset()]]);
    const risks = r003_adminWithoutMFA(records, assetMap);
    expect(risks).toHaveLength(1);
    expect(risks[0].rule_id).toBe('R003');
    expect(risks[0].organization_id).toBe(orgA);
  });

  it('does not flag admin with MFA', () => {
    const records = [makeAccessRecord({ role: 'admin', mfa_enabled: true })];
    const assetMap = new Map([['asset-1', makeAsset()]]);
    const risks = r003_adminWithoutMFA(records, assetMap);
    expect(risks).toHaveLength(0);
  });

  it('does not flag non-admin without MFA', () => {
    const records = [makeAccessRecord({ role: 'viewer', mfa_enabled: false })];
    const assetMap = new Map([['asset-1', makeAsset()]]);
    const risks = r003_adminWithoutMFA(records, assetMap);
    expect(risks).toHaveLength(0);
  });

  it('derives org from asset', () => {
    const records = [makeAccessRecord({ role: 'admin', mfa_enabled: false, organization_id: orgB })];
    const assetMap = new Map([['asset-1', makeAsset({ organization_id: orgA })]]);
    const risks = r003_adminWithoutMFA(records, assetMap);
    expect(risks[0].organization_id).toBe(orgA);
  });
});

describe('R009: Asset not reviewed in 90+ days', () => {
  it('flags record reviewed 100+ days ago', () => {
    const oldDate = new Date();
    oldDate.setDate(oldDate.getDate() - 100);
    const records = [makeAccessRecord({ last_reviewed_at: oldDate.toISOString().split('T')[0] })];
    const assets = [makeAsset()];
    const risks = r009_assetNotReviewed90Days(records, assets);
    expect(risks).toHaveLength(1);
    expect(risks[0].rule_id).toBe('R009');
  });

  it('does not flag recently reviewed record', () => {
    const recentDate = new Date();
    recentDate.setDate(recentDate.getDate() - 30);
    const records = [makeAccessRecord({ last_reviewed_at: recentDate.toISOString().split('T')[0] })];
    const assets = [makeAsset()];
    const risks = r009_assetNotReviewed90Days(records, assets);
    expect(risks).toHaveLength(0);
  });
});

describe('R010: One person owns too many critical assets', () => {
  it('flags person owning 4+ critical assets', () => {
    const assets = [
      makeAsset({ id: 'a1', owner_person_id: 'person-1' }),
      makeAsset({ id: 'a2', owner_person_id: 'person-1' }),
      makeAsset({ id: 'a3', owner_person_id: 'person-1' }),
      makeAsset({ id: 'a4', owner_person_id: 'person-1' }),
    ];
    const people = [makePerson()];
    const risks = r010_onePersonOwnsTooManyCriticalAssets(assets, people);
    expect(risks).toHaveLength(1);
    expect(risks[0].rule_id).toBe('R010');
    expect(risks[0].organization_id).toBe(orgA);
  });

  it('does not flag person owning 3 critical assets', () => {
    const assets = [
      makeAsset({ id: 'a1', owner_person_id: 'person-1' }),
      makeAsset({ id: 'a2', owner_person_id: 'person-1' }),
      makeAsset({ id: 'a3', owner_person_id: 'person-1' }),
    ];
    const people = [makePerson()];
    const risks = r010_onePersonOwnsTooManyCriticalAssets(assets, people);
    expect(risks).toHaveLength(0);
  });
});

describe('runAllRules', () => {
  it('returns deterministic output for same input', () => {
    const ctx = {
      assets: [makeAsset()],
      people: [makePerson({ status: 'former' })],
      accessRecords: [makeAccessRecord()],
      vendors: [] as Vendor[],
      agents: [] as AgentIdentity[],
      secrets: [] as SecretEntry[],
      assetLinks: [] as AssetLink[],
    };

    const risks1 = runAllRules(ctx);
    const risks2 = runAllRules(ctx);

    expect(risks1.length).toBe(risks2.length);
    for (let i = 0; i < risks1.length; i++) {
      expect(risks1[i].rule_id).toBe(risks2[i].rule_id);
      expect(risks1[i].asset_id).toBe(risks2[i].asset_id);
      expect(risks1[i].organization_id).toBe(risks2[i].organization_id);
    }
  });

  it('does not hard-code any org ID', () => {
    const ctx = {
      assets: [makeAsset({ organization_id: 'custom-org' })],
      people: [makePerson({ status: 'former', organization_id: 'custom-org' })],
      accessRecords: [makeAccessRecord({ organization_id: 'custom-org' })],
      vendors: [] as Vendor[],
      agents: [] as AgentIdentity[],
      secrets: [] as SecretEntry[],
      assetLinks: [] as AssetLink[],
    };

    const risks = runAllRules(ctx);
    for (const risk of risks) {
      expect(risk.organization_id).not.toContain('org-lotusdesk');
      expect(risk.organization_id).not.toContain('IDS');
    }
  });
});

describe('computeResilienceScore', () => {
  it('returns 100 for no risks', () => {
    const { score } = computeResilienceScore([]);
    expect(score).toBe(100);
  });

  it('decreases score based on severity', () => {
    const risks = [
      makeRisk({ severity: 'critical' }),
      makeRisk({ severity: 'high' }),
      makeRisk({ severity: 'medium' }),
      makeRisk({ severity: 'low' }),
    ];
    const { score, breakdown } = computeResilienceScore(risks);
    expect(breakdown.critical).toBe(1);
    expect(breakdown.high).toBe(1);
    expect(breakdown.medium).toBe(1);
    expect(breakdown.low).toBe(1);
    expect(score).toBeLessThan(100);
  });

  it('clamps score at 0', () => {
    const risks = Array.from({ length: 20 }, () => makeRisk());
    const { score } = computeResilienceScore(risks);
    expect(score).toBe(0);
  });
});
