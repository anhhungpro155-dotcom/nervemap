'use client';

import { useState } from 'react';
import type { Asset, Person, AssetType, Criticality } from '@/lib/types';
import { Table, type Column } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { SeverityBadge } from '@/components/ui/SeverityBadge';
import { Select } from '@/components/ui/Select';
import { Input } from '@/components/ui/Input';
import { formatDate, daysUntil } from '@/lib/utils';

interface AssetTableProps {
  assets: Asset[];
  people: Person[];
}

const assetTypeLabels: Record<AssetType, string> = {
  domain: 'Domain',
  dns: 'DNS',
  hosting: 'Hosting',
  database: 'Database',
  repo: 'Repository',
  saas: 'SaaS',
  payment: 'Payment',
  ai_agent: 'AI Agent',
  api_key: 'API Key',
  backup: 'Backup',
  email: 'Email',
  communication: 'Communication',
  automation: 'Automation',
};

const typeOptions = Object.entries(assetTypeLabels).map(([value, label]) => ({ value, label }));
const criticalityOptions = [
  { value: 'critical', label: 'Critical' },
  { value: 'high', label: 'High' },
  { value: 'medium', label: 'Medium' },
  { value: 'low', label: 'Low' },
];

export function AssetTable({ assets, people }: AssetTableProps) {
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [criticalityFilter, setCriticalityFilter] = useState('');

  const peopleMap = new Map(people.map((p) => [p.id, p]));

  const filtered = assets.filter((a) => {
    if (search && !a.name.toLowerCase().includes(search.toLowerCase())) return false;
    if (typeFilter && a.type !== typeFilter) return false;
    if (criticalityFilter && a.criticality !== criticalityFilter) return false;
    return true;
  });

  const columns: Column<Asset>[] = [
    {
      key: 'name',
      header: 'Tên',
      sortable: true,
      render: (row) => (
        <div>
          <p className="font-medium text-slate-900">{row.name}</p>
          {row.notes && <p className="text-xs text-slate-500 line-clamp-1">{row.notes}</p>}
        </div>
      ),
    },
    {
      key: 'type',
      header: 'Loại',
      sortable: true,
      render: (row) => <Badge variant="default">{assetTypeLabels[row.type]}</Badge>,
    },
    {
      key: 'criticality',
      header: 'Mức quan trọng',
      sortable: true,
      render: (row) => <SeverityBadge severity={row.criticality} />,
    },
    {
      key: 'owner_person_id',
      header: 'Chủ sở hữu',
      render: (row) => {
        const owner = peopleMap.get(row.owner_person_id);
        return owner?.name ?? '—';
      },
    },
    {
      key: 'expiry_date',
      header: 'Hết hạn',
      sortable: true,
      render: (row) => {
        if (!row.expiry_date) return '—';
        const days = daysUntil(row.expiry_date);
        const isUrgent = days !== null && days <= 14;
        return (
          <span className={isUrgent ? 'font-bold text-red-600' : 'text-slate-600'}>
            {formatDate(row.expiry_date)}
            {days !== null && days <= 30 && (
              <span className="ml-1 text-xs">({days} ngày)</span>
            )}
          </span>
        );
      },
    },
  ];

  return (
    <div className="space-y-4">
      {/* Filters */}
      <div className="flex flex-wrap gap-3">
        <div className="w-64">
          <Input
            placeholder="Tìm kiếm tài sản..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="w-40">
          <Select options={typeOptions} value={typeFilter} onChange={setTypeFilter} />
        </div>
        <div className="w-40">
          <Select options={criticalityOptions} value={criticalityFilter} onChange={setCriticalityFilter} />
        </div>
      </div>

      {/* Table */}
      <Table columns={columns} data={filtered as never[]} emptyMessage="Không tìm thấy tài sản nào" />
    </div>
  );
}
