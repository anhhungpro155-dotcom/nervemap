import type { Asset, Person, AccessRecord, Vendor, AgentIdentity, SecretEntry, AssetLink, Risk } from '@/lib/types';
import {
  r001_criticalAssetNoBackupAdmin,
  r002_exMemberStillHasAccess,
  r003_adminWithoutMFA,
  r004_assetOnPersonalEmail,
  r005_databaseNoBackup,
  r006_apiKeyNoOwnerOrExpiry,
  r007_agentProdAccessNoKillSwitch,
  r008_criticalVendorNoFallback,
  r009_assetNotReviewed90Days,
  r010_onePersonOwnsTooManyCriticalAssets,
} from './rules';

export interface RiskContext {
  assets: Asset[];
  people: Person[];
  accessRecords: AccessRecord[];
  vendors: Vendor[];
  agents: AgentIdentity[];
  secrets: SecretEntry[];
  assetLinks: AssetLink[];
}

export function runAllRules(ctx: RiskContext): Omit<Risk, 'id'>[] {
  const assetMap = new Map(ctx.assets.map((a) => [a.id, a]));
  const risks: Omit<Risk, 'id'>[] = [];

  risks.push(...r001_criticalAssetNoBackupAdmin(ctx.assets, ctx.accessRecords));
  risks.push(...r002_exMemberStillHasAccess(ctx.people, ctx.accessRecords, assetMap));
  risks.push(...r003_adminWithoutMFA(ctx.accessRecords, assetMap));
  risks.push(...r004_assetOnPersonalEmail(ctx.assets, ctx.people));
  risks.push(...r005_databaseNoBackup(ctx.assets, ctx.assetLinks));
  risks.push(...r006_apiKeyNoOwnerOrExpiry(ctx.secrets));
  risks.push(...r007_agentProdAccessNoKillSwitch(ctx.agents));
  risks.push(...r008_criticalVendorNoFallback(ctx.vendors));
  risks.push(...r009_assetNotReviewed90Days(ctx.accessRecords, ctx.assets));
  risks.push(...r010_onePersonOwnsTooManyCriticalAssets(ctx.assets, ctx.people));

  return risks;
}

export { computeResilienceScore } from './scorer';
