import { getDemoDb, getDemoOrgId } from '@/lib/data/demo-store';
import { IncidentsClient } from '@/components/incidents/IncidentsClient';

export default async function IncidentsPage() {
  const db = await getDemoDb();
  const orgId = await getDemoOrgId();
  const [assets, people, accessRecords, agents, secrets] = await Promise.all([
    db.getAssets(orgId),
    db.getPeople(orgId),
    db.getAccessRecords(orgId),
    db.getAgents(orgId),
    db.getSecrets(orgId),
  ]);

  return (
    <IncidentsClient
      assets={assets}
      people={people}
      accessRecords={accessRecords}
      agents={agents}
      secrets={secrets}
    />
  );
}
