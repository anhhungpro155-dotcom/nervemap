'use client';

import type { AccessRecord, Person, Asset } from '@/lib/types';
import { Table, type Column } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { Check, X } from 'lucide-react';
import { formatDate } from '@/lib/utils';

interface AccessTableProps {
  accessRecords: AccessRecord[];
  people: Person[];
  assets: Asset[];
}

export function AccessTable({ accessRecords, people, assets }: AccessTableProps) {
  const peopleMap = new Map(people.map((p) => [p.id, p]));
  const assetMap = new Map(assets.map((a) => [a.id, a]));

  const columns: Column<AccessRecord & { personName?: string; assetName?: string }>[] = [
    {
      key: 'personName',
      header: 'Người',
      sortable: true,
      render: (row) => {
        const person = peopleMap.get(row.person_id);
        const isFormer = person?.status === 'former';
        return (
          <div className="flex items-center gap-2">
            <span className={isFormer ? 'font-medium text-red-600' : 'font-medium text-slate-900'}>
              {person?.name ?? '—'}
            </span>
            {isFormer && <Badge variant="critical">Đã nghỉ</Badge>}
          </div>
        );
      },
    },
    {
      key: 'assetName',
      header: 'Tài sản',
      sortable: true,
      render: (row) => {
        const asset = assetMap.get(row.asset_id);
        return asset?.name ?? '—';
      },
    },
    {
      key: 'role',
      header: 'Vai trò',
      sortable: true,
      render: (row) => (
        <Badge variant={row.role === 'admin' ? 'high' : 'default'}>
          {row.role}
        </Badge>
      ),
    },
    {
      key: 'mfa_enabled',
      header: 'MFA',
      render: (row) =>
        row.mfa_enabled ? (
          <Check className="h-4 w-4 text-green-600" />
        ) : (
          <X className="h-4 w-4 text-red-600" />
        ),
    },
    {
      key: 'backup_admin',
      header: 'Backup Admin',
      render: (row) =>
        row.backup_admin ? (
          <Check className="h-4 w-4 text-green-600" />
        ) : (
          <X className="h-4 w-4 text-slate-400" />
        ),
    },
    {
      key: 'last_reviewed_at',
      header: 'Review cuối',
      sortable: true,
      render: (row) => formatDate(row.last_reviewed_at),
    },
  ];

  const enriched = accessRecords.map((r) => ({
    ...r,
    personName: peopleMap.get(r.person_id)?.name ?? '',
    assetName: assetMap.get(r.asset_id)?.name ?? '',
  }));

  return (
    <Table
      columns={columns as never[]}
      data={enriched as never[]}
      emptyMessage="Không có quyền truy cập nào"
    />
  );
}
