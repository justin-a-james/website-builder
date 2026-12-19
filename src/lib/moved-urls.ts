/** Addresses of renamed articles, each pointing at its current slug so old links keep working. */
export const movedInsightSlugs: Record<string, string> = { "what-a-15k-website-includes": "what-a-custom-website-includes" };

/** Addresses of replaced case studies, each pointing at its current slug. */
export const movedWorkSlugs: Record<string, string> = { "mod12-website": "law-firm" };

const movedSections: Array<[RegExp, Record<string, string>]> = [
  [/^\/insights\/([^/]+)$/, movedInsightSlugs],
  [/^\/work\/([^/]+)$/, movedWorkSlugs],
];

/**
 * The one address a requested path should be served from, or null when it is already that address.
 * Folds repeated and trailing slashes and renamed pages into a single hop and keeps the query string.
 */
export function canonicalRedirect(pathname: string, search = ""): string | null {
  // Collapsing repeated slashes first also keeps "//host" from being read as another site.
  let path = pathname.replace(/\/{2,}/g, "/");
  if (path.length > 1) path = path.replace(/\/$/, "");
  if (!path.startsWith("/")) path = `/${path}`;
  for (const [pattern, moved] of movedSections) {
    const slug = pattern.exec(path)?.[1];
    const target = slug ? moved[slug] : undefined;
    if (slug && target) path = path.slice(0, -slug.length) + target;
  }
  return path === pathname ? null : path + search;
}
