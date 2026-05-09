import type { SecretEntry } from '@/lib/types';
import { IDS } from './ids';

export const seedSecrets: SecretEntry[] = [
  {
    id: IDS.SECRET_STRIPE_KEY,
    organization_id: IDS.ORG,
    name: 'Stripe API Key',
    asset_id: IDS.ASSET_STRIPE,
    owner_person_id: IDS.PERSON_PHUONG,
    rotation_date: '2026-03-01',
    expiry_date: '', // trigger R006!
    storage_location: '.env.production',
  },
  {
    id: IDS.SECRET_OPENAI_KEY,
    organization_id: IDS.ORG,
    name: 'OpenAI API Key',
    asset_id: IDS.ASSET_OPENAI,
    owner_person_id: '', // trigger R006!
    rotation_date: '',
    expiry_date: '',
    storage_location: 'Vercel env vars',
  },
  {
    id: IDS.SECRET_SUPABASE_KEY,
    organization_id: IDS.ORG,
    name: 'Supabase Service Key',
    asset_id: IDS.ASSET_SUPABASE,
    owner_person_id: IDS.PERSON_BAO,
    rotation_date: '2026-04-15',
    expiry_date: '2026-10-15',
    storage_location: '.env.local',
  },
  {
    id: IDS.SECRET_GITHUB_PAT,
    organization_id: IDS.ORG,
    name: 'GitHub PAT',
    asset_id: IDS.ASSET_GITHUB,
    owner_person_id: IDS.PERSON_BAO,
    rotation_date: '',
    expiry_date: '2026-06-01',
    storage_location: 'GitHub Secrets',
  },
];
