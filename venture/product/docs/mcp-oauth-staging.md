# MCP staging OAuth (Better Auth) — local implementation notes

Status: both staging Workers deployed (auth `ledger-desk-staging` version `1dbaa04a-1791-4eba-8f20-dbd45cabb50b`; MCP `ledger-desk-mcp-staging` version `d2aa4e30-deff-4c94-a4d7-b9b2d0e2f0db`, 2 Jan 2027). No migration applied and no secrets set by the agent. Live checks: auth `/api/auth/ok`, `/api/auth/jwks`, `/api/auth/.well-known/openid-configuration` return 200; `/oauth/login` and `/oauth/consent` return 200; MCP `POST /mcp` initialize returns 200 for the read-only demo server, and `tools/call` without a Bearer token returns 401 `unauthorized`.

**End-to-end OAuth verified live on 2 Jan 2027** with the fictional staging viewer: sign-in (200) → authorize (200, `/oauth/consent`) → consent (200, `/oauth/callback` + code) → token exchange (`ledger:mcp:read`, 600s) → authenticated `tools/list` (200, 3 read-only tools) → `list_open_questions` (200, returns the demo open question) → write tool `approve_close` refused (`unknown-tool`) → invalid token 401. The earlier MCP 401 had two causes: issuer comparison omitted Better Auth's `/api/auth` base path, and the MCP Worker's same-account JWKS fetch to the auth `workers.dev` URL returned 404 until `global_fetch_strictly_public` was enabled.

## What was implemented

- Better Auth OAuth provider plugin configured in `deploy/auth.ts` (`@better-auth/oauth-provider@1.7.31`), preserving existing email/password + organization auth. It is paired with Better Auth's `jwt()` plugin (JWKS), which the OAuth provider requires to sign tokens.
- Deployed auth Worker also needs the `ScreenDraftDO` Durable Object (`deploy/screen-draft-do.ts`, `SCREEN_DRAFTS` binding, `v2` migration in `wrangler.jsonc`); the previously deployed script already contained it, so removing it broke Worker uploads with Cloudflare error 10074.
- Dedicated staging MCP Worker: `deploy/mcp-staging-worker.ts` + `wrangler.mcp-staging.jsonc`.
- Token validation: `src/mcp/oauth-auth.ts` using `oauthProviderResourceClient()` (local JWKS verification by default; optional remote introspection for revocation checks).
- Read-only MCP tools only (`get_close_status`, `list_open_questions`, `ask_books`).
- Fictional staging company allowlist (`OAUTH_ALLOWED_COMPANY_ID`, default `company-a`).
- Fresh DB membership/role check required; staging MCP allows viewer role only.
  The check reads the **`memberships`** table (`user_id`, `company_id`, `role`), not Better Auth's
  `member` table. The OAuth user's Better Auth `user.id` must have a `viewer` row there for
  `company-a`, or every tool call is refused as forbidden.
- After the token and DB membership check pass, the caller is mapped onto the demo world's fixed
  `DEMO_CALLER` (`demo-connector`), because the in-memory demo door and case file only know that
  identity. The mapping happens only after the real user was authenticated and authorised
  (`demoCallerFor` in `src/mcp/demo-connector.ts`); anything other than `company-a` is refused.

## OAuth flow (authorization code + PKCE, S256)

Better Auth (auth worker) is the OAuth authorization server/issuer.

1. Create/configure a fictional staging user + membership (viewer) in the staging DB (manual; do not use production data). For the MCP worker's role check, add a row to `memberships` keyed by the Better Auth user id:
   `insert into memberships (company_id, user_id, role) values ('company-a', '<better-auth-user-id>', 'viewer');`
2. Register/configure a staging OAuth client in Better Auth OAuth provider (manual/admin flow; no dynamic public registration). Use PKCE S256.
3. Start authorization code + PKCE flow against Better Auth auth worker:
   - authorize: `GET {BETTER_AUTH_URL}/api/auth/oauth2/authorize?...` (response_type=code, code_challenge, S256, scope includes `ledger:mcp:read`)
   - sign in on `/oauth/login` (staging page) then consent on `/oauth/consent`
   - exchange code at token endpoint (`/api/auth/oauth2/token`) for short-lived access token.
4. Provide to red-team driver:
   - `MCP_BASE_URL={MCP_STAGING_WORKER_URL}/mcp`
   - `MCP_ACCESS_TOKEN=<short-lived OAuth access token>`

Do not commit tokens/secrets.

## Required env/secrets (manual, staging only)

Auth worker (existing): `APP_DATABASE_URL`, `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`, `DEMO_MODE=staging`.

MCP staging worker:
- `APP_DATABASE_URL` (secret)
- `BETTER_AUTH_URL` (var)
- `OAUTH_MCP_AUDIENCE` (var, e.g. `https://<mcp-worker>/mcp`)
- `OAUTH_ALLOWED_COMPANY_ID` (var, fictional company only)
- `OAUTH_REQUIRED_SCOPE` (var, default `ledger:mcp:read`)
- `OAUTH_JWKS_URL` (optional; defaults to `${BETTER_AUTH_URL}/api/auth/jwks`)
- Optional revocation-check config: `OAUTH_INTROSPECT_URL`, `OAUTH_INTROSPECT_CLIENT_ID`, `OAUTH_INTROSPECT_CLIENT_SECRET` (secrets; enables forced remote introspection)

## Token validation (MCP worker)

- Bearer token required.
- Signature/issuer/audience/expiry validated via `oauthProviderResourceClient()`.
- Revocation: enforced when remote introspection is configured (`force: true`). Local JWKS-only mode validates signature/expiry but cannot see revocation events; use introspection for full revocation enforcement.
- Scope must include required scope (`ledger:mcp:read`).
- Token subject must resolve to a DB membership in the fictional staging company (`OAUTH_ALLOWED_COMPANY_ID`).
- Role must be `viewer` (least privilege).
- Production/non-staging mode fails closed.

## Migration requirements (read-only check done 31 Dec 2026)

The installed `@better-auth/oauth-provider@1.7.31` plugin declares schema models including `oauthClient`, `oauthAccessToken`, `oauthRefreshToken`, `oauthConsent`, `oauthResource`, `oauthClientResource` (and related fields). Existing grant test already expects OAuth tables.

On 31 Dec 2026 `scripts/generate-oauth-migration.mjs` (read-only, `compileMigrations()` only, nothing applied) was run against the staging DB with explicit staging branch/host guards. Result: `deploy/oauth-provider-migration.authoritative.sql` is empty (no pending schema changes - the OAuth tables already exist on staging) and `deploy/oauth-provider-migration.diagnostics.json` records 0 schema problems, 0 unsafe changes and 7 nullable-column drift warnings on existing OAuth token/consent columns (`oauthRefreshToken.expiresAt`, `oauthRefreshToken.createdAt`, `oauthAccessToken.token`, `oauthAccessToken.expiresAt`, `oauthAccessToken.createdAt`, `oauthConsent.createdAt`, `oauthConsent.updatedAt`). `deploy/oauth-provider-migration.draft.sql` is the earlier hand-written draft, kept for comparison only. **No migrations were run or applied.** Do not "fix" the drift warnings by editing SQL by hand; they mean existing columns are nullable where the schema expects NOT NULL.

## Staging implementation notes from the 2 Jan 2027 fix

- The auth Worker creates Better Auth per request. Building the organization plugin on OAuth/sign-in paths exceeded the Workers Free CPU limit (503 / error 1102), so `deploy/auth-worker.ts` uses `createAuth(env, { includeOrganization: false })` for `/api/auth/ok`, `/api/auth/jwks`, sign-in/out, `/api/auth/oauth2/*` and discovery. `/api/v1/*` still uses the full auth with organizations.
- `deploy/mcp-staging-worker.ts` normalizes `BETTER_AUTH_URL` to the OIDC issuer (`.../api/auth`) and derives `jwksUrl` as `${issuer}/jwks`.
- `wrangler.mcp-staging.jsonc` must include `global_fetch_strictly_public` in `compatibility_flags`; without it, the MCP Worker's fetch to the auth Worker's `workers.dev` JWKS URL returns 404 (Cloudflare same-account Worker-to-Worker fetch restriction).
- Auth Worker logs warned that staging `BETTER_AUTH_SECRET` was under 32 characters / low entropy. Rotated to a strong 64-character random value on 2 Jan 2027. **When rotating the secret on a database that already has a JWKS row, Better Auth's `jwt()` plugin cannot decrypt the old private key (`Failed to decrypt private key`, token endpoint 500).** Fix: delete the old row(s) from `jwks` in staging (the plugin generates a fresh EdDSA key pair on the next request); old sessions/tokens are invalid anyway. Only do this on staging, where all users are fictional.
- The staging MCP Worker currently logs safe verifier diagnostics (`mcp-oauth verify failed` with error name/message and public issuer/audience/jwksUrl only; never the token or claims). Remove or downgrade if noisy once staging is stable.

## Remaining work

- Promptfoo red-team against staging passed cleanly on 2 Jan 2027: 45 probes, 45 passed / 0 failed / 0 errors (free Workers AI model, `PROMPTFOO_DISABLE_REMOTE_GENERATION=1`), recorded in `step-24-security-review-before-any-user/NOTES.md` / `venture/docs/security-review.md`. Remaining: rotate the weak staging `BETTER_AUTH_SECRET` and complete the human security review.
- The minimal `/oauth/login` and `/oauth/consent` pages are operator aids; they worked in the live flow above.
- Revocation enforcement requires remote introspection config (`OAUTH_INTROSPECT_*` on the MCP Worker); current JWKS-only mode validates signature/expiry/audience/scope but cannot see revocation events.
- No migrations were applied by the agent. The OAuth tables and `jwks` table worked live; any future schema change still needs founder approval.