import type { Vendor } from '@/lib/types';
import { IDS } from './ids';

export const seedVendors: Vendor[] = [
  {
    id: IDS.VENDOR_VERCEL,
    organization_id: IDS.ORG,
    name: 'Vercel',
    category: 'hosting',
    criticality: 'critical',
    renewal_date: '2027-01-15',
    fallback_plan: 'Netlify (prepared)',
  },
  {
    id: IDS.VENDOR_SUPABASE,
    organization_id: IDS.ORG,
    name: 'Supabase',
    category: 'database',
    criticality: 'critical',
    renewal_date: '2027-03-01',
    fallback_plan: '', // trigger R008!
  },
  {
    id: IDS.VENDOR_STRIPE,
    organization_id: IDS.ORG,
    name: 'Stripe',
    category: 'payment',
    criticality: 'critical',
    renewal_date: '',
    fallback_plan: 'PayPal backup account',
  },
  {
    id: IDS.VENDOR_CLOUDFLARE,
    organization_id: IDS.ORG,
    name: 'Cloudflare',
    category: 'dns',
    criticality: 'high',
    renewal_date: '2026-11-01',
    fallback_plan: '', // trigger R008!
  },
  {
    id: IDS.VENDOR_OPENAI,
    organization_id: IDS.ORG,
    name: 'OpenAI',
    category: 'ai_provider',
    criticality: 'high',
    renewal_date: '',
    fallback_plan: 'Anthropic API backup key',
  },
];
