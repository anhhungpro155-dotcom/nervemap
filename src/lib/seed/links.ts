import type { AssetLink } from '@/lib/types';
import { IDS } from './ids';

let linkId = 0;
const makeId = () => `link-${String(++linkId).padStart(3, '0')}`;

export const seedAssetLinks: AssetLink[] = [
  // Domain → Cloudflare (depends_on)
  { id: makeId(), organization_id: IDS.ORG, source_asset_id: IDS.ASSET_DOMAIN, target_asset_id: IDS.ASSET_CLOUDFLARE, relation_type: 'depends_on' },
  // Domain → Google Workspace (linked_to)
  { id: makeId(), organization_id: IDS.ORG, source_asset_id: IDS.ASSET_DOMAIN, target_asset_id: IDS.ASSET_GOOGLE_WS, relation_type: 'linked_to' },
  // Vercel → GitHub (depends_on)
  { id: makeId(), organization_id: IDS.ORG, source_asset_id: IDS.ASSET_VERCEL, target_asset_id: IDS.ASSET_GITHUB, relation_type: 'depends_on' },
  // Vercel → Supabase (depends_on)
  { id: makeId(), organization_id: IDS.ORG, source_asset_id: IDS.ASSET_VERCEL, target_asset_id: IDS.ASSET_SUPABASE, relation_type: 'depends_on' },
  // Production DB → Supabase (linked_to)
  { id: makeId(), organization_id: IDS.ORG, source_asset_id: IDS.ASSET_PROD_DB, target_asset_id: IDS.ASSET_SUPABASE, relation_type: 'linked_to' },
  // GitHub Actions → GitHub (depends_on)
  { id: makeId(), organization_id: IDS.ORG, source_asset_id: IDS.ASSET_GH_ACTIONS, target_asset_id: IDS.ASSET_GITHUB, relation_type: 'depends_on' },
  // GitHub Actions → Vercel (authenticates_via)
  { id: makeId(), organization_id: IDS.ORG, source_asset_id: IDS.ASSET_GH_ACTIONS, target_asset_id: IDS.ASSET_VERCEL, relation_type: 'authenticates_via' },
  // Stripe → Google Workspace (authenticates_via)
  { id: makeId(), organization_id: IDS.ORG, source_asset_id: IDS.ASSET_STRIPE, target_asset_id: IDS.ASSET_GOOGLE_WS, relation_type: 'authenticates_via' },
  // Support Bot → OpenAI API (depends_on)
  { id: makeId(), organization_id: IDS.ORG, source_asset_id: IDS.ASSET_SUPPORT_BOT, target_asset_id: IDS.ASSET_OPENAI, relation_type: 'depends_on' },
  // Support Bot → Production DB (depends_on)
  { id: makeId(), organization_id: IDS.ORG, source_asset_id: IDS.ASSET_SUPPORT_BOT, target_asset_id: IDS.ASSET_PROD_DB, relation_type: 'depends_on' },
  // Billing Bot → Stripe (depends_on)
  { id: makeId(), organization_id: IDS.ORG, source_asset_id: IDS.ASSET_BILLING_BOT, target_asset_id: IDS.ASSET_STRIPE, relation_type: 'depends_on' },
  // Billing Bot → Production DB (depends_on)
  { id: makeId(), organization_id: IDS.ORG, source_asset_id: IDS.ASSET_BILLING_BOT, target_asset_id: IDS.ASSET_PROD_DB, relation_type: 'depends_on' },
  // Data Sync Worker → Production DB (depends_on)
  { id: makeId(), organization_id: IDS.ORG, source_asset_id: IDS.ASSET_DATA_SYNC, target_asset_id: IDS.ASSET_PROD_DB, relation_type: 'depends_on' },
  // Data Sync Worker → Supabase (depends_on)
  { id: makeId(), organization_id: IDS.ORG, source_asset_id: IDS.ASSET_DATA_SYNC, target_asset_id: IDS.ASSET_SUPABASE, relation_type: 'depends_on' },
  // AWS S3 Backup → Production DB (backed_up_by)
  { id: makeId(), organization_id: IDS.ORG, source_asset_id: IDS.ASSET_PROD_DB, target_asset_id: IDS.ASSET_S3_BACKUP, relation_type: 'backed_up_by' },
  // Slack → Google Workspace (authenticates_via)
  { id: makeId(), organization_id: IDS.ORG, source_asset_id: IDS.ASSET_SLACK, target_asset_id: IDS.ASSET_GOOGLE_WS, relation_type: 'authenticates_via' },
  // Notion → Google Workspace (authenticates_via)
  { id: makeId(), organization_id: IDS.ORG, source_asset_id: IDS.ASSET_NOTION, target_asset_id: IDS.ASSET_GOOGLE_WS, relation_type: 'authenticates_via' },
  // OpenAI → Vercel (managed_by)
  { id: makeId(), organization_id: IDS.ORG, source_asset_id: IDS.ASSET_OPENAI, target_asset_id: IDS.ASSET_VERCEL, relation_type: 'managed_by' },
  // Billing Bot → Google Workspace (authenticates_via)
  { id: makeId(), organization_id: IDS.ORG, source_asset_id: IDS.ASSET_BILLING_BOT, target_asset_id: IDS.ASSET_GOOGLE_WS, relation_type: 'authenticates_via' },
  // Support Bot → Slack (depends_on)
  { id: makeId(), organization_id: IDS.ORG, source_asset_id: IDS.ASSET_SUPPORT_BOT, target_asset_id: IDS.ASSET_SLACK, relation_type: 'depends_on' },
  // GitHub → Google Workspace (authenticates_via)
  { id: makeId(), organization_id: IDS.ORG, source_asset_id: IDS.ASSET_GITHUB, target_asset_id: IDS.ASSET_GOOGLE_WS, relation_type: 'authenticates_via' },
  // Supabase → Google Workspace (authenticates_via)
  { id: makeId(), organization_id: IDS.ORG, source_asset_id: IDS.ASSET_SUPABASE, target_asset_id: IDS.ASSET_GOOGLE_WS, relation_type: 'authenticates_via' },
  // Cloudflare → Google Workspace (authenticates_via)
  { id: makeId(), organization_id: IDS.ORG, source_asset_id: IDS.ASSET_CLOUDFLARE, target_asset_id: IDS.ASSET_GOOGLE_WS, relation_type: 'authenticates_via' },
  // Stripe → Production DB (depends_on)
  { id: makeId(), organization_id: IDS.ORG, source_asset_id: IDS.ASSET_STRIPE, target_asset_id: IDS.ASSET_PROD_DB, relation_type: 'depends_on' },
  // Data Sync → Notion (depends_on)
  { id: makeId(), organization_id: IDS.ORG, source_asset_id: IDS.ASSET_DATA_SYNC, target_asset_id: IDS.ASSET_NOTION, relation_type: 'depends_on' },
  // Support Bot → Notion (depends_on)
  { id: makeId(), organization_id: IDS.ORG, source_asset_id: IDS.ASSET_SUPPORT_BOT, target_asset_id: IDS.ASSET_NOTION, relation_type: 'depends_on' },
  // GitHub Actions → Supabase (authenticates_via)
  { id: makeId(), organization_id: IDS.ORG, source_asset_id: IDS.ASSET_GH_ACTIONS, target_asset_id: IDS.ASSET_SUPABASE, relation_type: 'authenticates_via' },
  // Vercel → OpenAI (depends_on)
  { id: makeId(), organization_id: IDS.ORG, source_asset_id: IDS.ASSET_VERCEL, target_asset_id: IDS.ASSET_OPENAI, relation_type: 'depends_on' },
  // Billing Bot → OpenAI (depends_on)
  { id: makeId(), organization_id: IDS.ORG, source_asset_id: IDS.ASSET_BILLING_BOT, target_asset_id: IDS.ASSET_OPENAI, relation_type: 'depends_on' },
  // S3 Backup → Supabase (backed_up_by)
  { id: makeId(), organization_id: IDS.ORG, source_asset_id: IDS.ASSET_SUPABASE, target_asset_id: IDS.ASSET_S3_BACKUP, relation_type: 'backed_up_by' },
  // Domain → Stripe (linked_to)
  { id: makeId(), organization_id: IDS.ORG, source_asset_id: IDS.ASSET_DOMAIN, target_asset_id: IDS.ASSET_STRIPE, relation_type: 'linked_to' },
  // Support Bot → Stripe (depends_on)
  { id: makeId(), organization_id: IDS.ORG, source_asset_id: IDS.ASSET_SUPPORT_BOT, target_asset_id: IDS.ASSET_STRIPE, relation_type: 'depends_on' },
  // GitHub Actions → Cloudflare (authenticates_via)
  { id: makeId(), organization_id: IDS.ORG, source_asset_id: IDS.ASSET_GH_ACTIONS, target_asset_id: IDS.ASSET_CLOUDFLARE, relation_type: 'authenticates_via' },
  // Vercel → Cloudflare (depends_on)
  { id: makeId(), organization_id: IDS.ORG, source_asset_id: IDS.ASSET_VERCEL, target_asset_id: IDS.ASSET_CLOUDFLARE, relation_type: 'depends_on' },
  // Data Sync → OpenAI (depends_on)
  { id: makeId(), organization_id: IDS.ORG, source_asset_id: IDS.ASSET_DATA_SYNC, target_asset_id: IDS.ASSET_OPENAI, relation_type: 'depends_on' },
  // Slack → Notion (linked_to)
  { id: makeId(), organization_id: IDS.ORG, source_asset_id: IDS.ASSET_SLACK, target_asset_id: IDS.ASSET_NOTION, relation_type: 'linked_to' },
];
