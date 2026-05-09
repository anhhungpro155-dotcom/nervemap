import { getDemoDb, getDemoOrgId } from '@/lib/data/demo-store';
import { AgentsClient } from '@/components/agents/AgentsClient';

export default async function AgentsPage() {
  const db = await getDemoDb();
  const orgId = await getDemoOrgId();
  const [agents, secrets, people] = await Promise.all([
    db.getAgents(orgId),
    db.getSecrets(orgId),
    db.getPeople(orgId),
  ]);

  return <AgentsClient agents={agents} secrets={secrets} people={people} />;
}
