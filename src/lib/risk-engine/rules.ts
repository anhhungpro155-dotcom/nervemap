import type { Asset, Person, AccessRecord, Vendor, AgentIdentity, SecretEntry, AssetLink, Risk } from '@/lib/types';
import { isCompanyEmail } from '@/lib/utils';

type RiskInput = Omit<Risk, 'id'>;

// R001: Critical asset has no backup admin
export function r001_criticalAssetNoBackupAdmin(
  assets: Asset[],
  accessRecords: AccessRecord[]
): RiskInput[] {
  const risks: RiskInput[] = [];
  const criticalAssets = assets.filter((a) => a.criticality === 'critical');

  for (const asset of criticalAssets) {
    const hasBackupAdmin = accessRecords.some(
      (r) => r.asset_id === asset.id && r.backup_admin === true
    );
    if (!hasBackupAdmin) {
      risks.push({
        organization_id: asset.organization_id,
        asset_id: asset.id,
        severity: 'critical',
        rule_id: 'R001',
        title: `Tài sản critical "${asset.name}" không có backup admin`,
        recommendation: 'Thêm secondary owner với MFA enabled',
        status: 'open',
      });
    }
  }
  return risks;
}

// R002: Ex-member still has access
export function r002_exMemberStillHasAccess(
  people: Person[],
  accessRecords: AccessRecord[],
  assetMap: Map<string, Asset>
): RiskInput[] {
  const risks: RiskInput[] = [];
  const formerPeople = people.filter((p) => p.status === 'former');

  for (const person of formerPeople) {
    const records = accessRecords.filter((r) => r.person_id === person.id);
    for (const record of records) {
      const asset = assetMap.get(record.asset_id);
      risks.push({
        organization_id: asset?.organization_id ?? person.organization_id,
        asset_id: record.asset_id,
        severity: 'critical',
        rule_id: 'R002',
        title: `Nhân viên cũ "${person.name}" vẫn có quyền truy cập`,
        recommendation: 'Thu hồi quyền truy cập và rotate secrets liên quan',
        status: 'open',
      });
    }
  }
  return risks;
}

// R003: Admin account without MFA
export function r003_adminWithoutMFA(
  accessRecords: AccessRecord[],
  assetMap: Map<string, Asset>
): RiskInput[] {
  const risks: RiskInput[] = [];
  const adminNoMfa = accessRecords.filter(
    (r) => r.role === 'admin' && !r.mfa_enabled
  );

  for (const record of adminNoMfa) {
    const asset = assetMap.get(record.asset_id);
    risks.push({
      organization_id: asset?.organization_id ?? record.organization_id,
      asset_id: record.asset_id,
      severity: 'critical',
      rule_id: 'R003',
      title: `Tài khoản admin không bật MFA`,
      recommendation: 'Bật MFA và lưu recovery codes',
      status: 'open',
    });
  }
  return risks;
}

// R004: Domain/payment/repo on personal email
export function r004_assetOnPersonalEmail(
  assets: Asset[],
  people: Person[]
): RiskInput[] {
  const risks: RiskInput[] = [];
  const relevantTypes = ['domain', 'payment', 'repo'];
  const relevantAssets = assets.filter((a) => relevantTypes.includes(a.type));

  for (const asset of relevantAssets) {
    const owner = people.find((p) => p.id === asset.owner_person_id);
    if (owner && !isCompanyEmail(owner.email)) {
      risks.push({
        organization_id: asset.organization_id,
        asset_id: asset.id,
        severity: 'high',
        rule_id: 'R004',
        title: `"${asset.name}" được quản lý bởi email cá nhân`,
        recommendation: 'Chuyển ownership sang email công ty',
        status: 'open',
      });
    }
  }
  return risks;
}

// R005: Database not linked to backup asset
export function r005_databaseNoBackup(
  assets: Asset[],
  assetLinks: AssetLink[]
): RiskInput[] {
  const risks: RiskInput[] = [];
  const databases = assets.filter((a) => a.type === 'database');

  for (const db of databases) {
    const hasBackup = assetLinks.some(
      (l) =>
        (l.source_asset_id === db.id || l.target_asset_id === db.id) &&
        l.relation_type === 'backed_up_by'
    );
    if (!hasBackup) {
      risks.push({
        organization_id: db.organization_id,
        asset_id: db.id,
        severity: 'critical',
        rule_id: 'R005',
        title: `Database "${db.name}" không có backup linked`,
        recommendation: 'Tạo backup asset và test restore định kỳ',
        status: 'open',
      });
    }
  }
  return risks;
}

// R006: API key with no owner or expiry
export function r006_apiKeyNoOwnerOrExpiry(
  secrets: SecretEntry[]
): RiskInput[] {
  const risks: RiskInput[] = [];

  for (const secret of secrets) {
    if (!secret.owner_person_id || !secret.expiry_date) {
      const issue = !secret.owner_person_id ? 'không có owner' : 'không có expiry date';
      risks.push({
        organization_id: secret.organization_id,
        asset_id: secret.asset_id,
        severity: 'high',
        rule_id: 'R006',
        title: `Secret "${secret.name}" ${issue}`,
        recommendation: 'Gán owner, đặt expiry, lên lịch rotation',
        status: 'open',
      });
    }
  }
  return risks;
}

// R007: AI agent with prod access but no kill switch
export function r007_agentProdAccessNoKillSwitch(
  agents: AgentIdentity[]
): RiskInput[] {
  const risks: RiskInput[] = [];

  for (const agent of agents) {
    const hasProdAccess = agent.permissions.toLowerCase().includes('prod');
    const hasKillSwitch = agent.kill_switch_url !== '';

    if (hasProdAccess && !hasKillSwitch) {
      risks.push({
        organization_id: agent.organization_id,
        asset_id: '',
        severity: 'critical',
        rule_id: 'R007',
        title: `AI Agent "${agent.name}" có quyền prod nhưng không có kill switch`,
        recommendation: 'Thêm kill switch và giảm permissions',
        status: 'open',
      });
    }
  }
  return risks;
}

// R008: Critical vendor with no fallback plan
export function r008_criticalVendorNoFallback(
  vendors: Vendor[]
): RiskInput[] {
  const risks: RiskInput[] = [];
  const criticalVendors = vendors.filter((v) => v.criticality === 'critical');

  for (const vendor of criticalVendors) {
    if (!vendor.fallback_plan) {
      risks.push({
        organization_id: vendor.organization_id,
        asset_id: '',
        severity: 'high',
        rule_id: 'R008',
        title: `Vendor critical "${vendor.name}" không có fallback plan`,
        recommendation: 'Tạo fallback route và liên hệ khẩn cấp',
        status: 'open',
      });
    }
  }
  return risks;
}

// R009: Asset not reviewed for access in 90+ days
export function r009_assetNotReviewed90Days(
  accessRecords: AccessRecord[],
  assets: Asset[]
): RiskInput[] {
  const risks: RiskInput[] = [];
  const now = new Date();

  for (const record of accessRecords) {
    if (!record.last_reviewed_at) continue;
    const reviewed = new Date(record.last_reviewed_at);
    const daysSince = Math.floor((now.getTime() - reviewed.getTime()) / (1000 * 60 * 60 * 24));

    if (daysSince > 90) {
      const asset = assets.find((a) => a.id === record.asset_id);
      risks.push({
        organization_id: asset?.organization_id ?? record.organization_id,
        asset_id: record.asset_id,
        severity: 'medium',
        rule_id: 'R009',
        title: `Quyền truy cập chưa được review trong ${daysSince} ngày`,
        recommendation: 'Thực hiện access review ngay',
        status: 'open',
      });
    }
  }
  return risks;
}

// R010: One person owns too many critical assets
export function r010_onePersonOwnsTooManyCriticalAssets(
  assets: Asset[],
  people: Person[]
): RiskInput[] {
  const risks: RiskInput[] = [];
  const criticalAssets = assets.filter((a) => a.criticality === 'critical');

  // Count critical assets per person
  const countMap = new Map<string, number>();
  for (const asset of criticalAssets) {
    countMap.set(asset.owner_person_id, (countMap.get(asset.owner_person_id) ?? 0) + 1);
  }

  for (const [personId, count] of countMap) {
    if (count > 3) {
      const person = people.find((p) => p.id === personId);
      risks.push({
        organization_id: person?.organization_id ?? '',
        asset_id: '',
        severity: 'high',
        rule_id: 'R010',
        title: `"${person?.name ?? 'Unknown'}" sở hữu ${count} tài sản critical`,
        recommendation: 'Phân phối ownership cho secondary owners',
        status: 'open',
      });
    }
  }
  return risks;
}
