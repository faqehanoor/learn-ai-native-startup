# OAuth migration generation (staging only, read-only)

This generates Better Auth OAuth provider migration SQL using the official `getMigrations(...).compileMigrations()` API. It does **not** apply migrations.

## Safety

- Script: `scripts/generate-oauth-migration.mjs`
- Calls `compileMigrations()` only. **Never calls `runMigrations()`.**
- Does not print/log/save DB credentials.
- Fails closed unless you pass:
  - `--environment staging`
  - `--confirmed-branch <branch-name>` (must look like staging/dev/preview/test; rejects prod/production/main/primary)
  - `--expected-host <db-host>` (must exactly match the DB URL host)
- Refuses non-Neon hosts.
- Refuses to overwrite existing `deploy/oauth-provider-migration.authoritative.sql` unless `--confirm-overwrite` is passed.

## Verify the Neon branch before running

1. In Neon Console, open the project and confirm the **branch name** is a staging/dev branch (not production/main).
2. Copy the **read-only** connection string for that staging/dev branch if available.
3. Confirm the endpoint host in that connection string matches the staging/dev branch endpoint you expect.
4. Do not use a production branch/endpoint.

## Run locally (PowerShell)

```powershell
cd "C:\Users\pc\Desktop\Ai Native Startup\learn-ai-native-startup-fork\venture\product"
$env:STAGING_DATABASE_URL = "<read-only staging/dev Neon connection string>"  # do not paste in chat
node scripts/generate-oauth-migration.mjs --environment staging --confirmed-branch <staging-branch-name> --expected-host <staging-db-host>
Remove-Item Env:STAGING_DATABASE_URL
```

Output:
- `deploy/oauth-provider-migration.authoritative.sql`

If the file exists:
```powershell
node scripts/generate-oauth-migration.mjs --environment staging --confirmed-branch <staging-branch-name> --expected-host <staging-db-host> --confirm-overwrite
```

## After generation

- Review the SQL.
- Compare with `deploy/oauth-provider-migration.draft.sql`.
- Apply only after separate explicit approval, to staging DB only.

No DB connection was made by creating this script.

## Run result (31 Dec 2026, staging, read-only)

- `deploy/oauth-provider-migration.authoritative.sql`: empty - `compileMigrations()` found no pending schema changes; the OAuth provider tables already exist on the staging DB.
- `deploy/oauth-provider-migration.diagnostics.json`: 0 schema problems, 0 unsafe changes, 7 nullable-column drift warnings on existing OAuth token/consent columns (listed in the file). These are warnings about existing nullable columns, not SQL to run.
- Nothing was applied. `deploy/oauth-provider-migration.authoritative.20261231-120832.sql` is a duplicate timestamped copy of the same empty output and can be removed once reviewed.

## Branch-name guard (fixed 31 Dec 2026)

`--confirmed-branch` is now checked token by token: a name containing a prod/production/main/primary/master token is refused even if it also contains `branch` or `preview` (for example `production-branch`), and a name must contain a staging/dev/preview/test token as a whole word (so `latest` and `domain-test` no longer pass via a substring). The same guard is in `scripts/oauth-staging-register-client.mjs`, and both are covered by tests.