import type { AccessRecord } from '@/lib/types';
import { IDS } from './ids';

let accId = 0;
const makeId = () => `access-${String(++accId).padStart(3, '0')}`;

export const seedAccessRecords: AccessRecord[] = [
  // Anh (Founder) → GitHub admin, mfa=false → trigger R003!
  { id: makeId(), organization_id: IDS.ORG, asset_id: IDS.ASSET_GITHUB, person_id: IDS.PERSON_ANH, role: 'admin', mfa_enabled: false, backup_admin: false, last_reviewed_at: '2026-02-15' },
  // Anh → Google Workspace admin, mfa=true
  { id: makeId(), organization_id: IDS.ORG, asset_id: IDS.ASSET_GOOGLE_WS, person_id: IDS.PERSON_ANH, role: 'admin', mfa_enabled: true, backup_admin: false, last_reviewed_at: '2026-03-01' },
  // Anh → Stripe admin, mfa=true
  { id: makeId(), organization_id: IDS.ORG, asset_id: IDS.ASSET_STRIPE, person_id: IDS.PERSON_ANH, role: 'admin', mfa_enabled: true, backup_admin: false, last_reviewed_at: '2026-01-20' },

  // Bảo (CTO) → GitHub admin, mfa=true, backup_admin=true
  { id: makeId(), organization_id: IDS.ORG, asset_id: IDS.ASSET_GITHUB, person_id: IDS.PERSON_BAO, role: 'admin', mfa_enabled: true, backup_admin: true, last_reviewed_at: '2026-04-01' },
  // Bảo → Supabase admin, mfa=true
  { id: makeId(), organization_id: IDS.ORG, asset_id: IDS.ASSET_SUPABASE, person_id: IDS.PERSON_BAO, role: 'admin', mfa_enabled: true, backup_admin: true, last_reviewed_at: '2026-04-01' },
  // Bảo → Vercel admin, mfa=true
  { id: makeId(), organization_id: IDS.ORG, asset_id: IDS.ASSET_VERCEL, person_id: IDS.PERSON_BAO, role: 'admin', mfa_enabled: true, backup_admin: false, last_reviewed_at: '2026-04-01' },

  // Cúc (Dev) → GitHub write
  { id: makeId(), organization_id: IDS.ORG, asset_id: IDS.ASSET_GITHUB, person_id: IDS.PERSON_CUC, role: 'write', mfa_enabled: true, backup_admin: false, last_reviewed_at: '2026-03-15' },
  // Cúc → Vercel deploy
  { id: makeId(), organization_id: IDS.ORG, asset_id: IDS.ASSET_VERCEL, person_id: IDS.PERSON_CUC, role: 'deploy', mfa_enabled: true, backup_admin: false, last_reviewed_at: '2026-03-15' },

  // Dũng (Intern) → GitHub read
  { id: makeId(), organization_id: IDS.ORG, asset_id: IDS.ASSET_GITHUB, person_id: IDS.PERSON_DUNG, role: 'read', mfa_enabled: true, backup_admin: false, last_reviewed_at: '2026-04-10' },

  // Em (Contractor) → GitHub write, mfa=false → trigger R003!
  { id: makeId(), organization_id: IDS.ORG, asset_id: IDS.ASSET_GITHUB, person_id: IDS.PERSON_EM, role: 'write', mfa_enabled: false, backup_admin: false, last_reviewed_at: '2026-03-01' },
  // Em → Supabase admin, mfa=false → trigger R003!
  { id: makeId(), organization_id: IDS.ORG, asset_id: IDS.ASSET_SUPABASE, person_id: IDS.PERSON_EM, role: 'admin', mfa_enabled: false, backup_admin: false, last_reviewed_at: '2026-03-01' },

  // Khánh (Former) → GitHub admin → trigger R002!
  { id: makeId(), organization_id: IDS.ORG, asset_id: IDS.ASSET_GITHUB, person_id: IDS.PERSON_KHANH, role: 'admin', mfa_enabled: true, backup_admin: false, last_reviewed_at: '2025-12-01' },
  // Khánh → Stripe admin → trigger R002!
  { id: makeId(), organization_id: IDS.ORG, asset_id: IDS.ASSET_STRIPE, person_id: IDS.PERSON_KHANH, role: 'admin', mfa_enabled: true, backup_admin: false, last_reviewed_at: '2025-12-01' },
  // Khánh → Google Workspace admin → trigger R002!
  { id: makeId(), organization_id: IDS.ORG, asset_id: IDS.ASSET_GOOGLE_WS, person_id: IDS.PERSON_KHANH, role: 'admin', mfa_enabled: true, backup_admin: false, last_reviewed_at: '2025-12-01' },

  // Phương (Finance) → Stripe write
  { id: makeId(), organization_id: IDS.ORG, asset_id: IDS.ASSET_STRIPE, person_id: IDS.PERSON_PHUONG, role: 'write', mfa_enabled: true, backup_admin: false, last_reviewed_at: '2026-04-15' },
];
