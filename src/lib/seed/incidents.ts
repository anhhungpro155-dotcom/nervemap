import type { Incident } from '@/lib/types';
import { IDS } from './ids';

let incId = 0;
const makeId = () => `incident-${String(++incId).padStart(3, '0')}`;

export const seedIncidents: Incident[] = [
  {
    id: makeId(),
    organization_id: IDS.ORG,
    type: 'founder_mfa_lost',
    selected_asset_id: IDS.ASSET_GOOGLE_WS,
    generated_runbook: '',
    created_at: '2026-05-01T10:00:00Z',
  },
  {
    id: makeId(),
    organization_id: IDS.ORG,
    type: 'contractor_departed',
    selected_asset_id: '',
    generated_runbook: '',
    created_at: '2026-04-28T14:00:00Z',
  },
  {
    id: makeId(),
    organization_id: IDS.ORG,
    type: 'api_key_leak',
    selected_asset_id: IDS.ASSET_STRIPE,
    generated_runbook: '',
    created_at: '2026-04-25T09:00:00Z',
  },
  {
    id: makeId(),
    organization_id: IDS.ORG,
    type: 'domain_expiring',
    selected_asset_id: IDS.ASSET_DOMAIN,
    generated_runbook: '',
    created_at: '2026-05-03T16:00:00Z',
  },
  {
    id: makeId(),
    organization_id: IDS.ORG,
    type: 'vendor_outage',
    selected_asset_id: IDS.ASSET_SUPABASE,
    generated_runbook: '',
    created_at: '2026-04-20T11:00:00Z',
  },
  {
    id: makeId(),
    organization_id: IDS.ORG,
    type: 'agent_misbehaving',
    selected_asset_id: IDS.ASSET_DATA_SYNC,
    generated_runbook: '',
    created_at: '2026-05-02T08:00:00Z',
  },
];
