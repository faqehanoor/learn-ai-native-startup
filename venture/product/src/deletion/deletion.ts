// Step 30: deletion with proof. Each store deletes one company's data and can say
// what remains; the lineage record lists every store, what was removed, what was
// verified, and what is kept and why. Append-only records are erased, not rewritten.

import { randomUUID } from "node:crypto";
import type { Caller } from "../core/context.js";
import type { CaseFile } from "../casefile/case-file.js";

export type DeletionTarget = {
  store: string;
  /** Removes the company's data from this store; returns how many items went. */
  deleteCompany(companyId: string): Promise<number>;
  /** Counts what is still there, for the verification after the deletion. */
  remaining(companyId: string): Promise<number>;
  /** What this store can't delete, said honestly (it goes into the record). */
  cantDelete?: string;
};

export type LineageEntry = { store: string; removed: number; remaining: number; note?: string };

export type LineageRecord = {
  id: string;
  companyId: string;
  requestedBy: string;
  at: string;
  complete: boolean;
  deleted: LineageEntry[];
  kept: Array<{ store: string; reason: string }>;
};

export interface LineageStore {
  append(record: LineageRecord): Promise<void>;
}

export function memoryLineageStore(): LineageStore & { rows: LineageRecord[] } {
  const rows: LineageRecord[] = [];
  return {
    rows,
    async append(record) {
      rows.push(record);
    },
  };
}

/**
 * Deletes one company from every store, verifies each, and writes the lineage record.
 * A store that still shows data marks the record incomplete - it is never reported as a
 * clean deletion.
 */
export async function deleteCompany(
  companyId: string,
  deps: {
    targets: DeletionTarget[];
    kept?: Array<{ store: string; reason: string }>;
    lineage: LineageStore;
    requestedBy: string;
    now: () => Date;
  },
): Promise<LineageRecord> {
  const deleted: LineageEntry[] = [];
  for (const target of deps.targets) {
    const removed = await target.deleteCompany(companyId);
    const remaining = await target.remaining(companyId);
    deleted.push({ store: target.store, removed, remaining, ...(target.cantDelete ? { note: target.cantDelete } : {}) });
  }
  const record: LineageRecord = {
    id: `lineage-${randomUUID()}`,
    companyId,
    requestedBy: deps.requestedBy,
    at: deps.now().toISOString(),
    complete: deleted.every((entry) => entry.remaining === 0),
    deleted,
    kept: deps.kept ?? [],
  };
  await deps.lineage.append(record);
  return record;
}

/** Erases the personal content of every record in a company's case files, appending erasure records. */
export async function eraseCompanyCaseFiles(companyId: string, matterIds: string[], caseFile: CaseFile, caller: Caller, reason: string): Promise<number> {
  if (caller.companyId !== companyId) throw new Error("The caller's company must be the company being erased.");
  let erased = 0;
  for (const matterId of matterIds) {
    for (const row of await caseFile.history(caller, matterId)) {
      // Decisions and their ids stay: they are the matter's shape. Personal content goes.
      if (row.kind === "decision") continue;
      if (row.text === "[erased at the company's request]") continue;
      if (row.text.startsWith("erasure:")) continue; // the record of an erasure is not content
      await caseFile.erase(caller, matterId, row.id, reason);
      erased += 1;
    }
  }
  return erased;
}

/** A small world for the tests and the scripts' dry run: every store shape the product has. */
export function memoryDeletionWorld() {
  const rows = new Map<string, string[]>(); // Postgres-style rows (memberships, app_rows), per company
  const conversations = new Map<string, string>(); // Durable Objects
  const coordinator = new Map<string, string>(); // Durable Object coordinator per company
  const workflows = new Map<string, string>(); // Workflow process ids
  const objects = new Map<string, string>(); // R2 keys, org:<orgId>/...
  const drafts = new Map<string, string>(); // the screen drafts
  const phones = new Map<string, string>(); // phone number -> companyId
  const usage = new Map<string, string[]>(); // usage rows per company
  const events = new Map<string, string[]>(); // queued events per company
  const apiKeys = new Map<string, string[]>(); // key ids per company
  const connectorCredentials = new Map<string, string[]>(); // connector credential refs per company
  const approvals = new Map<string, string[]>(); // approval decisions per company
  const idempotencyKeys = new Map<string, string[]>(); // door idempotency keys per company
  const confirmationCodes = new Map<string, string[]>(); // pending confirmations per company
  const placeholders = new Map<string, string[]>(); // step 31: placeholder mappings per company
  const searchDocs = new Map<string, string[]>(); // search documents/passages per company
  const skills = new Map<string, string[]>(); // step 39: company skills and connection rules
  const caseFileContent = new Map<string, string[]>(); // personal content in case files (erased, not deleted)
  const doorRecordContent = new Map<string, string[]>(); // personal content in door records (erased, not deleted)

  const push = (map: Map<string, string[]>, companyId: string, value: string) => map.set(companyId, [...(map.get(companyId) ?? []), value]);

  const seed = (companyId: string) => {
    push(rows, companyId, `row for ${companyId}`);
    conversations.set(`company:${companyId}:conversation:c1`, "transcript");
    coordinator.set(`company:${companyId}:worker`, "state");
    workflows.set(`company:${companyId}:close:2026-11`, "state");
    objects.set(`org:${companyId}/receipt-1.pdf`, "file");
    drafts.set(`org:${companyId}:user:u1`, "draft");
    phones.set(`phone-of-${companyId}`, companyId);
    push(usage, companyId, "usage row");
    push(events, companyId, "event");
    push(apiKeys, companyId, "key id");
    push(connectorCredentials, companyId, "connector credential ref");
    push(approvals, companyId, "approval decision");
    push(idempotencyKeys, companyId, "idempotency key");
    push(confirmationCodes, companyId, "confirmation code");
    push(placeholders, companyId, "placeholder mapping");
    push(searchDocs, companyId, "search passage");
    push(skills, companyId, "company skill");
    push(caseFileContent, companyId, "case personal content");
    push(doorRecordContent, companyId, "door personal content");
  };

  const scoped = (map: Map<string, string>, prefix: (companyId: string) => string) => ({
    deleteCompany: async (companyId: string) => {
      let removed = 0;
      for (const key of [...map.keys()]) {
        if (key.startsWith(prefix(companyId))) {
          map.delete(key);
          removed += 1;
        }
      }
      return removed;
    },
    remaining: async (companyId: string) => [...map.keys()].filter((key) => key.startsWith(prefix(companyId))).length,
  });

  const keyedLists = (map: Map<string, string[]>) => ({
    deleteCompany: async (companyId: string) => {
      const count = map.get(companyId)?.length ?? 0;
      map.delete(companyId);
      return count;
    },
    remaining: async (companyId: string) => map.get(companyId)?.length ?? 0,
  });

  const targets: DeletionTarget[] = [
    { store: "Postgres rows (memberships/app rows)", ...keyedLists(rows) },
    { store: "Conversation objects (DO)", ...scoped(conversations, (id) => `company:${id}:conversation:`) },
    { store: "Coordinator object (DO)", ...scoped(coordinator, (id) => `company:${id}:worker`) },
    { store: "Workflows", ...scoped(workflows, (id) => `company:${id}:close:`) },
    { store: "R2 receipt files (org:<companyId>/ prefix)", ...scoped(objects, (id) => `org:${id}/`) },
    { store: "Screen drafts (DO)", ...scoped(drafts, (id) => `org:${id}:`) },
    {
      store: "Phone links (messaging numbers)",
      deleteCompany: async (companyId: string) => {
        let removed = 0;
        for (const [number, id] of phones) {
          if (id === companyId) {
            phones.delete(number);
            removed += 1;
          }
        }
        return removed;
      },
      remaining: async (companyId: string) => [...phones.values()].filter((id) => id === companyId).length,
    },
    { store: "Usage rows", ...keyedLists(usage) },
    { store: "Queued events", ...keyedLists(events) },
    { store: "API keys", ...keyedLists(apiKeys) },
    { store: "Connector credential refs (and revoke secrets)", ...keyedLists(connectorCredentials) },
    { store: "Approvals", ...keyedLists(approvals) },
    { store: "Idempotency keys", ...keyedLists(idempotencyKeys) },
    { store: "Confirmation codes", ...keyedLists(confirmationCodes) },
    { store: "Placeholder mappings (privacy)", ...keyedLists(placeholders) },
    { store: "Search documents and passages", ...keyedLists(searchDocs) },
    { store: "Company skills and connection rules", ...keyedLists(skills) },
    {
      store: "Case file personal content (SSoR, append-only)",
      deleteCompany: async (companyId: string) => {
        const count = caseFileContent.get(companyId)?.length ?? 0;
        caseFileContent.delete(companyId); // content erased; erasure record appended in real flow
        return count;
      },
      remaining: async (companyId: string) => caseFileContent.get(companyId)?.length ?? 0,
      cantDelete: "append-only history stays: personal content erased and an erasure record appended; matter shape/decisions/ids kept",
    },
    {
      store: "Door record personal content (DSoR, append-only)",
      deleteCompany: async (companyId: string) => {
        const count = doorRecordContent.get(companyId)?.length ?? 0;
        doorRecordContent.delete(companyId);
        return count;
      },
      remaining: async (companyId: string) => doorRecordContent.get(companyId)?.length ?? 0,
      cantDelete: "append-only audit stays: personal content erased; evidence kept only where law/contract requires",
    },
  ];

  return { seed, targets, rows, conversations, coordinator, workflows, objects, drafts, phones, usage, events, apiKeys, connectorCredentials, approvals, idempotencyKeys, confirmationCodes, placeholders, searchDocs, skills, caseFileContent, doorRecordContent };
}
