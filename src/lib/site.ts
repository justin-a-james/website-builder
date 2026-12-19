import { CONTACT_EMAIL } from "@/lib/inquiry";
import { allServices } from "@/lib/services";
import type { SiteContext } from "@/lib/site-origin";

export const SITE_NAME = "MOD 12";
/** One-line description of the group, as stated on the About page. */
export const SITE_DESCRIPTION = "A web design and development group with members across the country.";
export const INK_THEME_COLOR = "oklch(0.18 0 0)";
// The production origin, e.g. "https://mod12.co" (no trailing slash). Set it once the public address is
// confirmed. While it is empty, the first non-preview address the site is served on is used instead,
// and previews keep relative canonical/og:url with no share-image tags. Never put a preview address here.
export const SITE_URL: string = "";
export const DEFAULT_OG_IMAGE = "/og-image.jpg";
export const OG_IMAGE_SIZE = { width: 1200, height: 630 } as const;

/** Used when the root loader has no answer (an error page): never indexable, origin as configured. */
export const UNKNOWN_SITE: SiteContext = { origin: SITE_URL.replace(/\/+$/, ""), indexable: false };

function isSiteContext(value: unknown): value is SiteContext {
  return typeof value === "object" && value !== null && typeof (value as SiteContext).origin === "string" && typeof (value as SiteContext).indexable === "boolean";
}

/** Reads the root route's loader data from a head() callback's `matches`. */
export function siteContextFrom(matches: ReadonlyArray<{ loaderData?: unknown }>): SiteContext {
  const data = matches[0]?.loaderData;
  return isSiteContext(data) ? data : UNKNOWN_SITE;
}

/** Absolute URL on `origin`, or the path itself while no origin is known. */
export function siteUrl(path: string, origin: string = UNKNOWN_SITE.origin) {
  return origin ? new URL(path, `${origin}/`).href : path;
}

type PageHeadOptions = { type?: "website" | "article"; image?: { url: string; alt: string }; publishedTime?: string };

export function pageHead(path: string, title: string, description: string, site: SiteContext = UNKNOWN_SITE, options: PageHeadOptions = {}) {
  const { origin } = site;
  const image = options.image ?? { url: DEFAULT_OG_IMAGE, alt: `${SITE_NAME} — web design and development` };
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: options.type ?? "website" },
      // Relative only while no origin is known (previews before SITE_URL is set).
      { property: "og:url", content: siteUrl(path, origin) },
      { name: "twitter:card", content: "summary_large_image" },
      ...(options.publishedTime ? [{ property: "article:published_time", content: options.publishedTime }] : []),
      // Share-image tags must be absolute, so they appear only once an origin is known.
      ...(origin ? [
        { property: "og:image", content: siteUrl(image.url, origin) },
        { property: "og:image:width", content: String(OG_IMAGE_SIZE.width) },
        { property: "og:image:height", content: String(OG_IMAGE_SIZE.height) },
        { property: "og:image:alt", content: image.alt },
        { name: "twitter:image", content: siteUrl(image.url, origin) },
      ] : []),
    ],
    links: [{ rel: "canonical", href: siteUrl(path, origin) }],
  };
}

export function professionalService(origin: string = UNKNOWN_SITE.origin) {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: SITE_NAME,
    ...(origin ? { url: siteUrl("/", origin), logo: siteUrl("/apple-touch-icon.png", origin) } : {}),
    email: CONTACT_EMAIL,
    areaServed: "Worldwide",
  };
}

export function websiteSchema(origin: string = UNKNOWN_SITE.origin) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    ...(origin ? { url: siteUrl("/", origin) } : {}),
  };
}

export function breadcrumbSchema(path: string, name: string, origin: string = UNKNOWN_SITE.origin) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", ...(origin ? { item: siteUrl("/", origin) } : {}) },
      { "@type": "ListItem", position: 2, name, ...(origin ? { item: siteUrl(path, origin) } : {}) },
    ],
  };
}

export function serviceSchemas(origin: string = UNKNOWN_SITE.origin) {
  return allServices.map((service) => ({
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.text,
    provider: professionalService(origin),
    areaServed: "Worldwide",
    ...(origin ? { url: siteUrl(`/services#service-${service.number}`, origin) } : {}),
  }));
}

export function jsonLd(data: unknown) {
  return { type: "application/ld+json", children: JSON.stringify(data) };
}