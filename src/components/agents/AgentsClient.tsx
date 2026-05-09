'use client';

import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Table, type Column } from '@/components/ui/Table';
import { Bot, Key, Check, X, ExternalLink } from 'lucide-react';
import type { AgentIdentity, SecretEntry, Person } from '@/lib/types';

interface AgentsClientProps {
  agents: AgentIdentity[];
  secrets: SecretEntry[];
  people: Person[];
}

export function AgentsClient({ agents, secrets, people }: AgentsClientProps) {
  const peopleMap = new Map(people.map((p) => [p.id, p]));

  const agentColumns: Column<AgentIdentity>[] = [
    {
      key: 'name',
      header: 'Tên Agent',
      render: (row) => (
        <div className="flex items-center gap-2">
          <Bot className="h-4 w-4 text-purple-600" />
          <span className="font-medium text-slate-900">{row.name}</span>
        </div>
      ),
    },
    { key: 'purpose', header: 'Mục đích' },
    {
      key: 'owner_person_id',
      header: 'Owner',
      render: (row) => peopleMap.get(row.owner_person_id)?.name ?? '—',
    },
    {
      key: 'permissions',
      header: 'Permissions',
      render: (row) => (
        <code className="rounded bg-slate-100 px-2 py-0.5 text-xs">{row.permissions}</code>
      ),
    },
    {
      key: 'kill_switch_url',
      header: 'Kill Switch',
      render: (row) =>
        row.kill_switch_url ? (
          <a href={row.kill_switch_url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-green-600">
            <Check className="h-4 w-4" />
            <ExternalLink className="h-3 w-3" />
          </a>
        ) : (
          <span className="inline-flex items-center gap-1 text-red-600">
            <X className="h-4 w-4" />
            <span className="text-xs font-medium">Thiếu!</span>
          </span>
        ),
    },
    {
      key: 'status',
      header: 'Trạng thái',
      render: (row) => <Badge variant={row.status === 'active' ? 'default' : 'critical'}>{row.status}</Badge>,
    },
  ];

  const secretColumns: Column<SecretEntry>[] = [
    {
      key: 'name',
      header: 'Tên Secret',
      render: (row) => (
        <div className="flex items-center gap-2">
          <Key className="h-4 w-4 text-amber-600" />
          <span className="font-medium text-slate-900">{row.name}</span>
        </div>
      ),
    },
    {
      key: 'owner_person_id',
      header: 'Owner',
      render: (row) => {
        const owner = row.owner_person_id ? peopleMap.get(row.owner_person_id) : null;
        return owner ? (
          <span>{owner.name}</span>
        ) : (
          <span className="text-red-600 font-medium">Không có owner!</span>
        );
      },
    },
    {
      key: 'expiry_date',
      header: 'Expiry',
      render: (row) =>
        row.expiry_date ? (
          <span>{row.expiry_date}</span>
        ) : (
          <span className="text-red-600 font-medium">Không có expiry!</span>
        ),
    },
    { key: 'storage_location', header: 'Lưu trữ' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">AI / Bot Registry</h2>
        <p className="text-sm text-slate-500">
          Quản lý AI agent, bot và automation
        </p>
      </div>

      <Card title="Agents & Automation">
        <Table columns={agentColumns as never[]} data={agents as never[]} />
      </Card>

      <Card title="Secrets Registry">
        <Table columns={secretColumns as never[]} data={secrets as never[]} />
      </Card>
    </div>
  );
}
