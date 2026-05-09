import type { DatabaseAdapter } from './adapter';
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
import { generateId } from '@/lib/utils';

export class MockAdapter implements DatabaseAdapter {
  private organizations: Map<string, Organization> = new Map();
  private people: Map<string, Person> = new Map();
  private assets: Map<string, Asset> = new Map();
  private assetLinks: Map<string, AssetLink> = new Map();
  private accessRecords: Map<string, AccessRecord> = new Map();
  private vendors: Map<string, Vendor> = new Map();
  private agents: Map<string, AgentIdentity> = new Map();
  private secrets: Map<string, SecretEntry> = new Map();
  private risks: Map<string, Risk> = new Map();
  private incidents: Map<string, Incident> = new Map();
  private auditEvents: Map<string, AuditEvent> = new Map();

  // Organizations
  async getOrganization(id: string): Promise<Organization | null> {
    return this.organizations.get(id) ?? null;
  }

  // People
  async getPeople(orgId: string): Promise<Person[]> {
    return Array.from(this.people.values()).filter((p) => p.organization_id === orgId);
  }

  async getPerson(id: string): Promise<Person | null> {
    return this.people.get(id) ?? null;
  }

  async createPerson(data: Omit<Person, 'id'>): Promise<Person> {
    const person: Person = { ...data, id: generateId() };
    this.people.set(person.id, person);
    return person;
  }

  async updatePerson(id: string, data: Partial<Person>): Promise<Person> {
    const existing = this.people.get(id);
    if (!existing) throw new Error(`Person ${id} not found`);
    const updated = { ...existing, ...data };
    this.people.set(id, updated);
    return updated;
  }

  // Assets
  async getAssets(orgId: string): Promise<Asset[]> {
    return Array.from(this.assets.values()).filter((a) => a.organization_id === orgId);
  }

  async getAsset(id: string): Promise<Asset | null> {
    return this.assets.get(id) ?? null;
  }

  async createAsset(data: Omit<Asset, 'id'>): Promise<Asset> {
    const asset: Asset = { ...data, id: generateId() };
    this.assets.set(asset.id, asset);
    return asset;
  }

  async updateAsset(id: string, data: Partial<Asset>): Promise<Asset> {
    const existing = this.assets.get(id);
    if (!existing) throw new Error(`Asset ${id} not found`);
    const updated = { ...existing, ...data };
    this.assets.set(id, updated);
    return updated;
  }

  // Asset Links
  async getAssetLinks(orgId: string): Promise<AssetLink[]> {
    return Array.from(this.assetLinks.values()).filter((l) => l.organization_id === orgId);
  }

  async createAssetLink(data: Omit<AssetLink, 'id'>): Promise<AssetLink> {
    const link: AssetLink = { ...data, id: generateId() };
    this.assetLinks.set(link.id, link);
    return link;
  }

  // Access Records
  async getAccessRecords(orgId: string): Promise<AccessRecord[]> {
    return Array.from(this.accessRecords.values())
      .filter((r) => r.organization_id === orgId);
  }

  async getAccessRecordsByAsset(orgId: string, assetId: string): Promise<AccessRecord[]> {
    return Array.from(this.accessRecords.values())
      .filter((r) => r.organization_id === orgId && r.asset_id === assetId);
  }

  async getAccessRecordsByPerson(orgId: string, personId: string): Promise<AccessRecord[]> {
    return Array.from(this.accessRecords.values())
      .filter((r) => r.organization_id === orgId && r.person_id === personId);
  }

  async createAccessRecord(data: Omit<AccessRecord, 'id'>): Promise<AccessRecord> {
    const record: AccessRecord = { ...data, id: generateId() };
    this.accessRecords.set(record.id, record);
    return record;
  }

  async updateAccessRecord(id: string, data: Partial<AccessRecord>): Promise<AccessRecord> {
    const existing = this.accessRecords.get(id);
    if (!existing) throw new Error(`AccessRecord ${id} not found`);
    const updated = { ...existing, ...data };
    this.accessRecords.set(id, updated);
    return updated;
  }

  // Vendors
  async getVendors(orgId: string): Promise<Vendor[]> {
    return Array.from(this.vendors.values()).filter((v) => v.organization_id === orgId);
  }

  async createVendor(data: Omit<Vendor, 'id'>): Promise<Vendor> {
    const vendor: Vendor = { ...data, id: generateId() };
    this.vendors.set(vendor.id, vendor);
    return vendor;
  }

  // Agent Identities
  async getAgents(orgId: string): Promise<AgentIdentity[]> {
    return Array.from(this.agents.values()).filter((a) => a.organization_id === orgId);
  }

  async createAgent(data: Omit<AgentIdentity, 'id'>): Promise<AgentIdentity> {
    const agent: AgentIdentity = { ...data, id: generateId() };
    this.agents.set(agent.id, agent);
    return agent;
  }

  async updateAgent(id: string, data: Partial<AgentIdentity>): Promise<AgentIdentity> {
    const existing = this.agents.get(id);
    if (!existing) throw new Error(`Agent ${id} not found`);
    const updated = { ...existing, ...data };
    this.agents.set(id, updated);
    return updated;
  }

  // Secrets
  async getSecrets(orgId: string): Promise<SecretEntry[]> {
    return Array.from(this.secrets.values()).filter((s) => s.organization_id === orgId);
  }

  async createSecret(data: Omit<SecretEntry, 'id'>): Promise<SecretEntry> {
    const secret: SecretEntry = { ...data, id: generateId() };
    this.secrets.set(secret.id, secret);
    return secret;
  }

  async updateSecret(id: string, data: Partial<SecretEntry>): Promise<SecretEntry> {
    const existing = this.secrets.get(id);
    if (!existing) throw new Error(`Secret ${id} not found`);
    const updated = { ...existing, ...data };
    this.secrets.set(id, updated);
    return updated;
  }

  // Risks
  async getRisks(orgId: string): Promise<Risk[]> {
    return Array.from(this.risks.values()).filter((r) => r.organization_id === orgId);
  }

  async upsertRisks(risks: Omit<Risk, 'id'>[]): Promise<Risk[]> {
    // Clear existing risks for this org
    const orgId = risks[0]?.organization_id;
    if (orgId) {
      for (const [id, risk] of this.risks) {
        if (risk.organization_id === orgId) {
          this.risks.delete(id);
        }
      }
    }
    // Insert new risks
    const result: Risk[] = [];
    for (const riskData of risks) {
      const risk: Risk = { ...riskData, id: generateId() };
      this.risks.set(risk.id, risk);
      result.push(risk);
    }
    return result;
  }

  // Incidents
  async getIncidents(orgId: string): Promise<Incident[]> {
    return Array.from(this.incidents.values()).filter((i) => i.organization_id === orgId);
  }

  async createIncident(data: Omit<Incident, 'id'>): Promise<Incident> {
    const incident: Incident = { ...data, id: generateId() };
    this.incidents.set(incident.id, incident);
    return incident;
  }

  // Audit Events
  async createAuditEvent(data: Omit<AuditEvent, 'id'>): Promise<AuditEvent> {
    const event: AuditEvent = { ...data, id: generateId() };
    this.auditEvents.set(event.id, event);
    return event;
  }

  // Seed
  async resetAndSeed(): Promise<string> {
    this.organizations.clear();
    this.people.clear();
    this.assets.clear();
    this.assetLinks.clear();
    this.accessRecords.clear();
    this.vendors.clear();
    this.agents.clear();
    this.secrets.clear();
    this.risks.clear();
    this.incidents.clear();
    this.auditEvents.clear();

    // Load seed data will be called externally
    return '';
  }

  // Helper to insert with fixed ID (for seed data)
  _insertOrganization(org: Organization) {
    this.organizations.set(org.id, org);
  }

  _insertPerson(person: Person) {
    this.people.set(person.id, person);
  }

  _insertAsset(asset: Asset) {
    this.assets.set(asset.id, asset);
  }

  _insertAssetLink(link: AssetLink) {
    this.assetLinks.set(link.id, link);
  }

  _insertAccessRecord(record: AccessRecord) {
    this.accessRecords.set(record.id, record);
  }

  _insertVendor(vendor: Vendor) {
    this.vendors.set(vendor.id, vendor);
  }

  _insertAgent(agent: AgentIdentity) {
    this.agents.set(agent.id, agent);
  }

  _insertSecret(secret: SecretEntry) {
    this.secrets.set(secret.id, secret);
  }

  _insertIncident(incident: Incident) {
    this.incidents.set(incident.id, incident);
  }
}
