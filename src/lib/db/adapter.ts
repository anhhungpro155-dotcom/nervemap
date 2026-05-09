import type {
  Organization,
  Person,
  Asset,
  AssetLink,
  AccessRecord,
  Vendor,
  AgentIdentity,
  SecretEntry,
  Risk,
  Incident,
  AuditEvent,
} from '@/lib/types';

export interface DatabaseAdapter {
  // Organizations
  getOrganization(id: string): Promise<Organization | null>;

  // People
  getPeople(orgId: string): Promise<Person[]>;
  getPerson(id: string): Promise<Person | null>;
  createPerson(data: Omit<Person, 'id'>): Promise<Person>;
  updatePerson(id: string, data: Partial<Person>): Promise<Person>;

  // Assets
  getAssets(orgId: string): Promise<Asset[]>;
  getAsset(id: string): Promise<Asset | null>;
  createAsset(data: Omit<Asset, 'id'>): Promise<Asset>;
  updateAsset(id: string, data: Partial<Asset>): Promise<Asset>;

  // Asset Links
  getAssetLinks(orgId: string): Promise<AssetLink[]>;
  createAssetLink(data: Omit<AssetLink, 'id'>): Promise<AssetLink>;

  // Access Records
  getAccessRecords(orgId: string): Promise<AccessRecord[]>;
  getAccessRecordsByAsset(orgId: string, assetId: string): Promise<AccessRecord[]>;
  getAccessRecordsByPerson(orgId: string, personId: string): Promise<AccessRecord[]>;
  createAccessRecord(data: Omit<AccessRecord, 'id'>): Promise<AccessRecord>;
  updateAccessRecord(id: string, data: Partial<AccessRecord>): Promise<AccessRecord>;

  // Vendors
  getVendors(orgId: string): Promise<Vendor[]>;
  createVendor(data: Omit<Vendor, 'id'>): Promise<Vendor>;

  // Agent Identities
  getAgents(orgId: string): Promise<AgentIdentity[]>;
  createAgent(data: Omit<AgentIdentity, 'id'>): Promise<AgentIdentity>;
  updateAgent(id: string, data: Partial<AgentIdentity>): Promise<AgentIdentity>;

  // Secrets
  getSecrets(orgId: string): Promise<SecretEntry[]>;
  createSecret(data: Omit<SecretEntry, 'id'>): Promise<SecretEntry>;
  updateSecret(id: string, data: Partial<SecretEntry>): Promise<SecretEntry>;

  // Risks
  getRisks(orgId: string): Promise<Risk[]>;
  upsertRisks(risks: Omit<Risk, 'id'>[]): Promise<Risk[]>;

  // Incidents
  getIncidents(orgId: string): Promise<Incident[]>;
  createIncident(data: Omit<Incident, 'id'>): Promise<Incident>;

  // Audit Events
  createAuditEvent(data: Omit<AuditEvent, 'id'>): Promise<AuditEvent>;

  // Seed
  resetAndSeed(): Promise<string>;
}
