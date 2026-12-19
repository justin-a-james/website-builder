import { describe, expect, it } from "vitest";
import { insights, insightSchema } from "@/lib/insights";
import { insightShareImage, workShareImage } from "@/lib/share-images";
import { breadcrumbSchema, pageHead, professionalService, serviceSchemas, SITE_URL, websiteSchema } from "@/lib/site";
import { isPreviewHost, resolveSiteContext, robotsTxt } from "@/lib/site-origin";
import { sitemapXML } from "@/lib/sitemap";
import { caseStudies } from "@/lib/work";

const PROJECT = "73e0b178-7cc0-42c9-982e-49f9d2ac1e90";
const production = { origin: "https://mod12.example", indexable: true };

describe("Public-address structured data", () => {
  it("does not invent a public address while none is known", () => {
    expect(professionalService("")).not.toHaveProperty("url");
    expect(professionalService("")).not.toHaveProperty("logo");
    expect(websiteSchema("")).not.toHaveProperty("url");
    expect(serviceSchemas("").every((service) => !("url" in service))).toBe(true);
    expect(breadcrumbSchema("/contact", "Contact", "").itemListElement.every((item) => !("item" in item))).toBe(true);
  });
  it("keeps canonical and og:url relative, and holds back share images, while no origin is known", () => {
    expect(SITE_URL).toBe("");
    const head = pageHead("/contact", "Contact MOD 12", "Contact the studio.");
    expect(head.links).toEqual([{ rel: "canonical", href: "/contact" }]);
    expect(head.meta).toContainEqual({ property: "og:url", content: "/contact" });
    expect(head.meta).toContainEqual({ name: "description", content: "Contact the studio." });
    expect(head.meta.some((tag) => "property" in tag && tag.property === "og:image")).toBe(false);
  });
  it("gives each page one absolute self-referencing canonical, og:url and share image on the public address", () => {
    const head = pageHead("/contact", "Contact MOD 12", "Contact the studio.", production);
    expect(head.links).toEqual([{ rel: "canonical", href: "https://mod12.example/contact" }]);
    expect(head.meta).toContainEqual({ property: "og:url", content: "https://mod12.example/contact" });
    expect(head.meta).toContainEqual({ property: "og:image", content: "https://mod12.example/og-image.jpg" });
    expect(head.meta).toContainEqual({ name: "twitter:image", content: "https://mod12.example/og-image.jpg" });
  });
  it("gives every article and case study its own share image", () => {
    const images = [...insights.map((insight) => insightShareImage(insight.slug)), ...caseStudies.map((project) => workShareImage(project.slug))];
    expect(images.every((image) => typeof image === "string" && image.endsWith(".jpg"))).toBe(true);
    expect(new Set(images).size).toBe(images.length);
    const first = insights[0]!;
    expect(insightSchema(first, production.origin)).toMatchObject({ url: `https://mod12.example/insights/${first.slug}`, image: `https://mod12.example${insightShareImage(first.slug)}` });
  });
});

describe("Preview indexing", () => {
  it("recognises editor previews and leaves public addresses alone", () => {
    for (const host of [`id-preview--${PROJECT}.lovable.app`, `id-preview-6--${PROJECT}.lovable.app`, `id-preview-ab12cd3--${PROJECT}.lovable.app`, "preview--mod12.lovable.app", `project--${PROJECT}-dev.lovable.app`, `${PROJECT}.lovableproject.com`, `live--${PROJECT}.acme.lovable.app`]) {
      expect(isPreviewHost(host), host).toBe(true);
    }
    for (const host of ["mod12.lovable.app", "mod12.co", "www.mod12.co", `project--${PROJECT}.lovable.app`, "preview-mod12.co"]) {
      expect(isPreviewHost(host), host).toBe(false);
    }
  });
  it("never indexes previews or local runs, and uses the serving address as origin in production", () => {
    expect(resolveSiteContext(new URL(`https://id-preview--${PROJECT}.lovable.app/about`), null, "")).toEqual({ origin: "", indexable: false });
    expect(resolveSiteContext(new URL("http://localhost:8080/"), `id-preview--${PROJECT}.lovable.app`, "")).toEqual({ origin: "", indexable: false });
    expect(resolveSiteContext(new URL("http://localhost:8080/"), null, "")).toEqual({ origin: "", indexable: false });
    expect(resolveSiteContext(new URL("https://mod12.lovable.app/about"), null, "")).toEqual({ origin: "https://mod12.lovable.app", indexable: true });
  });
  it("prefers the configured production origin, and ignores a spoofed forwarded host", () => {
    expect(resolveSiteContext(new URL("https://mod12.lovable.app/"), null, "https://mod12.co/")).toEqual({ origin: "https://mod12.co", indexable: true });
    expect(resolveSiteContext(new URL(`https://id-preview--${PROJECT}.lovable.app/`), null, "https://mod12.co")).toEqual({ origin: "https://mod12.co", indexable: false });
    expect(resolveSiteContext(new URL("https://mod12.co/"), `id-preview--${PROJECT}.lovable.app`, "")).toEqual({ origin: "https://mod12.co", indexable: true });
  });
});

describe("Crawler files", () => {
  it("allows crawling and lists the sitemap only when its absolute address is known", () => {
    expect(robotsTxt()).toContain("User-agent: *\nAllow: /");
    expect(robotsTxt()).not.toContain("Sitemap:");
    expect(robotsTxt()).not.toContain("Disallow");
    expect(robotsTxt("https://mod12.example/sitemap.xml")).toContain("\nSitemap: https://mod12.example/sitemap.xml\n");
  });
  it("writes one absolute sitemap entry per page, without dates it cannot back up", () => {
    const xml = sitemapXML("https://mod12.example", [{ path: "/" }, { path: "/about" }, { path: "/about" }]);
    expect(xml.match(/<loc>/g)).toHaveLength(2);
    expect(xml).toContain("<loc>https://mod12.example/about</loc>");
    expect(xml).not.toContain("lastmod");
  });
});
