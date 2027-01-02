// Minimal staging operator pages for the Better Auth OAuth provider (/oauth/login
// and /oauth/consent). Every value that comes from the query string is escaped
// before it is placed in HTML, and callbackURL is limited to a local path.

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Only a same-origin absolute path is accepted as the post-login callback. */
export function safeCallbackUrl(raw: string | null | undefined): string {
  const fallback = "/api/auth/oauth2/authorize";
  if (!raw) return fallback;
  if (!raw.startsWith("/") || raw.startsWith("//") || raw.startsWith("/\\")) return fallback;
  return raw;
}

export function renderOAuthLoginPage(callbackURL: string | null | undefined): string {
  const callback = escapeHtml(safeCallbackUrl(callbackURL));
  return `<!doctype html><html><body><h1>Ledger Desk staging sign-in</h1>
<form method="post" action="/api/auth/sign-in/email">
  <input name="email" type="email" placeholder="email" required />
  <input name="password" type="password" placeholder="password" required />
  <input type="hidden" name="callbackURL" value="${callback}" />
  <button type="submit">Sign in</button>
</form></body></html>`;
}

export function renderOAuthConsentPage(params: {
  consentCode?: string | null;
  clientId?: string | null;
  scope?: string | null;
  /** Full signed query string from the authorize redirect (oauth_query). */
  oauthQuery?: string | null;
}): string {
  const oauthQuery = escapeHtml(params.oauthQuery ?? "");
  const clientId = escapeHtml(params.clientId ?? "");
  const scope = escapeHtml(params.scope ?? "");
  return `<!doctype html><html><body><h1>Ledger Desk staging OAuth consent</h1>
<p>Client: ${clientId}</p><p>Scope: ${scope}</p>
<form method="post" action="/api/auth/oauth2/consent">
  <input type="hidden" name="accept" value="true" />
  <input type="hidden" name="oauth_query" value="${oauthQuery}" />
  <button type="submit">Allow</button>
</form>
<form method="post" action="/api/auth/oauth2/consent">
  <input type="hidden" name="accept" value="false" />
  <input type="hidden" name="oauth_query" value="${oauthQuery}" />
  <button type="submit">Deny</button>
</form></body></html>`;
}
