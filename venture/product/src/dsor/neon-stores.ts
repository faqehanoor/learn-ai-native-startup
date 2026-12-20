// The governed door's stores in Neon. Every call runs inside the tenant
// transaction (the company set first), so forced row-level security applies.
// Decisions, intents and evidence are append-only; a key goes pending -> done.

import type { DecisionRow, EvidenceRow, IntentRow } from "./door.js";
import type { SqlClient } from "./adapters/native-neon.js";

export function neonDoorStores(client: SqlClient) {
  return {
    approvals: {
      async add(companyId: string, intentId: string, by: string) {
        await client.transaction(companyId, (query) =>
          query.query("insert into door_approvals (company_id, intent_id, approved_by) values ($1, $2, $3) on conflict do nothing", [companyId, intentId, by]),
        );
      },
      async has(companyId: string, intentId: string) {
        return client.transaction(companyId, async (query) => {
          const { rows } = await query.query("select 1 from door_approvals where company_id = $1 and intent_id = $2", [companyId, intentId]);
          return rows.length === 1;
        });
      },
      async claim(companyId: string, intentId: string) {
        return client.transaction(companyId, async (query) => {
          const { rows } = await query.query(
            "insert into door_approvals (company_id, intent_id, approved_by) values ($1, $2, 'door') on conflict do nothing returning intent_id",
            [companyId, intentId],
          );
          return rows.length === 1;
        });
      },
    },

    idempotency: {
      async claim(companyId: string, key: string): Promise<"new" | "done"> {
        return client.transaction(companyId, async (query) => {
          const inserted = await query.query(
            "insert into door_idempotency (company_id, key, state) values ($1, $2, 'pending') on conflict do nothing returning key",
            [companyId, key],
          );
          return inserted.rows.length === 1 ? "new" : "done";
        });
      },
      async complete(companyId: string, key: string, result: { result: unknown; evidenceId: string }) {
        await client.transaction(companyId, (query) =>
          query.query("update door_idempotency set state = 'done', result = $3, evidence_id = $4 where company_id = $1 and key = $2 and state = 'pending'", [
            companyId,
            key,
            JSON.stringify(result.result),
            result.evidenceId,
          ]),
        );
      },
      async result(companyId: string, key: string) {
        return client.transaction(companyId, async (query) => {
          const { rows } = await query.query("select result, evidence_id from door_idempotency where company_id = $1 and key = $2 and state = 'done'", [companyId, key]);
          if (rows.length === 0) return undefined;
          return { result: rows[0].result, evidenceId: String(rows[0].evidence_id) };
        });
      },
    },

    decisions: {
      async append(row: DecisionRow) {
        await client.transaction(row.companyId, (query) =>
          query.query(
            "insert into door_decisions (id, company_id, user_id, action, outcome, code, ksor_versions, at) values ($1, $2, $3, $4, $5, $6, $7, $8)",
            [row.id, row.companyId, row.userId, row.action, row.outcome, row.code ?? null, row.ksorVersions, row.at],
          ),
        );
      },
    },

    intents: {
      async append(row: IntentRow): Promise<IntentRow> {
        await client.transaction(row.companyId, (query) =>
          query.query("insert into door_intents (id, company_id, action, key, at) values ($1, $2, $3, $4, $5)", [row.id, row.companyId, row.action, row.key, row.at]),
        );
        return row;
      },
    },

    evidence: {
      async append(row: EvidenceRow): Promise<EvidenceRow> {
        await client.transaction(row.companyId, (query) =>
          query.query("insert into door_evidence (id, company_id, intent_id, summary, at) values ($1, $2, $3, $4, $5)", [row.id, row.companyId, row.intentId, row.summary, row.at]),
        );
        return row;
      },
    },
  };
}
