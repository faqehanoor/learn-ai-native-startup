import { describe, expect, it } from "vitest";

/**
 * The guard: the Worker's role must hold EXACTLY the privileges the migrations
 * intend. Neon's scoped read_write access can auto-grant on new tables, so any
 * extra grant fails here. It connects as ledger_worker (TEST_DATABASE_URL) and
 * reads its own grants from the catalog; it needs no DDL.
 */
const workerUrl = process.env.TEST_DATABASE_URL;
const suite = workerUrl ? describe : describe.skip;

// Update this map deliberately, in the same change as a migration.
const INTENDED = new Map([
  ["app_rows", "DELETE,INSERT,SELECT,UPDATE"],
  ["memberships", "SELECT"],
  ["notes", "DELETE,INSERT,SELECT,UPDATE"],
]);

suite("ledger_worker holds only the intended privileges", () => {
  it("matches the intended table grants exactly", async () => {
    const { Client } = await import("@neondatabase/serverless");
    const client = new Client({ connectionString: workerUrl }) as unknown as {
      connect: () => Promise<void>;
      end: () => Promise<void>;
      query: (text: string) => Promise<{ rows: Array<Record<string, unknown>> }>;
    };
    await client.connect();
    try {
      const { rows } = await client.query(
        `select table_name, string_agg(privilege_type, ',' order by privilege_type) as privileges
           from information_schema.role_table_grants
          where grantee = current_user
          group by table_name
          order by table_name`,
      );
      const actual = new Map(rows.map((row) => [String(row.table_name), String(row.privileges)]));
      expect(actual).toEqual(INTENDED);
    } finally {
      await client.end();
    }
  });

  it("has no DDL on the schema, and no BYPASSRLS", async () => {
    const { Client } = await import("@neondatabase/serverless");
    const client = new Client({ connectionString: workerUrl }) as unknown as {
      connect: () => Promise<void>;
      end: () => Promise<void>;
      query: (text: string) => Promise<{ rows: Array<Record<string, unknown>> }>;
    };
    await client.connect();
    try {
      const ddl = await client.query("select has_schema_privilege(current_user, 'public', 'create') as can_create");
      expect(ddl.rows[0]?.can_create).toBe(false);
      const role = await client.query("select rolbypassrls from pg_roles where rolname = current_user");
      expect(role.rows[0]?.rolbypassrls).toBe(false);
    } finally {
      await client.end();
    }
  });
});
