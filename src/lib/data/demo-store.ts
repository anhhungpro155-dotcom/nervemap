import { MockAdapter } from '@/lib/db/mock-adapter';
import { loadSeedData } from '@/lib/seed';

let _db: MockAdapter | null = null;
let _orgId: string | null = null;

export async function getDemoDb(): Promise<MockAdapter> {
  if (!_db) {
    _db = new MockAdapter();
    _orgId = await loadSeedData(_db);
  }
  return _db;
}

export async function getDemoOrgId(): Promise<string> {
  if (!_orgId) {
    await getDemoDb();
  }
  return _orgId!;
}
