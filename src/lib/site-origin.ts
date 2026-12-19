/**
 * Decides, from the address a request arrived on, whether search engines may index the response
 * and which origin absolute URLs (canonical, og:url, share images, sitemap) are built from.
 * Browser-safe and free of request APIs so it can be tested directly.
 */
export type SiteContext = {
  /** Absolute origin without a trailing slash, or "" when no public address is known yet. */
  origin: string;
  /** False on editor previews and local runs, which must never be indexed. */
  indexable: boolean;
};

const PREVIEW_SUFFIXES = [".lovable.app", ".gpt-eng.com", ".gptengineer.run"] as const;
const LIVE_PREVIEW_SUFFIXES = [".lovableproject.com", ".lovableproject-dev.com"] as const;
const STATIC_PREVIEW_LABEL = /^(?:id-preview|preview)(?:-[a-z0-9]+)?--.+$/;
const BRANDED_LIVE_LABEL = /^live--[0-9a-f-]{36}(?:-thr[_-][a-z0-9]+)?$/;
const DEV_PROJECT_LABEL = /^project--[0-9a-f-]{36}-dev$/;

function isLocalHost(hostname: string) {
  return hostname === "localhost" || hostname === "127.0.0.1" || hostname === "[::1]" || hostname.endsWith(".localhost");
}

/** True for Lovable editor preview addresses (main, numbered draft, commit and live previews). */
export function isPreviewHost(hostname: string): boolean {
  const host = hostname.toLowerCase();
  if (LIVE_PREVIEW_SUFFIXES.some((suffix) => host.endsWith(suffix))) return true;
  const suffix = PREVIEW_SUFFIXES.find((candidate) => host.endsWith(candidate));
  if (!suffix) return false;
  const labels = host.slice(0, -suffix.length).split(".");
  const first = labels[0] ?? "";
  if (STATIC_PREVIEW_LABEL.test(first)) return labels.length <= 2;
  if (BRANDED_LIVE_LABEL.test(first)) return labels.length === 2;
  return DEV_PROJECT_LABEL.test(first) && labels.length === 1;
}

/**
 * `configuredOrigin` is SITE_URL from src/lib/site.ts. When it is empty, the first non-preview
 * address the site is served on is treated as the production origin.
 */
export function resolveSiteContext(requestUrl: URL, forwardedHost: string | null, configuredOrigin: string): SiteContext {
  const configured = configuredOrigin.replace(/\/+$/, "");
  const local = isLocalHost(requestUrl.hostname.toLowerCase());
  // x-forwarded-host is trusted only behind the sandbox's localhost rewrite; elsewhere it is client-supplied.
  const host = (local && forwardedHost ? forwardedHost : requestUrl.host).toLowerCase();
  const hostname = host.replace(/:\d+$/, "");
  if (isLocalHost(hostname) || isPreviewHost(hostname)) return { origin: configured, indexable: false };
  return { origin: configured || `https://${host}`, indexable: true };
}

const ROBOTS_AGENTS = ["Googlebot", "Bingbot", "Twitterbot", "facebookexternalhit", "*"] as const;

/** robots.txt body. The Sitemap line needs an absolute address, so it appears only when one is known. */
export function robotsTxt(sitemapUrl?: string): string {
  const blocks = ROBOTS_AGENTS.map((agent) => `User-agent: ${agent}\nAllow: /\n`).join("\n");
  return sitemapUrl ? `${blocks}\nSitemap: ${sitemapUrl}\n` : blocks;
}
