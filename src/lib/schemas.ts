import { z } from 'zod';

export const createAssetSchema = z.object({
  organization_id: z.string().min(1),
  type: z.enum([
    'domain', 'dns', 'hosting', 'database', 'repo', 'saas',
    'payment', 'ai_agent', 'api_key', 'backup', 'email',
    'communication', 'automation',
  ]),
  name: z.string().min(1, 'Tên asset không được để trống'),
  owner_person_id: z.string().min(1),
  criticality: z.enum(['critical', 'high', 'medium', 'low']),
  status: z.string().default('active'),
  expiry_date: z.string().optional().default(''),
  notes: z.string().optional().default(''),
});

export const createPersonSchema = z.object({
  organization_id: z.string().min(1),
  name: z.string().min(1, 'Tên không được để trống'),
  role: z.string().min(1, 'Vai trò không được để trống'),
  email: z.string().email('Email không hợp lệ'),
  status: z.enum(['active', 'former', 'contractor']).default('active'),
});

export const createAccessRecordSchema = z.object({
  organization_id: z.string().min(1),
  asset_id: z.string().min(1),
  person_id: z.string().min(1),
  role: z.string().min(1),
  mfa_enabled: z.boolean().default(false),
  backup_admin: z.boolean().default(false),
  last_reviewed_at: z.string().optional().default(''),
});

export const createVendorSchema = z.object({
  organization_id: z.string().min(1),
  name: z.string().min(1, 'Tên vendor không được để trống'),
  category: z.string().min(1),
  criticality: z.enum(['critical', 'high', 'medium', 'low']),
  renewal_date: z.string().optional().default(''),
  fallback_plan: z.string().optional().default(''),
});

export const createAgentSchema = z.object({
  organization_id: z.string().min(1),
  name: z.string().min(1, 'Tên agent không được để trống'),
  purpose: z.string().min(1),
  owner_person_id: z.string().min(1),
  permissions: z.string().min(1),
  kill_switch_url: z.string().optional().default(''),
  status: z.enum(['active', 'paused', 'deprecated']).default('active'),
});

export const createSecretSchema = z.object({
  organization_id: z.string().min(1),
  name: z.string().min(1, 'Tên secret không được để trống'),
  asset_id: z.string().min(1),
  owner_person_id: z.string().optional().default(''),
  rotation_date: z.string().optional().default(''),
  expiry_date: z.string().optional().default(''),
  storage_location: z.string().optional().default(''),
});

export const createIncidentSchema = z.object({
  organization_id: z.string().min(1),
  type: z.enum([
    'founder_mfa_lost', 'contractor_departed', 'api_key_leak',
    'domain_expiring', 'vendor_outage', 'agent_misbehaving',
  ]),
  selected_asset_id: z.string().optional().default(''),
});

// Inferred types
export type CreateAssetInput = z.infer<typeof createAssetSchema>;
export type CreatePersonInput = z.infer<typeof createPersonSchema>;
export type CreateAccessRecordInput = z.infer<typeof createAccessRecordSchema>;
export type CreateVendorInput = z.infer<typeof createVendorSchema>;
export type CreateAgentInput = z.infer<typeof createAgentSchema>;
export type CreateSecretInput = z.infer<typeof createSecretSchema>;
export type CreateIncidentInput = z.infer<typeof createIncidentSchema>;
