import { getDemoDb, getDemoOrgId } from '@/lib/data/demo-store';
import { runAllRules, computeResilienceScore } from '@/lib/risk-engine';
import { Card } from '@/components/ui/Card';
import { ResilienceScoreCard } from '@/components/dashboard/ResilienceScoreCard';
import { CriticalRisksCard } from '@/components/dashboard/CriticalRisksCard';
import { ExpiringAssetsCard } from '@/components/dashboard/ExpiringAssetsCard';
import { QuickActionsCard } from '@/components/dashboard/QuickActionsCard';

export default async function DashboardPage() {
  const db = await getDemoDb();
  const orgId = await getDemoOrgId();

  // Fetch all data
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

  // Run risk engine
  const rawRisks = runAllRules({
    assets,
    people,
    accessRecords,
    vendors,
    agents,
    secrets,
    assetLinks,
  });

  const { score, breakdown } = computeResilienceScore(rawRisks);

  // Persist risks to DB and get back with IDs
  const risks = await db.upsertRisks(rawRisks);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Dashboard</h2>
        <p className="text-sm text-slate-500">
          Tổng quan tình trạng resilience của LotusDesk SaaS
        </p>
      </div>

      {/* Grid */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Resilience Score */}
        <Card title="Resilience Score" className="lg:row-span-2">
          <ResilienceScoreCard score={score} breakdown={breakdown} />
        </Card>

        {/* Critical Risks */}
        <Card
          title="Rủi ro Critical"
          variant="danger"
          action={
            <span className="text-sm font-bold text-red-600">
              {breakdown.critical} risks
            </span>
          }
        >
          <CriticalRisksCard risks={risks} />
        </Card>

        {/* Expiring Assets */}
        <Card title="Tài sản sắp hết hạn" variant="warning">
          <ExpiringAssetsCard assets={assets} />
        </Card>
      </div>

      {/* Quick Actions */}
      <Card title="Thao tác nhanh">
        <QuickActionsCard />
      </Card>

      {/* Summary Stats */}
      <div className="grid gap-4 sm:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-4 text-center">
          <p className="text-2xl font-bold text-slate-900">{assets.length}</p>
          <p className="text-xs text-slate-500">Tài sản</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4 text-center">
          <p className="text-2xl font-bold text-slate-900">{people.length}</p>
          <p className="text-xs text-slate-500">Nhân sự</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4 text-center">
          <p className="text-2xl font-bold text-slate-900">{assetLinks.length}</p>
          <p className="text-xs text-slate-500">Kết nối</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4 text-center">
          <p className="text-2xl font-bold text-slate-900">{risks.length}</p>
          <p className="text-xs text-slate-500">Rủi ro</p>
        </div>
      </div>
    </div>
  );
}
