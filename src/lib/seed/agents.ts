import type { AgentIdentity } from '@/lib/types';
import { IDS } from './ids';

export const seedAgents: AgentIdentity[] = [
  {
    id: IDS.AGENT_SUPPORT_BOT,
    organization_id: IDS.ORG,
    name: 'Support Bot',
    purpose: 'Customer support via Intercom',
    owner_person_id: IDS.PERSON_CUC,
    permissions: 'read:customers,read:docs',
    kill_switch_url: 'https://intercom.com/admin/bot/disable',
    status: 'active',
  },
  {
    id: IDS.AGENT_BILLING,
    organization_id: IDS.ORG,
    name: 'Billing Automation',
    purpose: 'Auto-charge and invoice',
    owner_person_id: IDS.PERSON_PHUONG,
    permissions: 'write:stripe,read:customers',
    kill_switch_url: 'https://zapier.com/app/zaps',
    status: 'active',
  },
  {
    id: IDS.AGENT_DATA_SYNC,
    organization_id: IDS.ORG,
    name: 'Data Sync Worker',
    purpose: 'Sync production data to analytics',
    owner_person_id: IDS.PERSON_CUC,
    permissions: 'prod:read:database,write:analytics',
    kill_switch_url: '', // trigger R007!
    status: 'active',
  },
  {
    id: IDS.AGENT_GH_AUTO,
    organization_id: IDS.ORG,
    name: 'GitHub Automation',
    purpose: 'CI/CD and auto-deploy',
    owner_person_id: IDS.PERSON_BAO,
    permissions: 'write:repo,deploy:vercel',
    kill_switch_url: 'https://github.com/lotusdesk/settings/actions',
    status: 'active',
  },
];
