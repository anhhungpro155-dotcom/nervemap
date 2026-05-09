import Link from 'next/link';
import { Plus } from 'lucide-react';
import { getDemoDb, getDemoOrgId } from '@/lib/data/demo-store';
import { Button } from '@/components/ui/Button';
import { AssetTable } from '@/components/assets/AssetTable';

export default async function AssetsPage() {
  const db = await getDemoDb();
  const orgId = await getDemoOrgId();
  const [assets, people] = await Promise.all([
    db.getAssets(orgId),
    db.getPeople(orgId),
  ]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Tài sản</h2>
          <p className="text-sm text-slate-500">
            Quản lý tài sản công nghệ của tổ chức
          </p>
        </div>
        <Link href="/assets/new">
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Thêm tài sản
          </Button>
        </Link>
      </div>

      <AssetTable assets={assets} people={people} />
    </div>
  );
}
