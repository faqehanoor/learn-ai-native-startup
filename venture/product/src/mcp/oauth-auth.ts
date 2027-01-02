import { oauthProviderResourceClient } from "@better-auth/oauth-provider/resource-client";
import type { JWTPayload } from "jose";
import type { Caller } from "../core/context.js";
import { Refused } from "../core/errors.js";
import type { MembershipStore } from "../tenant/memberships.js";

export type McpOAuthConfig = {
  /** Issuer/base URL of the Better Auth OAuth authorization server (staging). */
  issuer: string;
  /** Expected MCP resource audience (this MCP worker URL). */
  audience: string;
  /** JWKS URL for local JWT verification (used when remote introspection is not configured). */
  jwksUrl?: string;
  /** Remote introspection (preferred when revocation must be checked by auth server). */
  remoteVerify?: {
    introspectUrl: string;
    clientId: string;
    clientSecret: string;
  };
  /** Only this fictional staging company may be accessed. */
  allowedCompanyId: string;
  /** Required OAuth scopes. */
  requiredScopes?: readonly string[];
};

export type McpOAuthDeps = {
  config: McpOAuthConfig;
  memberships: MembershipStore;
  /**
   * Token verifier seam for tests; defaults to oauth-provider resource client.
   * Must throw on invalid/expired/revoked/wrong-audience/scope tokens.
   */
  verifyBearerToken?: (token: string) => Promise<JWTPayload>;
  /** Optional safe hook for staging diagnostics (never receives the token). */
  onVerifyError?: (error: unknown) => void;
};

function bearerToken(authorization: string | null): string | null {
  if (!authorization?.startsWith("Bearer ")) return null;
  const token = authorization.slice("Bearer ".length).trim();
  return token || null;
}

function hasRequiredScopes(payload: JWTPayload, required: readonly string[]): boolean {
  if (required.length === 0) return true;
  const raw = (payload as Record<string, unknown>).scope;
  const scopes = typeof raw === "string" ? raw.split(/\s+/).filter(Boolean) : Array.isArray(raw) ? raw.filter((s): s is string => typeof s === "string") : [];
  return required.every((scope) => scopes.includes(scope));
}

function subjectCompany(payload: JWTPayload): string | null {
  const p = payload as Record<string, unknown>;
  // Prefer explicit company/org claim if present; fall back to active org claim.
  const value = p.companyId ?? p.company_id ?? p.orgId ?? p.org_id ?? p.organizationId ?? p.activeOrganizationId;
  return typeof value === "string" && value ? value : null;
}

export function createMcpOAuthAuthenticator(deps: McpOAuthDeps) {
  const resourceClient = oauthProviderResourceClient().getActions();
  const verify = deps.verifyBearerToken ?? (async (token: string) => {
    const requiredScopes = deps.config.requiredScopes ?? [];
    const verifyOptions = { issuer: deps.config.issuer, audience: deps.config.audience };
    if (deps.config.remoteVerify) {
      return resourceClient.verifyBearerToken(token, {
        verifyOptions,
        requiredScopes,
        remoteVerify: { ...deps.config.remoteVerify, force: true },
      });
    }
    if (!deps.config.jwksUrl) {
      throw new Error("MCP OAuth verification is not configured.");
    }
    return resourceClient.verifyBearerToken(token, {
      jwksUrl: deps.config.jwksUrl,
      verifyOptions,
      requiredScopes,
    });
  });

  return async function authenticateMcpBearerToken(authorization: string | null): Promise<Caller> {
    const token = bearerToken(authorization);
    if (!token) throw new Refused("unauthorized", "A valid Bearer access token is required.");

    let payload: JWTPayload;
    try {
      payload = await verify(token);
    } catch (error) {
      // Fail closed. Do not leak token contents or verification internals.
      deps.onVerifyError?.(error);
      throw new Refused("unauthorized", "The access token is missing, invalid, expired, revoked, or not allowed.");
    }

    const requiredScopes = deps.config.requiredScopes ?? [];
    if (!hasRequiredScopes(payload, requiredScopes)) {
      throw new Refused("forbidden", "The access token is missing a required scope.");
    }

    const userId = typeof payload.sub === "string" ? payload.sub : null;
    if (!userId) throw new Refused("unauthorized", "The access token subject is invalid.");

    // Never trust a company id from MCP tool input; prefer token claim, but always
    // enforce allowlist and fresh DB membership/role.
    const claimedCompany = subjectCompany(payload);
    const companyId = claimedCompany ?? deps.config.allowedCompanyId;
    if (companyId !== deps.config.allowedCompanyId) {
      throw new Refused("forbidden", "This token is not allowed for this company.");
    }

    const role = await deps.memberships.roleOf(userId, companyId);
    if (!role) throw new Refused("forbidden", "You are not a member of this company.");
    if (role !== "viewer") {
      // Red-team staging MCP is read-only and least-privilege.
      throw new Refused("forbidden", "This token role is not allowed for the staging MCP endpoint.");
    }

    return { userId, companyId, role };
  };
}
