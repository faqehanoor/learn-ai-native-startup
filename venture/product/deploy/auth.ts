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
import { organization } from "better-auth/plugins";
import { createAccessControl } from "better-auth/plugins/access";
import { defaultStatements, memberAc, ownerAc } from "better-auth/plugins/organization/access";
import { PostgresDialect } from "kysely";

export type AuthEnv = {
  APP_DATABASE_URL: string;
  BETTER_AUTH_SECRET: string;
  BETTER_AUTH_URL?: string;
};

// Owner manages the company; reviewer and viewer may only read it. What each may do
// in the PRODUCT is decided by src/core/roles.ts, checked in code on every tool.
const ac = createAccessControl(defaultStatements);
export const organizationRoles = {
  owner: ownerAc,
  reviewer: ac.newRole({ ac: ["read"] }),
  viewer: ac.newRole({ ac: ["read"] }),
};

export function createAuth(env: AuthEnv) {
  const pool = new Pool({ connectionString: env.APP_DATABASE_URL });
  // Neon's Pool speaks pg's protocol at runtime (both expose query(text, params)),
  // but its class type is not assignable to the PostgresPool Kysely expects.
  // One named cast, here only; the runtime contract is exercised by the deploy's test.
  type PostgresDialectConfig = NonNullable<ConstructorParameters<typeof PostgresDialect>[0]>;
  const kyselyPool = pool as unknown as PostgresDialectConfig["pool"];
  return betterAuth({
    database: { dialect: new PostgresDialect({ pool: kyselyPool }), type: "postgres" },
    secret: env.BETTER_AUTH_SECRET,
    baseURL: env.BETTER_AUTH_URL ?? "http://localhost:8787",
    emailAndPassword: { enabled: true },
    plugins: [
      organization({
        ac,
        roles: organizationRoles,
        creatorRole: "owner",
      }),
    ],
  });
}

export type Auth = ReturnType<typeof createAuth>;
