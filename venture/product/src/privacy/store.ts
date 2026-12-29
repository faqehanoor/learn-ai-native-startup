// Step 31: the placeholder mapping is itself personal data.
// It is stored per company, read only through the tenant transaction (forced
// row-level security in Neon), kept only as long as the retention decision says,
// and erased by the deletion scripts.

import { placeholderRowSchema, type PlaceholderRow } from "./types.js";

export interface PlaceholderStore {
  save(row: PlaceholderRow): Promise<void>;
  /** The placeholders of one mapping, for one company only. */
  values(companyId: string, mappingId: string): Promise<Record<string, string>>;
  deleteMapping(companyId: string, mappingId: string): Promise<number>;
  /**
   * The scheduled retention job, run per company under that company's tenant
   * context (the job holds the list of companies as a service identity; the
   * database still refuses any other company's rows).
   */
  deleteOlderThan(companyId: string, cutoff: Date): Promise<number>;
  /** Step 30's delete-company: everything for one company. */
  deleteCompany(companyId: string): Promise<number>;
}

export function memoryPlaceholderStore(): PlaceholderStore {
  const rows: PlaceholderRow[] = [];
  return {
    async save(row) {
      rows.push(placeholderRowSchema.parse(row));
    },
    async values(companyId, mappingId) {
      const out: Record<string, string> = {};
      for (const row of rows) if (row.companyId === companyId && row.mappingId === mappingId) out[row.placeholder] = row.value;
      return out;
    },
    async deleteMapping(companyId, mappingId) {
      const before = rows.length;
      for (let i = rows.length - 1; i >= 0; i--) if (rows[i]!.companyId === companyId && rows[i]!.mappingId === mappingId) rows.splice(i, 1);
      return before - rows.length;
    },
    async deleteOlderThan(companyId, cutoff) {
      const before = rows.length;
      for (let i = rows.length - 1; i >= 0; i--) if (rows[i]!.companyId === companyId && new Date(rows[i]!.createdAt) < cutoff) rows.splice(i, 1);
      return before - rows.length;
    },
    async deleteCompany(companyId) {
      const before = rows.length;
      for (let i = rows.length - 1; i >= 0; i--) if (rows[i]!.companyId === companyId) rows.splice(i, 1);
      return before - rows.length;
    },
  };
}

/** The SqlClient shape the door's native-neon adapter already uses. */
export interface PrivacySqlClient {
  transaction<T>(companyId: string, fn: (tx: { query(text: string, params?: unknown[]): Promise<{ rows: Array<Record<string, unknown>> }> }) => Promise<T>): Promise<T>;
}

/**
 * Neon: one table, the company set on the transaction, forced RLS in the
 * migration. Every operation, including the retention purge, runs for one
 * company at a time, so the database refuses any other company's rows.
 */
export function neonPlaceholderStore(sql: PrivacySqlClient): PlaceholderStore {
  return {
    async save(row) {
      const parsed = placeholderRowSchema.parse(row);
      await sql.transaction(parsed.companyId, (tx) =>
        tx.query(
          "insert into privacy_placeholders (company_id, mapping_id, placeholder, value, created_at) values ($1, $2, $3, $4, $5) on conflict (company_id, mapping_id, placeholder) do nothing",
          [parsed.companyId, parsed.mappingId, parsed.placeholder, parsed.value, parsed.createdAt],
        ),
      );
    },
    async values(companyId, mappingId) {
      return sql.transaction(companyId, async (tx) => {
        const result = await tx.query("select placeholder, value from privacy_placeholders where mapping_id = $1", [mappingId]);
        const out: Record<string, string> = {};
        for (const row of result.rows) out[String(row.placeholder)] = String(row.value);
        return out;
      });
    },
    async deleteMapping(companyId, mappingId) {
      return sql.transaction(companyId, async (tx) => {
        const result = await tx.query("delete from privacy_placeholders where mapping_id = $1 returning 1", [mappingId]);
        return result.rows.length;
      });
    },
    async deleteOlderThan(companyId, cutoff) {
      return sql.transaction(companyId, async (tx) => {
        const result = await tx.query("delete from privacy_placeholders where created_at < $1 returning 1", [cutoff.toISOString()]);
        return result.rows.length;
      });
    },
    async deleteCompany(companyId) {
      return sql.transaction(companyId, async (tx) => {
        const result = await tx.query("delete from privacy_placeholders returning 1");
        return result.rows.length;
      });
    },
  };
}

/**
 * Scheduled retention job (step 31): delete placeholder mappings older than the
 * founder's retention period for ONE company, under that company's tenant
 * context. The caller supplies the list of companies as a service identity;
 * the store/database refuses any other company's rows.
 *
 * Retention is a founder decision (personal-data-flows.md). Do not hardcode it.
 */
export async function purgeExpiredPlaceholderMappings(input: {
  store: PlaceholderStore;
  companyId: string;
  retentionDays: number;
  now: Date;
}): Promise<number> {
  if (!Number.isInteger(input.retentionDays) || input.retentionDays < 0) {
    throw new Error("retentionDays must be a non-negative integer (the founder's decision).");
  }
  const cutoff = new Date(input.now.getTime() - input.retentionDays * 24 * 60 * 60 * 1000);
  return input.store.deleteOlderThan(input.companyId, cutoff);
}
