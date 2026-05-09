'use client';

import { useState } from 'react';
import type { IncidentType } from '@/lib/incidents/simulator';
import { Button } from '@/components/ui/Button';
import { Select } from '@/components/ui/Select';
import { Zap } from 'lucide-react';

interface IncidentFormProps {
  scenario: IncidentType;
  onSimulate: (scenario: IncidentType, assetId: string | null) => void;
}

const assetOptions: Record<IncidentType, { value: string; label: string }[]> = {
  founder_mfa_lost: [
    { value: 'asset-googlews-006', label: 'Google Workspace' },
    { value: 'asset-github-005', label: 'GitHub' },
    { value: 'asset-stripe-007', label: 'Stripe' },
  ],
  contractor_departed: [
    { value: 'asset-github-005', label: 'GitHub' },
    { value: 'asset-supabase-004', label: 'Supabase' },
  ],
  api_key_leak: [
    { value: 'asset-stripe-007', label: 'Stripe API Key' },
    { value: 'asset-openai-010', label: 'OpenAI API Key' },
  ],
  domain_expiring: [
    { value: 'asset-domain-001', label: 'lotusdesk.io' },
  ],
  vendor_outage: [
    { value: 'asset-supabase-004', label: 'Supabase' },
    { value: 'asset-vercel-003', label: 'Vercel' },
  ],
  agent_misbehaving: [
    { value: 'asset-datasync-016', label: 'Data Sync Worker' },
    { value: 'asset-supportbot-013', label: 'Support Bot' },
  ],
};

export function IncidentForm({ scenario, onSimulate }: IncidentFormProps) {
  const [assetId, setAssetId] = useState<string>('');

  const options = assetOptions[scenario] ?? [];

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6">
      <h3 className="mb-4 text-lg font-semibold text-slate-900">Cấu hình mô phỏng</h3>

      <div className="flex items-end gap-4">
        <div className="w-64">
          <Select
            label="Tài sản liên quan"
            options={options}
            value={assetId}
            onChange={setAssetId}
          />
        </div>

        <Button onClick={() => onSimulate(scenario, assetId || null)}>
          <Zap className="mr-2 h-4 w-4" />
          Mô phỏng sự cố
        </Button>
      </div>
    </div>
  );
}
