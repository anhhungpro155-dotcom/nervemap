import { getDemoDb, getDemoOrgId } from '@/lib/data/demo-store';
import { runAllRules } from '@/lib/risk-engine';
import { DependencyGraph } from '@/components/graph/DependencyGraph';

export default async function GraphPage() {
  const db = await getDemoDb();
  const orgId = await getDemoOrgId();
  const [assets, people, vendors, assetLinks, accessRecords, agents, secrets] =
    await Promise.all([
      db.getAssets(orgId),
      db.getPeople(orgId),
      db.getVendors(orgId),
      db.getAssetLinks(orgId),
      db.getAccessRecords(orgId),
      db.getAgents(orgId),
      db.getSecrets(orgId),
    ]);

  const risks = runAllRules({
    assets,
    people,
    accessRecords,
    vendors,
    agents,
    secrets,
    assetLinks,
  });

  // Build risk set for asset coloring
  const riskedAssetIds = new Set(
    risks.filter((r) => r.status === 'open').map((r) => r.asset_id)
  );

  return (
    <div className="h-[calc(100vh-var(--header-height)-3rem)]">
      <DependencyGraph
        assets={assets}
        people={people}
        vendors={vendors}
        assetLinks={assetLinks}
        accessRecords={accessRecords}
        riskedAssetIds={riskedAssetIds}
      />
    </div>
  );
}
