import { getDemoDb, getDemoOrgId } from '@/lib/data/demo-store';
import { PeopleList } from '@/components/people/PeopleList';
import { AccessTable } from '@/components/people/AccessTable';

export default async function PeoplePage() {
  const db = await getDemoDb();
  const orgId = await getDemoOrgId();
  const [people, accessRecords, assets] = await Promise.all([
    db.getPeople(orgId),
    db.getAccessRecords(orgId),
    db.getAssets(orgId),
  ]);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Nhân sự</h2>
        <p className="text-sm text-slate-500">
          Danh sách nhân sự và quyền truy cập
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <PeopleList people={people} accessRecords={accessRecords} />
        </div>
        <div className="lg:col-span-2">
          <AccessTable accessRecords={accessRecords} people={people} assets={assets} />
        </div>
      </div>
    </div>
  );
}
