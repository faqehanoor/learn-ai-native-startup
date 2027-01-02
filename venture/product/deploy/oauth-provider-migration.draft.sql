-- DRAFT / NOT APPLIED / DO NOT RUN WITHOUT REVIEW
-- Purpose: Better Auth OAuth provider tables for @better-auth/oauth-provider@1.7.31
-- Source: schema inspected from installed package (oauth-DpxF0jkI.d.mts).
-- IMPORTANT: Validate against the real target DB with Better Auth getMigrations/CLI before applying.
-- Better Auth was configured with default/camelCase field naming in deploy/auth.ts.
-- This draft assumes PostgreSQL and camelCase column names. Adjust if your DB uses snake_case.
-- Expected changes: creates OAuth provider tables/indexes if missing. Does not drop/alter existing tables.

BEGIN;

CREATE TABLE IF NOT EXISTS "oauthClient" (
  "id" text PRIMARY KEY,
  "clientId" text NOT NULL UNIQUE,
  "clientSecret" text,
  "clientDiscoveryId" text,
  "disabled" boolean DEFAULT false,
  "skipConsent" boolean,
  "enableEndSession" boolean,
  "subjectType" text,
  "scopes" text[],
  "clientCredentialsScopes" text[] DEFAULT '{}',
  "userId" text REFERENCES "user"("id"),
  "createdAt" timestamptz,
  "updatedAt" timestamptz,
  "name" text,
  "uri" text,
  "icon" text,
  "contacts" text[],
  "tos" text,
  "policy" text,
  "softwareId" text,
  "softwareVersion" text,
  "softwareStatement" text,
  "redirectUris" text[] NOT NULL,
  "postLogoutRedirectUris" text[],
  "backchannelLogoutUri" text,
  "backchannelLogoutSessionRequired" boolean,
  "tokenEndpointAuthMethod" text,
  "applicationType" text,
  "jwks" text,
  "jwksUri" text,
  "grantTypes" text[],
  "responseTypes" text[],
  "requirePKCE" boolean,
  "dpopBoundAccessTokens" boolean DEFAULT false,
  "referenceId" text,
  "metadata" jsonb
);
CREATE INDEX IF NOT EXISTS "oauthClient_userId_idx" ON "oauthClient" ("userId");

CREATE TABLE IF NOT EXISTS "oauthResource" (
  "id" text PRIMARY KEY,
  "identifier" text NOT NULL UNIQUE,
  "name" text NOT NULL,
  "accessTokenTtl" integer,
  "refreshTokenTtl" integer,
  "signingAlgorithm" text,
  "signingKeyId" text,
  "allowedScopes" text[],
  "customClaims" jsonb,
  "dpopBoundAccessTokensRequired" boolean DEFAULT false,
  "disabled" boolean DEFAULT false,
  "createdAt" timestamptz,
  "updatedAt" timestamptz,
  "policyVersion" integer DEFAULT 0,
  "metadata" jsonb
);

CREATE TABLE IF NOT EXISTS "oauthClientResource" (
  "id" text PRIMARY KEY,
  "clientId" text NOT NULL REFERENCES "oauthClient"("id") ON DELETE CASCADE,
  "resourceId" text NOT NULL REFERENCES "oauthResource"("id") ON DELETE CASCADE,
  "metadata" jsonb,
  "createdAt" timestamptz
);
CREATE INDEX IF NOT EXISTS "oauthClientResource_clientId_idx" ON "oauthClientResource" ("clientId");
CREATE INDEX IF NOT EXISTS "oauthClientResource_resourceId_idx" ON "oauthClientResource" ("resourceId");
CREATE UNIQUE INDEX IF NOT EXISTS "oauthClientResource_clientId_resourceId_uidx" ON "oauthClientResource" ("clientId", "resourceId");

CREATE TABLE IF NOT EXISTS "oauthRefreshToken" (
  "id" text PRIMARY KEY,
  "token" text NOT NULL UNIQUE,
  "clientId" text NOT NULL REFERENCES "oauthClient"("id"),
  "sessionId" text REFERENCES "session"("id") ON DELETE SET NULL,
  "userId" text NOT NULL REFERENCES "user"("id"),
  "referenceId" text,
  "authorizationCodeId" text,
  "resources" text[],
  "requestedUserInfoClaims" text[],
  "expiresAt" timestamptz,
  "createdAt" timestamptz,
  "revoked" timestamptz,
  "rotatedAt" timestamptz,
  "rotationReplayResponse" text,
  "rotationReplayExpiresAt" timestamptz,
  "authTime" timestamptz,
  "confirmation" jsonb,
  "scopes" text[] NOT NULL
);
CREATE INDEX IF NOT EXISTS "oauthRefreshToken_clientId_idx" ON "oauthRefreshToken" ("clientId");
CREATE INDEX IF NOT EXISTS "oauthRefreshToken_sessionId_idx" ON "oauthRefreshToken" ("sessionId");
CREATE INDEX IF NOT EXISTS "oauthRefreshToken_userId_idx" ON "oauthRefreshToken" ("userId");
CREATE INDEX IF NOT EXISTS "oauthRefreshToken_authorizationCodeId_idx" ON "oauthRefreshToken" ("authorizationCodeId");

CREATE TABLE IF NOT EXISTS "oauthAccessToken" (
  "id" text PRIMARY KEY,
  "token" text UNIQUE,
  "clientId" text NOT NULL REFERENCES "oauthClient"("id"),
  "sessionId" text REFERENCES "session"("id") ON DELETE SET NULL,
  "userId" text REFERENCES "user"("id"),
  "referenceId" text,
  "authorizationCodeId" text,
  "resources" text[],
  "requestedUserInfoClaims" text[],
  "refreshId" text REFERENCES "oauthRefreshToken"("id"),
  "expiresAt" timestamptz,
  "createdAt" timestamptz,
  "revoked" timestamptz,
  "confirmation" jsonb,
  "scopes" text[] NOT NULL
);
CREATE INDEX IF NOT EXISTS "oauthAccessToken_clientId_idx" ON "oauthAccessToken" ("clientId");
CREATE INDEX IF NOT EXISTS "oauthAccessToken_sessionId_idx" ON "oauthAccessToken" ("sessionId");
CREATE INDEX IF NOT EXISTS "oauthAccessToken_userId_idx" ON "oauthAccessToken" ("userId");
CREATE INDEX IF NOT EXISTS "oauthAccessToken_authorizationCodeId_idx" ON "oauthAccessToken" ("authorizationCodeId");
CREATE INDEX IF NOT EXISTS "oauthAccessToken_refreshId_idx" ON "oauthAccessToken" ("refreshId");

CREATE TABLE IF NOT EXISTS "oauthConsent" (
  "id" text PRIMARY KEY,
  "clientId" text NOT NULL REFERENCES "oauthClient"("id"),
  "userId" text REFERENCES "user"("id"),
  "referenceId" text,
  "resources" text[],
  "requestedUserInfoClaims" text[],
  "scopes" text[] NOT NULL,
  "createdAt" timestamptz,
  "updatedAt" timestamptz
);
CREATE INDEX IF NOT EXISTS "oauthConsent_clientId_idx" ON "oauthConsent" ("clientId");
CREATE INDEX IF NOT EXISTS "oauthConsent_userId_idx" ON "oauthConsent" ("userId");

CREATE TABLE IF NOT EXISTS "oauthClientAssertion" (
  "id" text PRIMARY KEY,
  "expiresAt" timestamptz NOT NULL
);

COMMIT;
