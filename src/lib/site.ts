import { CONTACT_EMAIL } from "@/lib/inquiry";
import { allServices } from "@/lib/services";

export const SITE_NAME = "MOD 12";
/** One-line description of the group, as stated on the About page. */
export const SITE_DESCRIPTION = "A web design and development group with members across the country.";
export const INK_THEME_COLOR = "oklch(0.18 0 0)";
// Set to the project's published URL after first publication; change it when a custom domain is connected.
// No public URL exists yet. Never substitute the editor preview address.
export const SITE_URL: string = "";
export const DEFAULT_OG_IMAGE = "/og-image.jpg";
// Replace with the real booking link before using this CTA publicly.
export const INTRO_CALL_URL = "https://calendly.com/your-link";
// Replace with MOD 12's real LinkedIn company page before publication.
export const LINKEDIN_URL = "https://www.linkedin.com/company/your-page";

export function siteUrl(path: string) {
  return SITE_URL ? new URL(path, `${SITE_URL.replace(/\/$/, "")}/`).href : path;
}

export function pageHead(path: string, title: string, description: string) {
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      // Relative until SITE_URL is set; crawlers resolve it against the host they requested.
      { property: "og:url", content: siteUrl(path) },
      { name: "twitter:card", content: "summary_large_image" },
      // Image tags require an absolute public URL. Activate them once SITE_URL is known.
      ...(SITE_URL ? [
        { property: "og:image", content: siteUrl(DEFAULT_OG_IMAGE) },
        { name: "twitter:image", content: siteUrl(DEFAULT_OG_IMAGE) },
      ] : []),
    ],
    links: [{ rel: "canonical", href: siteUrl(path) }],
  };
}

export const professionalService = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: SITE_NAME,
  ...(SITE_URL ? { url: SITE_URL, logo: siteUrl("/apple-touch-icon.png") } : {}),
   email: CONTACT_EMAIL,
  areaServed: "Worldwide",
};

export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_NAME,
  ...(SITE_URL ? { url: siteUrl("/") } : {}),
};

export function breadcrumbSchema(path: string, name: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", ...(SITE_URL ? { item: siteUrl("/") } : {}) },
      { "@type": "ListItem", position: 2, name, ...(SITE_URL ? { item: siteUrl(path) } : {}) },
    ],
  };
}

export const serviceSchemas = allServices.map((service) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name: service.title,
  description: service.text,
  provider: professionalService,
  areaServed: "Worldwide",
  ...(SITE_URL ? { url: siteUrl("/services") } : {}),
}));

export function jsonLd(data: unknown) {
  return { type: "application/ld+json", children: JSON.stringify(data) };
}