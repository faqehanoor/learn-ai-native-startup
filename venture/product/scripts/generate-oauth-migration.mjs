#!/usr/bin/env node
/**
 * READ-ONLY migration SQL generation for Better Auth OAuth provider.
 *
 * - Uses Better Auth getMigrations(...).compileMigrations() only.
 * - NEVER calls runMigrations() / never applies SQL.
 * - NEVER applies SQL or modifies DB objects.
 * - NEVER prints/logs/saves DB credentials.
 *
 * Usage:
 *   $env:STAGING_DATABASE_URL="..."   # set in shell only, do not paste in chat
 *   node scripts/generate-oauth-migration.mjs --environment staging --confirmed-branch <branch-name> --expected-host <db-host>
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { jwt, organization } from "better-auth/plugins";
import { createAccessControl } from "better-auth/plugins/access";
import { defaultStatements, ownerAc } from "better-auth/plugins/organization/access";
import { oauthProvider } from "@better-auth/oauth-provider";
import { getMigrations } from "better-auth/db/migration";
import { Pool } from "@neondatabase/serverless";
import { PostgresDialect } from "kysely";

export function fail(msg) {
  console.error(`STOP: ${msg}`);
  process.exit(1);
}

export function argValue(argv, name) {
  const idx = argv.indexOf(name);
  if (idx === -1) return undefined;
  return argv[idx + 1];
}

export function hasFlag(argv, name) {
  return argv.includes(name);
}

export function parseArgs(argv) {
  return {
    environment: argValue(argv, "--environment"),
    confirmedBranch: argValue(argv, "--confirmed-branch"),
    expectedHost: argValue(argv, "--expected-host"),
    allowOverwrite: hasFlag(argv, "--confirm-overwrite"),
  };
}

/**
 * Check the branch name token by token. Plain substring checks are unsafe in both
 * directions here: "production-branch" or "prod-preview" would pass a substring
 * allow-list, and "latest" or "domain-test" would pass a substring allow-list too.
 */
export function validateBranchName(confirmedBranch) {
  const tokens = confirmedBranch.trim().toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
  const forbidden = ["prod", "production", "main", "primary", "master"];
  if (tokens.some((token) => forbidden.includes(token))) {
    return "Refusing: branch confirmation looks like production/main.";
  }
  const allowed = ["staging", "stage", "stg", "dev", "development", "preview", "test", "tests", "testing", "qa", "sandbox"];
  if (!tokens.some((token) => allowed.includes(token))) {
    return "Refusing: --confirmed-branch must clearly indicate a staging/dev/preview/test branch.";
  }
  return null;
}

export function validateArgs({ environment, confirmedBranch, expectedHost, dbUrl }) {
  if (environment !== "staging") return "Missing or invalid --environment staging.";
  if (!confirmedBranch || !confirmedBranch.trim()) return "Missing --confirmed-branch <branch-name>.";
  if (!expectedHost || !expectedHost.trim()) return "Missing --expected-host <database-host>.";

  const branchProblem = validateBranchName(confirmedBranch);
  if (branchProblem) return branchProblem;

  if (!dbUrl) return "STAGING_DATABASE_URL is not set in process environment.";

  let parsed;
  try {
    parsed = new URL(dbUrl);
  } catch {
    return "STAGING_DATABASE_URL is not a valid URL (value not shown).";
  }

  const actualHost = parsed.hostname;
  if (actualHost !== expectedHost) {
    return "Expected host mismatch. Connection host did not match --expected-host (values not shown).";
  }
  if (!actualHost.includes("neon")) {
    // Fail closed: this script is intended for staging Neon verification workflow.
    return "Refusing: expected host does not look like a Neon host.";
  }
  return null;
}

export function parseSchemaProblem(message) {
  const m = message.match(/^Column "([^"]+)" on table "([^"]+)" is required but Better Auth never writes it/);
  if (m) {
    return {
      kind: "unexpected-required-column",
      table: m[2],
      column: m[1],
      database: { required: true, nullable: false },
      expectedSchema: { required: false, nullable: true },
      direction: "database column is required/NOT NULL, but Better Auth schema expects it to be optional/unwritten",
      message,
    };
  }
  return {
    kind: "schema-problem",
    table: null,
    column: null,
    database: null,
    expectedSchema: null,
    direction: "unknown (unparsed schema problem)",
    message,
    limitation: "Message did not match known Better Auth 1.7.31 schema-problem format; no metadata guessed.",
  };
}

export function parseUnsafeChange(message) {
  const m = message.match(/^Cannot add required column "([^"]+)" to populated table "([^"]+)"/);
  if (m) {
    return {
      kind: "unsafe-add-required-column",
      table: m[2],
      column: m[1],
      database: { tablePopulated: true, columnExists: false },
      expectedSchema: { required: true, nullable: false, hasSafeDefault: false },
      direction: "Better Auth schema requires this column, but existing DB table is populated and has no safe default/backfill",
      message,
    };
  }
  return {
    kind: "unsafe-change",
    table: null,
    column: null,
    database: null,
    expectedSchema: null,
    direction: "unknown (unparsed unsafe change)",
    message,
    limitation: "Message did not match known Better Auth 1.7.31 unsafe-change format; no metadata guessed.",
  };
}

export function parseNullableDriftWarning(message) {
  // Better Auth 1.7.31 (get-migration.mjs) emits this logger.warn when an existing
  // DB column is nullable but schema declares field required (field.required !== false).
  const m = message.match(
    /^Column "([^"]+)" on table "([^"]+)" stays nullable while the schema declares the field required/,
  );
  if (m) {
    return {
      kind: "nullable-column-drift",
      table: m[2],
      column: m[1],
      database: { nullable: true },
      expectedSchema: { required: true, nullable: false },
      direction: "database column is nullable, but Better Auth schema expects the field to be required/NOT NULL",
      message,
      source: "better-auth:getMigrations.logger.warn",
    };
  }
  return null;
}

export function collectNullableDriftWarnings(logs) {
  const warnings = [];
  const seen = new Set();
  for (const entry of logs ?? []) {
    const level = entry?.level;
    if (level !== "warn") continue;
    // Preserve the exact captured message for this log entry (no reuse/mutation).
    const message = String(entry?.message ?? "");
    const parsed = parseNullableDriftWarning(message);
    if (!parsed) continue;
    const key = `${parsed.table}\0${parsed.column}\0${message}`;
    if (seen.has(key)) continue;
    seen.add(key);
    warnings.push({
      ...parsed,
      // Ensure the reported raw message is the exact message that was parsed.
      message,
    });
  }
  return warnings;
}

export function createWarningCollector() {
  const logs = [];
  return {
    logs,
    logger: {
      level: "warn",
      log(level, message, ...args) {
        // Capture each warning as its own immutable record. Better Auth 1.7.31
        // passes the full warning string as `message`; args are preserved but not
        // used to guess missing metadata.
        const rawMessage = String(message ?? "");
        const extra = (args ?? []).filter((a) => a !== undefined).map((a) => String(a));
        const fullMessage = [rawMessage, ...extra].filter(Boolean).join(" ");
        logs.push(Object.freeze({ level: String(level), message: fullMessage, rawMessage, args: extra }));
      },
    },
  };
}

export function formatDiagnostics(migrations, { capturedLogs = [] } = {}) {
  const schemaProblems = (migrations.schemaProblems ?? []).map(parseSchemaProblem);
  const unsafeChanges = (migrations.unsafeChanges ?? []).map(parseUnsafeChange);
  const nullableColumnDrift = collectNullableDriftWarnings(capturedLogs);
  const unparsedWarningCount = (capturedLogs ?? []).filter((l) => l?.level === "warn" && !parseNullableDriftWarning(String(l?.message ?? ""))).length;
  return {
    schemaProblems,
    unsafeChanges,
    nullableColumnDrift,
    summary: {
      schemaProblemCount: schemaProblems.length,
      unsafeChangeCount: unsafeChanges.length,
      nullableColumnDriftCount: nullableColumnDrift.length,
      capturedWarningCount: (capturedLogs ?? []).filter((l) => l?.level === "warn").length,
      unparsedWarningCount,
      toBeCreated: (migrations.toBeCreated ?? []).map((t) => t.table),
      toBeAdded: (migrations.toBeAdded ?? []).map((t) => t.table),
      toBeAddedIndexes: (migrations.toBeAddedIndexes ?? []).map((i) => ({ table: i.table, name: i.name })),
    },
    limitations: [
      "getMigrations() does not expose DB introspection metadata in its return value; nullable-column drift is captured from Better Auth logger.warn during introspection and parsed into structured fields.",
      "Only Better Auth 1.7.31 nullable-drift warning format is parsed. Unrecognized warnings are not guessed.",
    ],
  };
}

export function printDiagnostics(report) {
  console.log("=== Migration diagnostics (separate from SQL) ===");
  console.log(`Schema problems: ${report.summary.schemaProblemCount}`);
  for (const item of report.schemaProblems) {
    const where = item.table && item.column ? `${item.table}.${item.column}` : "(unknown location)";
    console.log(`- [schema-problem] ${where}`);
    console.log(`  direction: ${item.direction}`);
    console.log(`  message: ${item.message}`);
  }
  console.log(`Unsafe changes: ${report.summary.unsafeChangeCount}`);
  for (const item of report.unsafeChanges) {
    const where = item.table && item.column ? `${item.table}.${item.column}` : "(unknown location)";
    console.log(`- [unsafe-change] ${where}`);
    console.log(`  direction: ${item.direction}`);
    console.log(`  message: ${item.message}`);
  }
  console.log(`Nullable column drift warnings: ${report.summary.nullableColumnDriftCount}`);
  for (const item of report.nullableColumnDrift ?? []) {
    const where = item.table && item.column ? `${item.table}.${item.column}` : "(unknown location)";
    console.log(`- [nullable-drift] ${where}`);
    console.log(`  database: nullable=${String(item.database?.nullable)}`);
    console.log(`  expected schema: required=${String(item.expectedSchema?.required)} nullable=${String(item.expectedSchema?.nullable)}`);
    console.log(`  direction: ${item.direction}`);
    console.log(`  message: ${item.message}`);
  }
  if ((report.summary.unparsedWarningCount ?? 0) > 0) {
    console.log(`Unparsed warnings (not guessed): ${report.summary.unparsedWarningCount}`);
  }
  console.log(`Tables to create: ${report.summary.toBeCreated.join(", ") || "(none)"}`);
  console.log(`Tables with fields to add: ${report.summary.toBeAdded.join(", ") || "(none)"}`);
  console.log(
    `Indexes to add: ${report.summary.toBeAddedIndexes.map((i) => `${i.table}.${i.name}`).join(", ") || "(none)"}`,
  );
}

export function buildAuthOptions(dbUrl, { logger } = {}) {
  // Build the same auth options as deploy/auth.ts (no behavior change; no secrets printed).
  const ac = createAccessControl(defaultStatements);
  const roles = {
    owner: ownerAc,
    reviewer: ac.newRole({ ac: ["read"] }),
    viewer: ac.newRole({ ac: ["read"] }),
  };

  const pool = new Pool({ connectionString: dbUrl });
  const dialect = new PostgresDialect({ pool: pool });
  const authOptions = {
    database: { dialect, type: "postgres" },
    secret: "migration-generation-only-not-used",
    baseURL: process.env.BETTER_AUTH_URL || "https://ledger-desk-staging.learn-mcp-step-14.workers.dev",
    emailAndPassword: { enabled: true },
    ...(logger ? { logger } : {}),
    plugins: [
      organization({ ac, roles, creatorRole: "owner" }),
      jwt(),
      oauthProvider({
        loginPage: "/oauth/login",
        consentPage: "/oauth/consent",
        scopes: ["openid", "profile", "offline_access", "ledger:mcp:read"],
        allowDynamicClientRegistration: false,
        allowUnauthenticatedClientRegistration: false,
        accessTokenExpiresIn: 600,
        refreshTokenExpiresIn: 3600,
        codeExpiresIn: 300,
        grantTypes: ["authorization_code", "refresh_token"],
      }),
    ],
  };
  return { authOptions, pool };
}

async function main(argv = process.argv) {
  const args = parseArgs(argv);
  const dbUrl = process.env.STAGING_DATABASE_URL;
  const validationError = validateArgs({ ...args, dbUrl });
  if (validationError) fail(validationError);

  const here = path.dirname(fileURLToPath(import.meta.url));
  const repoProduct = path.resolve(here, "..");
  const outPath = path.resolve(repoProduct, "deploy/oauth-provider-migration.authoritative.sql");
  const diagnosticsPath = path.resolve(repoProduct, "deploy/oauth-provider-migration.diagnostics.json");
  if (fs.existsSync(outPath) && !args.allowOverwrite) {
    fail(`Output already exists: ${path.relative(repoProduct, outPath)}. Re-run with --confirm-overwrite only if intended.`);
  }
  if (fs.existsSync(diagnosticsPath) && !args.allowOverwrite) {
    fail(`Diagnostics output already exists: ${path.relative(repoProduct, diagnosticsPath)}. Re-run with --confirm-overwrite only if intended.`);
  }

  const collector = createWarningCollector();
  const { authOptions, pool } = buildAuthOptions(dbUrl, { logger: collector.logger });
  try {
    // Official mechanism: compileMigrations() only. DO NOT call runMigrations().
    // throwOnUnsafe=false so read-only callers get unsafeChanges instead of throwing.
    const migrations = await getMigrations(authOptions, { throwOnUnsafe: false });
    const sql = await migrations.compileMigrations();
    const diagnostics = formatDiagnostics(migrations, { capturedLogs: collector.logs });

    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, sql, "utf8");
    fs.writeFileSync(diagnosticsPath, JSON.stringify(diagnostics, null, 2) + "\n", "utf8");

    console.log(`Wrote migration SQL to ${path.relative(repoProduct, outPath)}`);
    console.log(`Wrote diagnostics to ${path.relative(repoProduct, diagnosticsPath)}`);
    printDiagnostics(diagnostics);
    console.log("No migrations were applied. compileMigrations() was used; runMigrations() was not called.");
  } finally {
    await pool.end().catch(() => {});
  }
}

const isDirectRun = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;
if (isDirectRun) {
  try {
    await main(process.argv);
  } catch (err) {
    // Do not print credentials; show only generic error message.
    const message = err instanceof Error ? err.message : "Unknown error";
    console.error(`STOP: Migration generation failed (${message}).`);
    process.exit(1);
  }
}
