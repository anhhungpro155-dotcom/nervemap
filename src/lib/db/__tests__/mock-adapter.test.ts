import { describe, it, expect, beforeEach } from 'vitest';
import { MockAdapter } from '../mock-adapter';

describe('MockAdapter', () => {
  let db: MockAdapter;

  beforeEach(() => {
    db = new MockAdapter();
  });

  describe('getAccessRecords', () => {
    it('filters records by organization_id', async () => {
      // Insert records for two orgs
      await db.createAccessRecord({
        organization_id: 'org-a',
        asset_id: 'asset-1',
        person_id: 'person-1',
        role: 'admin',
        mfa_enabled: false,
        backup_admin: false,
        last_reviewed_at: '',
      });
      await db.createAccessRecord({
        organization_id: 'org-b',
        asset_id: 'asset-2',
        person_id: 'person-2',
        role: 'viewer',
        mfa_enabled: true,
        backup_admin: false,
        last_reviewed_at: '',
      });

      const orgARecords = await db.getAccessRecords('org-a');
      const orgBRecords = await db.getAccessRecords('org-b');

      expect(orgARecords).toHaveLength(1);
      expect(orgARecords[0].organization_id).toBe('org-a');
      expect(orgBRecords).toHaveLength(1);
      expect(orgBRecords[0].organization_id).toBe('org-b');
    });

    it('returns empty array for org with no records', async () => {
      const records = await db.getAccessRecords('nonexistent-org');
      expect(records).toHaveLength(0);
    });
  });

  describe('createAsset / getAssets', () => {
    it('creates and retrieves asset', async () => {
      const asset = await db.createAsset({
        organization_id: 'org-a',
        type: 'database',
        name: 'Test DB',
        owner_person_id: 'person-1',
        criticality: 'critical',
        status: 'active',
        expiry_date: '',
        notes: '',
      });

      expect(asset.id).toBeTruthy();
      expect(asset.name).toBe('Test DB');

      const assets = await db.getAssets('org-a');
      expect(assets).toHaveLength(1);
      expect(assets[0].id).toBe(asset.id);
    });

    it('filters assets by org', async () => {
      await db.createAsset({
        organization_id: 'org-a',
        type: 'database',
        name: 'DB A',
        owner_person_id: 'person-1',
        criticality: 'critical',
        status: 'active',
        expiry_date: '',
        notes: '',
      });
      await db.createAsset({
        organization_id: 'org-b',
        type: 'hosting',
        name: 'Host B',
        owner_person_id: 'person-2',
        criticality: 'low',
        status: 'active',
        expiry_date: '',
        notes: '',
      });

      const orgAAssets = await db.getAssets('org-a');
      const orgBAssets = await db.getAssets('org-b');

      expect(orgAAssets).toHaveLength(1);
      expect(orgAAssets[0].name).toBe('DB A');
      expect(orgBAssets).toHaveLength(1);
      expect(orgBAssets[0].name).toBe('Host B');
    });
  });

  describe('resetAndSeed', () => {
    it('clears all data', async () => {
      await db.createAsset({
        organization_id: 'org-a',
        type: 'database',
        name: 'Test DB',
        owner_person_id: 'person-1',
        criticality: 'critical',
        status: 'active',
        expiry_date: '',
        notes: '',
      });

      await db.resetAndSeed();

      const assets = await db.getAssets('org-a');
      expect(assets).toHaveLength(0);
    });
  });

  describe('getAccessRecordsByAsset', () => {
    it('filters by both org and asset', async () => {
      const base = {
        role: 'admin',
        mfa_enabled: false,
        backup_admin: false,
        last_reviewed_at: '',
      };
      await db.createAccessRecord({ ...base, organization_id: 'org-a', asset_id: 'asset-shared', person_id: 'p1' });
      await db.createAccessRecord({ ...base, organization_id: 'org-b', asset_id: 'asset-shared', person_id: 'p2' });

      const orgARecords = await db.getAccessRecordsByAsset('org-a', 'asset-shared');
      const orgBRecords = await db.getAccessRecordsByAsset('org-b', 'asset-shared');

      expect(orgARecords).toHaveLength(1);
      expect(orgARecords[0].organization_id).toBe('org-a');
      expect(orgBRecords).toHaveLength(1);
      expect(orgBRecords[0].organization_id).toBe('org-b');
    });
  });

  describe('getAccessRecordsByPerson', () => {
    it('filters by both org and person', async () => {
      const base = {
        role: 'admin',
        mfa_enabled: false,
        backup_admin: false,
        last_reviewed_at: '',
      };
      await db.createAccessRecord({ ...base, organization_id: 'org-a', asset_id: 'a1', person_id: 'person-shared' });
      await db.createAccessRecord({ ...base, organization_id: 'org-b', asset_id: 'a2', person_id: 'person-shared' });

      const orgARecords = await db.getAccessRecordsByPerson('org-a', 'person-shared');
      const orgBRecords = await db.getAccessRecordsByPerson('org-b', 'person-shared');

      expect(orgARecords).toHaveLength(1);
      expect(orgARecords[0].organization_id).toBe('org-a');
      expect(orgBRecords).toHaveLength(1);
      expect(orgBRecords[0].organization_id).toBe('org-b');
    });
  });

  describe('upsertRisks', () => {
    it('inserts risks and returns with IDs', async () => {
      const risks = await db.upsertRisks([
        {
          organization_id: 'org-a',
          asset_id: 'asset-1',
          severity: 'critical',
          rule_id: 'R001',
          title: 'Test risk',
          recommendation: 'Fix it',
          status: 'open',
        },
      ]);

      expect(risks).toHaveLength(1);
      expect(risks[0].id).toBeTruthy();
      expect(risks[0].rule_id).toBe('R001');
    });
  });
});
