// Enums

export type AssetType =
  | 'domain'
  | 'dns'
  | 'hosting'
  | 'database'
  | 'repo'
  | 'saas'
  | 'payment'
  | 'ai_agent'
  | 'api_key'
  | 'backup'
  | 'email'
  | 'communication'
  | 'automation';

export type Criticality = 'critical' | 'high' | 'medium' | 'low';
export type Severity = 'critical' | 'high' | 'medium' | 'low';
export type RiskStatus = 'open' | 'acknowledged' | 'mitigated' | 'accepted';
export type PersonStatus = 'active' | 'former' | 'contractor';
export type AgentStatus = 'active' | 'paused' | 'deprecated';

export type RelationType =
  | 'depends_on'
  | 'linked_to'
  | 'authenticates_via'
  | 'backed_up_by'
  | 'managed_by';

export type IncidentType =
  | 'founder_mfa_lost'
  | 'contractor_departed'
  | 'api_key_leak'
  | 'domain_expiring'
  | 'vendor_outage'
  | 'agent_misbehaving';

// Interfaces

export interface Organization {
  id: string;
  name: string;
  industry: string;
  size: string;
  created_at: string;
}

export interface Person {
  id: string;
  organization_id: string;
  name: string;
  role: string;
  email: string;
  status: PersonStatus;
}

export interface Asset {
  id: string;
  organization_id: string;
  type: AssetType;
  name: string;
  owner_person_id: string;
  criticality: Criticality;
  status: string;
  expiry_date: string;
  notes: string;
}

export interface AssetLink {
  id: string;
  organization_id: string;
  source_asset_id: string;
  target_asset_id: string;
  relation_type: RelationType;
}

export interface AccessRecord {
  id: string;
  organization_id: string;
  asset_id: string;
  person_id: string;
  role: string;
  mfa_enabled: boolean;
  backup_admin: boolean;
  last_reviewed_at: string;
}

export interface Vendor {
  id: string;
  organization_id: string;
  name: string;
  category: string;
  criticality: Criticality;
  renewal_date: string;
  fallback_plan: string;
}

export interface AgentIdentity {
  id: string;
  organization_id: string;
  name: string;
  purpose: string;
  owner_person_id: string;
  permissions: string;
  kill_switch_url: string;
  status: AgentStatus;
}

export interface SecretEntry {
  id: string;
  organization_id: string;
  name: string;
  asset_id: string;
  owner_person_id: string;
  rotation_date: string;
  expiry_date: string;
  storage_location: string;
}

export interface Risk {
  id: string;
  organization_id: string;
  asset_id: string;
  severity: Severity;
  rule_id: string;
  title: string;
  recommendation: string;
  status: RiskStatus;
}

export interface Incident {
  id: string;
  organization_id: string;
  type: IncidentType;
  selected_asset_id: string;
  generated_runbook: string;
  created_at: string;
}

export interface AuditEvent {
  id: string;
  organization_id: string;
  actor: string;
  action: string;
  target_type: string;
  target_id: string;
  created_at: string;
}
