import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";

const scriptPath = path.resolve("scripts/generate-oauth-migration.mjs");

// Loaded once at collection time: the script imports better-auth, which takes
// several seconds on a cold worker and would otherwise eat a per-test timeout.
// @ts-expect-error - local .mjs script has no declaration file
const mod = await import("../scripts/generate-oauth-migration.mjs");

describe("oauth migration generation script (no DB)", () => {
  it("uses the installed better-auth db/migration export for getMigrations", async () => {
    const mod = await import("better-auth/db/migration");
    expect(typeof mod.getMigrations).toBe("function");
  });

  it("script imports getMigrations from the verified export path and does not call runMigrations()", () => {
    const script = fs.readFileSync(scriptPath, "utf8");
    expect(script).toContain('from "better-auth/db/migration"');
    expect(script).not.toContain('from "better-auth/db"');
    expect(script).toContain("compileMigrations()");
    expect(script).not.toContain(".runMigrations(");
    expect(script).toContain("throwOnUnsafe: false");
  });

  it("parses schema drift and unsafe-change diagnostics with table/column/direction", async () => {
    const schema = mod.parseSchemaProblem(
      `Column "clientSecret" on table "oauthClient" is required but Better Auth never writes it, so every insert into "oauthClient" fails. Drop the column, make it nullable, or give it a database default.`,
    );
    expect(schema).toMatchObject({
      kind: "unexpected-required-column",
      table: "oauthClient",
      column: "clientSecret",
      database: { required: true, nullable: false },
      expectedSchema: { required: false, nullable: true },
    });
    expect(schema.direction).toContain("database column is required/NOT NULL");
    expect(schema.direction).toContain("Better Auth schema expects it to be optional");

    const unsafe = mod.parseUnsafeChange(
      `Cannot add required column "redirectUris" to populated table "oauthClient": the schema declares no default value, so existing rows have no value to backfill.`,
    );
    expect(unsafe).toMatchObject({
      kind: "unsafe-add-required-column",
      table: "oauthClient",
      column: "redirectUris",
      database: { tablePopulated: true, columnExists: false },
      expectedSchema: { required: true, nullable: false, hasSafeDefault: false },
    });
    expect(unsafe.direction).toContain("Better Auth schema requires this column");
    expect(unsafe.direction).toContain("no safe default/backfill");
  });

  it("captures all seven known nullable-column drift warnings with exact table/column/raw-message correspondence", async () => {
    const cases = [
      ["oauthRefreshToken", "expiresAt"],
      ["oauthRefreshToken", "createdAt"],
      ["oauthAccessToken", "token"],
      ["oauthAccessToken", "expiresAt"],
      ["oauthAccessToken", "createdAt"],
      ["oauthConsent", "createdAt"],
      ["oauthConsent", "updatedAt"],
    ] as const;

    const logs = cases.map(([table, column]) => ({
      level: "warn",
      message: `Column "${column}" on table "${table}" stays nullable while the schema declares the field required, so existing rows can still hold null. Backfill every row for this column and enforce NOT NULL to remove the drift.`,
    }));

    // include noise that must not create drift entries
    logs.splice(3, 0, { level: "info", message: "ignored info" } as any);
    logs.push({ level: "warn", message: "Some unrelated warning" } as any);

    const drift = mod.collectNullableDriftWarnings(logs);
    expect(drift).toHaveLength(7);
    expect(drift.map((d: any) => `${d.table}.${d.column}`)).toEqual(cases.map(([t, c]) => `${t}.${c}`));

    for (let i = 0; i < cases.length; i++) {
      const [table, column] = cases[i];
      const item = drift[i];
      expect(item.kind).toBe("nullable-column-drift");
      expect(item.table).toBe(table);
      expect(item.column).toBe(column);
      expect(item.database).toEqual({ nullable: true });
      expect(item.expectedSchema).toEqual({ required: true, nullable: false });
      expect(item.direction).toContain("database column is nullable");
      expect(item.direction).toContain("required/NOT NULL");
      expect(item.source).toBe("better-auth:getMigrations.logger.warn");
      // Regression: raw message must belong to the same table+column.
      expect(item.message).toContain(`Column "${column}" on table "${table}"`);
      expect(item.message).toBe(logs.filter((l: any) => l.level === "warn" && l.message.includes(`"${column}" on table "${table}"`))[0].message);
    }

    const report = mod.formatDiagnostics({ toBeCreated: [], toBeAdded: [], toBeAddedIndexes: [], schemaProblems: [], unsafeChanges: [] }, { capturedLogs: logs });
    expect(report.summary.nullableColumnDriftCount).toBe(7);
    expect(report.nullableColumnDrift).toHaveLength(7);
    expect(report.summary.capturedWarningCount).toBe(8); // 7 drift + 1 unrelated warn
    expect(report.summary.unparsedWarningCount).toBe(1);
  });

  it("formats diagnostics for empty and non-empty results without guessing metadata", async () => {
    const empty = mod.formatDiagnostics({ toBeCreated: [], toBeAdded: [], toBeAddedIndexes: [], unsafeChanges: [], schemaProblems: [] }, { capturedLogs: [] });
    expect(empty.summary).toMatchObject({
      schemaProblemCount: 0,
      unsafeChangeCount: 0,
      nullableColumnDriftCount: 0,
      capturedWarningCount: 0,
      unparsedWarningCount: 0,
      toBeCreated: [],
      toBeAdded: [],
      toBeAddedIndexes: [],
    });
    expect(empty.nullableColumnDrift).toEqual([]);
    expect(empty.limitations.length).toBeGreaterThan(0);

    const report = mod.formatDiagnostics({
      toBeCreated: [{ table: "oauthClient" }],
      toBeAdded: [{ table: "oauthAccessToken" }],
      toBeAddedIndexes: [{ table: "oauthAccessToken", name: "oauthAccessToken_token_idx" }],
      unsafeChanges: [
        `Cannot add required column "redirectUris" to populated table "oauthClient": the schema declares no default value, so existing rows have no value to backfill.`,
      ],
      schemaProblems: [
        `Column "clientSecret" on table "oauthClient" is required but Better Auth never writes it, so every insert into "oauthClient" fails. Drop the column, make it nullable, or give it a database default.`,
      ],
    }, {
      capturedLogs: [
        { level: "warn", message: `Column "expiresAt" on table "oauthRefreshToken" stays nullable while the schema declares the field required, so existing rows can still hold null. Backfill every row for this column and enforce NOT NULL to remove the drift.` },
        { level: "warn", message: "Some unrelated warning" },
        { level: "info", message: "ignored" },
      ],
    });

    expect(report.summary).toMatchObject({
      schemaProblemCount: 1,
      unsafeChangeCount: 1,
      nullableColumnDriftCount: 1,
      capturedWarningCount: 2,
      unparsedWarningCount: 1,
      toBeCreated: ["oauthClient"],
      toBeAdded: ["oauthAccessToken"],
      toBeAddedIndexes: [{ table: "oauthAccessToken", name: "oauthAccessToken_token_idx" }],
    });
    expect(report.schemaProblems[0]).toMatchObject({ table: "oauthClient", column: "clientSecret" });
    expect(report.unsafeChanges[0]).toMatchObject({ table: "oauthClient", column: "redirectUris" });
    expect(report.nullableColumnDrift[0]).toMatchObject({ table: "oauthRefreshToken", column: "expiresAt" });
  });

  it("handles missing metadata / unparsed messages explicitly", async () => {
    const schema = mod.parseSchemaProblem("unexpected format");
    const unsafe = mod.parseUnsafeChange("another unexpected format");
    expect(schema).toMatchObject({ kind: "schema-problem", table: null, column: null });
    expect(schema.limitation).toContain("did not match known");
    expect(unsafe).toMatchObject({ kind: "unsafe-change", table: null, column: null });
    expect(unsafe.limitation).toContain("did not match known");

    const drift = mod.collectNullableDriftWarnings([{ level: "warn", message: "not a drift warning" }]);
    expect(drift).toEqual([]);
  });

  it("enforces staging safeguards and host/branch validation", async () => {
    const base = {
      environment: "staging",
      confirmedBranch: "staging-oauth",
      expectedHost: "ep-example.neon.tech",
      dbUrl: "postgresql://user:pass@ep-example.neon.tech/neondb",
    };

    expect(mod.validateArgs(base)).toBeNull();
    expect(mod.validateArgs({ ...base, environment: "production" })).toContain("environment staging");
    expect(mod.validateArgs({ ...base, confirmedBranch: "main" })).toContain("production/main");
    expect(mod.validateArgs({ ...base, confirmedBranch: "feature-x" })).toContain("staging/dev/preview/test");
    expect(mod.validateArgs({ ...base, expectedHost: "other.neon.tech" })).toContain("host mismatch");
    expect(mod.validateArgs({ ...base, expectedHost: "db.example.com", dbUrl: "postgresql://user:pass@db.example.com/neondb" })).toContain("Neon host");
    expect(mod.validateArgs({ ...base, dbUrl: undefined })).toContain("STAGING_DATABASE_URL");

    // Regression: a substring check used to let production-looking names through
    // because they also contained "branch"/"preview", and let "latest" through "test".
    expect(mod.validateBranchName("production-branch")).toContain("production/main");
    expect(mod.validateBranchName("prod-preview")).toContain("production/main");
    expect(mod.validateBranchName("main-staging")).toContain("production/main");
    expect(mod.validateBranchName("primary-dev")).toContain("production/main");
    expect(mod.validateBranchName("latest")).toContain("staging/dev/preview/test");
    expect(mod.validateBranchName("domain-work")).toContain("staging/dev/preview/test");
    expect(mod.validateBranchName("staging/oauth")).toBeNull();
    expect(mod.validateBranchName("feature-test")).toBeNull();
  });

  it("keeps overwrite protection and no-destructive-SQL safeguards in script", () => {
    const script = fs.readFileSync(scriptPath, "utf8");
    expect(script).toContain("--confirm-overwrite");
    expect(script).toContain("Output already exists");
    expect(script).toContain("Diagnostics output already exists");
    expect(script).toContain("compileMigrations()");
    expect(script).not.toContain(".runMigrations(");
    expect(script).not.toContain("ALTER TABLE");
    expect(script).not.toContain("DROP TABLE");
    expect(script).toContain("oauth-provider-migration.diagnostics.json");
  });
});
