// Better Auth 1.7.31 with the organization plugin: the shell that connects the
// sign-in library to our Neon dev branch and our three roles. The core stays
// framework-free (src/tenant/); this file is the deployment wiring, like stage4.
//
// Verified against the installed package (node_modules/better-auth), not from memory:
// - roles are declared with createAccessControl(defaultStatements) + newRole;
// - the database can be { dialect, type: "postgres" } (Kysely), column casing "camel";
// - the organization plugin adds activeOrganizationId to the session.

import { Pool } from "@neondatabase/serverless";
import { betterAuth } from "better-auth";
import { jwt, organization } from "better-auth/plugins";
import { createAccessControl } from "better-auth/plugins/access";
import { defaultStatements, memberAc, ownerAc } from "better-auth/plugins/organization/access";
import { oauthProvider } from "@better-auth/oauth-provider";
import { PostgresDialect } from "kysely";

export type AuthEnv = {
  APP_DATABASE_URL: string;
  BETTER_AUTH_SECRET: string;
  BETTER_AUTH_URL?: string;
  /** Staging-only OAuth/MCP resource audience (e.g. https://...workers.dev/mcp). */
  OAUTH_MCP_AUDIENCE?: string;
  /** Staging-only trusted OAuth client id for the red-team/ops flow. */
  OAUTH_TRUSTED_CLIENT_ID?: string;
  /** Fail-closed guard; OAuth provider routes are only enabled in staging. */
  DEMO_MODE?: string;
};

// Owner manages the company; reviewer and viewer may only read it. What each may do
// in the PRODUCT is decided by src/core/roles.ts, checked in code on every tool.
const ac = createAccessControl(defaultStatements);
export const organizationRoles = {
  owner: ownerAc,
  reviewer: ac.newRole({ ac: ["read"] }),
  viewer: ac.newRole({ ac: ["read"] }),
};

export const MCP_OAUTH_SCOPES = ["openid", "profile", "offline_access", "ledger:mcp:read"] as const;
const MCP_STAGING_RESOURCE = "https://ledger-desk-mcp-staging.learn-mcp-step-14.workers.dev/mcp";

export type CreateAuthOptions = {
  /** Set false for OAuth/sign-in routes that do not need the organization plugin. */
  includeOrganization?: boolean;
};

type PostgresDialectConfig = NonNullable<ConstructorParameters<typeof PostgresDialect>[0]>;
type KyselyPool = PostgresDialectConfig["pool"];

function oauthPlugin(trustedClients: Set<string> | undefined) {
  return oauthProvider({
    // OAuth authorization server (Better Auth). Login/consent are served by the
    // same Worker; dynamic registration is disabled.
    loginPage: "/oauth/login",
    consentPage: "/oauth/consent",
    scopes: [...MCP_OAUTH_SCOPES],
    // The MCP staging worker is the only protected resource this staging auth
    // server issues tokens for (RFC 8707 resource indicator).
    resources: [MCP_STAGING_RESOURCE],
    allowDynamicClientRegistration: false,
    allowUnauthenticatedClientRegistration: false,
    accessTokenExpiresIn: 600, // 10 minutes: short-lived for red-team
    refreshTokenExpiresIn: 3600, // 1 hour: staging-only, revocable/rotated
    codeExpiresIn: 300,
    grantTypes: ["authorization_code", "refresh_token"],
    ...(trustedClients ? { cachedTrustedClients: trustedClients } : {}),
  });
}

// The full auth instance (organization + JWT + OAuth). Used by tests, /api/v1 and
// any route that needs organizations.
function createFullAuth(
  env: AuthEnv,
  kyselyPool: KyselyPool,
  baseURL: string,
  trustedClients: Set<string> | undefined,
) {
  return betterAuth({
    database: { dialect: new PostgresDialect({ pool: kyselyPool }), type: "postgres" },
    secret: env.BETTER_AUTH_SECRET,
    baseURL,
    emailAndPassword: { enabled: true },
    plugins: [
      organization({
        ac,
        roles: organizationRoles,
        creatorRole: "owner",
      }),
      // The OAuth provider signs its tokens with Better Auth's JWT plugin (JWKS).
      jwt(),
      oauthPlugin(trustedClients),
    ],
  });
}

// The OAuth/sign-in subset: no organization plugin. The staging auth Worker runs
// on Workers Free (10 ms CPU/request); building the organization plugin on every
// request pushed simple endpoints over the limit. These routes never use it.
function createLiteAuth(
  env: AuthEnv,
  kyselyPool: KyselyPool,
  baseURL: string,
  trustedClients: Set<string> | undefined,
) {
  return betterAuth({
    database: { dialect: new PostgresDialect({ pool: kyselyPool }), type: "postgres" },
    secret: env.BETTER_AUTH_SECRET,
    baseURL,
    emailAndPassword: { enabled: true },
    plugins: [jwt(), oauthPlugin(trustedClients)],
  });
}

export type Auth = ReturnType<typeof createFullAuth> & { close: () => Promise<void> };

export function createAuth(env: AuthEnv, options: CreateAuthOptions = {}): Auth {
  const pool = new Pool({ connectionString: env.APP_DATABASE_URL });
  // Neon's Pool speaks pg's protocol at runtime (both expose query(text, params)),
  // but its class type is not assignable to the PostgresPool Kysely expects.
  // One named cast, here only; the runtime contract is exercised by the deploy's test.
  const kyselyPool = pool as unknown as KyselyPool;
  const baseURL = env.BETTER_AUTH_URL ?? "http://localhost:8787";
  const trustedClients = env.OAUTH_TRUSTED_CLIENT_ID ? new Set([env.OAUTH_TRUSTED_CLIENT_ID]) : undefined;
  const auth =
    options.includeOrganization === false
      ? createLiteAuth(env, kyselyPool, baseURL, trustedClients)
      : createFullAuth(env, kyselyPool, baseURL, trustedClients);
  // Workers: a Pool's I/O belongs to the request that created it, so a Worker entry
  // that builds auth per request closes the pool when the request is done.
  // Lite auth lacks organization endpoints; callers opting out only use handler/close.
  return Object.assign(auth, { close: () => pool.end() }) as Auth;
}

// ---------------------------------------------------------------------------
// Enterprise single sign-on (step 47)
// ---------------------------------------------------------------------------
// Follows https://better-auth.com/docs/plugins/sso. The SSO plugin is linked to
// the organization plugin: a provider is registered under one company's
// organization id, so a sign-in through it joins that company only. The company
// and role are still resolved by src/tenant/, and src/sso/ decides admission
// (a disabled provider admits nobody, an ambiguous domain is refused).
//
// The better-auth installed here (1.7.31) does not ship the SSO plugin yet (no
// better-auth/plugins/sso export), so this wiring is kept commented instead of
// importing a missing module. It is verified only when deployed on the founder's
// account, once the plugin is installed.
//
// import { sso } from "better-auth/plugins";
//
// // In createAuth's plugins array, after organization({ ac, roles, creatorRole: "owner" }):
// //
// //   sso({
// //     // The provider is the company's: sign-in provisions the user into that
// //     // organization, and the organization plugin supplies the role.
// //     organizationProvisioning: { disabled: false, defaultRole: "viewer" },
// //   }),
// //
// // Registering a provider (owner only), through the plugin's API:
// //
// //   await auth.api.registerSSOProvider({
// //     body: {
// //       providerId: "acme-oidc",
// //       issuer: "https://idp.example.com",
// //       domain: "example.com",
// //       organizationId: session.session.activeOrganizationId,
// //       oidcConfig: { clientId, clientSecret, discoveryEndpoint },
// //     },
// //     headers,
// //   });
// ---------------------------------------------------------------------------
