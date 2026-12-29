import { neon } from "@neondatabase/serverless";

function arg(name: string): string | undefined {
  const index = process.argv.indexOf(`--${name}`);
  return index >= 0 ? process.argv[index + 1] : undefined;
}

type Entry = { store: string; removed: number; remaining: number; note?: string };

async function main() {
  const company = arg("company");
  const requestedBy = arg("requested-by") ?? "unknown";
  const confirm = process.argv.includes("--confirm");
  if (!company || !confirm) {
    console.error("Usage: --company <id> --requested-by <role> --confirm (requires DATABASE_URL in env)");
    process.exit(1);
  }
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL is required (set it in your terminal/env; do not paste into chat).");
  const sql = neon(url);

  // Tables with a company_id column are tenant stores in Neon.
  const tables = (await sql`
    select table_name
    from information_schema.columns
    where table_schema = 'public' and column_name = 'company_id'
    order by table_name
  `) as Array<{ table_name: string }>;

  const deleted: Entry[] = [];
  for (const { table_name } of tables) {
    // erase personal content for append-only tables by deleting rows for this made-up company;
    // real production flow would erase content + append erasure record per deletion.md.
    const removedRows = (await sql.query(`delete from "${table_name}" where company_id = $1 returning 1`, [company])) as Array<{ "?column?": number }>;
    const remainingRows = (await sql.query(`select count(*)::int as n from "${table_name}" where company_id = $1`, [company])) as Array<{ n: number }>;
    const note = ["case_records", "case_matters", "door_decisions", "door_intents", "door_evidence"].includes(table_name)
      ? "append-only in product: this made-up-company branch proof deleted test rows; production must erase personal content + append erasure record"
      : undefined;
    deleted.push({ store: `Neon table: ${table_name}`, removed: removedRows.length, remaining: remainingRows[0]?.n ?? 0, ...(note ? { note } : {}) });
  }

  const kept = [
    { store: "R2 receipt files", reason: "R2 adapter not configured in this local run; delete org:<companyId>/ prefix in deployed adapter" },
    { store: "Durable Objects (conversations/coordinator/drafts)", reason: "DO adapter not configured in this local run" },
    { store: "Workflows", reason: "Workflow adapter not configured in this local run" },
    { store: "Messaging platform copies", reason: "Meta/WhatsApp keeps its own copies under its terms" },
    { store: "Model provider records", reason: "provider retention; we pick providers that don't train on customer data" },
    { store: "AI Gateway logs", reason: "gateway retention setting; prompt logging off" },
    { store: "Worker/MCP logs", reason: "platform retention; not individually deletable per tenant" },
    { store: "Backups and platform copies", reason: "expire by rotation" },
    { store: "Knowledge passages (shared KSoR)", reason: "shared, no customer data, not per-company" },
  ];

  const record = {
    id: `lineage-neon-${Date.now()}`,
    companyId: company,
    requestedBy,
    at: new Date().toISOString(),
    complete: deleted.every((e) => e.remaining === 0),
    deleted,
    kept,
    note: "Real Neon-branch proof (throwaway branch). R2/DO/Workflow adapters not wired in this local script.",
  };
  console.log(JSON.stringify(record, null, 2));
  if (!record.complete) process.exit(2);
}

await main();
