function stripSlash(url: string) {
  return url.replace(/\/$/, "");
}

function vercelHttps(host: string | undefined) {
  if (!host) {
    return undefined;
  }

  return `https://${stripSlash(host)}`;
}

function isLocalhost(url: string) {
  return url.startsWith("http://localhost") || url.startsWith("http://127.0.0.1");
}

/** Public origin of this app. Uses the Vercel URL when BETTER_AUTH_URL is still localhost. */
export function appUrl() {
  const explicit = process.env.BETTER_AUTH_URL
    ? stripSlash(process.env.BETTER_AUTH_URL)
    : undefined;

  if (explicit && !isLocalhost(explicit)) {
    return explicit;
  }

  const vercel =
    vercelHttps(process.env.VERCEL_PROJECT_PRODUCTION_URL) ??
    vercelHttps(process.env.VERCEL_URL);

  return vercel ?? explicit ?? "http://localhost:3000";
}

export function authTrustedOrigins() {
  const origins = new Set<string>([appUrl()]);
  const vercelPreview = vercelHttps(process.env.VERCEL_URL);
  const vercelBranch = vercelHttps(process.env.VERCEL_BRANCH_URL);

  if (vercelPreview) {
    origins.add(vercelPreview);
  }

  if (vercelBranch) {
    origins.add(vercelBranch);
  }

  if (process.env.BETTER_AUTH_URL) {
    origins.add(stripSlash(process.env.BETTER_AUTH_URL));
  }

  return [...origins];
}
