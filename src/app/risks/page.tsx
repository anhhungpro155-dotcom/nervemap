import { getDemoDb, getDemoOrgId } from '@/lib/data/demo-store';
import { runAllRules, computeResilienceScore } from '@/lib/risk-engine';
import { RiskBoard } from '@/components/risks/RiskBoard';

export default async function RisksPage() {
  const db = await getDemoDb();
  const orgId = await getDemoOrgId();
  const [assets, people, accessRecords, vendors, agents, secrets, assetLinks] =
    await Promise.all([
      db.getAssets(orgId),
      db.getPeople(orgId),
      db.getAccessRecords(orgId),
      db.getVendors(orgId),
      db.getAgents(orgId),
      db.getSecrets(orgId),
      db.getAssetLinks(orgId),
    ]);

  const rawRisks = runAllRules({
    assets, people, accessRecords, vendors, agents, secrets, assetLinks,
  });

  const risks = await db.upsertRisks(rawRisks);
  const { score, breakdown } = computeResilienceScore(rawRisks);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Rủi ro</h2>
          <p className="text-sm text-slate-500">
            Bảng điều khiển rủi ro — Resilience Score: {score}/100
          </p>
        </div>
        <div className="flex gap-2">
          <span className="rounded-full bg-red-100 px-3 py-1 text-sm font-medium text-red-700">
            {breakdown.critical} Critical
          </span>
          <span className="rounded-full bg-orange-100 px-3 py-1 text-sm font-medium text-orange-700">
            {breakdown.high} High
          </span>
          <span className="rounded-full bg-yellow-100 px-3 py-1 text-sm font-medium text-yellow-700">
            {breakdown.medium} Medium
          </span>
        </div>
      </div>

      <RiskBoard risks={risks} assets={assets} />
    </div>
  );
}
