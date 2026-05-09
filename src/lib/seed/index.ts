import type { MockAdapter } from '@/lib/db/mock-adapter';
import { IDS } from './ids';
import { seedPeople } from './people';
import { seedAssets } from './assets';
import { seedAssetLinks } from './links';
import { seedAccessRecords } from './access';
import { seedVendors } from './vendors';
import { seedAgents } from './agents';
import { seedSecrets } from './secrets';
import { seedIncidents } from './incidents';

export async function loadSeedData(db: MockAdapter): Promise<string> {
  // Clear existing data
  await db.resetAndSeed();

  // Insert organization
  db._insertOrganization({
    id: IDS.ORG,
    name: 'LotusDesk SaaS',
    industry: 'SaaS',
    size: '10-50',
    created_at: '2024-06-01T00:00:00Z',
  });

  // Insert people
  for (const person of seedPeople) {
    db._insertPerson(person);
  }

  // Insert assets
  for (const asset of seedAssets) {
    db._insertAsset(asset);
  }

  // Insert asset links
  for (const link of seedAssetLinks) {
    db._insertAssetLink(link);
  }

  // Insert access records
  for (const record of seedAccessRecords) {
    db._insertAccessRecord(record);
  }

  // Insert vendors
  for (const vendor of seedVendors) {
    db._insertVendor(vendor);
  }

  // Insert agents
  for (const agent of seedAgents) {
    db._insertAgent(agent);
  }

  // Insert secrets
  for (const secret of seedSecrets) {
    db._insertSecret(secret);
  }

  // Insert incidents
  for (const incident of seedIncidents) {
    db._insertIncident(incident);
  }

  return IDS.ORG;
}
