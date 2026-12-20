export type Origin = "observed" | "confirmed" | "reported" | "inferred";

export type MatterRow = { id: string; companyId: string; period: string; openedAt: string };

export type CaseRecordRow = {
  id: string;
  matterId: string;
  companyId: string;
  kind: "episode" | "claim" | "decision";
  text: string;
  origin: Origin;
  occurredAt: string;
  recordedAt: string;
  supersededBy: string | null;
  ksorVersions: string[];
  read: string[];
};

export interface CaseFileStore {
  createMatter(row: MatterRow): Promise<void>;
  getMatter(companyId: string, id: string): Promise<MatterRow | null>;
  listMatters(companyId: string): Promise<MatterRow[]>;
  append(row: CaseRecordRow): Promise<void>;
  /** The only mutation: mark the old record as superseded. Its content is never edited. */
  supersede(companyId: string, matterId: string, id: string, byId: string): Promise<void>;
  list(companyId: string, matterId: string): Promise<CaseRecordRow[]>;
}

export function memoryCaseFileStore(): CaseFileStore {
  const matters: MatterRow[] = [];
  const records: CaseRecordRow[] = [];
  return {
    async createMatter(row) {
      matters.push(row);
    },
    async getMatter(companyId, id) {
      return matters.find((matter) => matter.companyId === companyId && matter.id === id) ?? null;
    },
    async listMatters(companyId) {
      return matters.filter((matter) => matter.companyId === companyId).map((matter) => ({ ...matter }));
    },
    async append(row) {
      records.push(row);
    },
    async supersede(companyId, matterId, id, byId) {
      const row = records.find((r) => r.companyId === companyId && r.matterId === matterId && r.id === id);
      if (row) row.supersededBy = byId;
    },
    async list(companyId, matterId) {
      return records.filter((r) => r.companyId === companyId && r.matterId === matterId).map((r) => ({ ...r }));
    },
  };
}
