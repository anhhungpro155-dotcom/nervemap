import { getDemoDb, getDemoOrgId } from '@/lib/data/demo-store';
import { AssetForm } from '@/components/assets/AssetForm';

export default async function NewAssetPage() {
  const db = await getDemoDb();
  const orgId = await getDemoOrgId();
  const people = await db.getPeople(orgId);

  return <AssetForm people={people} />;
}
