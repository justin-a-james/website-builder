import { describe, expect, it } from "vitest";
import { findInsight } from "@/lib/insights";
import { canonicalRedirect, movedInsightSlugs, movedWorkSlugs } from "@/lib/moved-urls";
import { findCaseStudy } from "@/lib/work";

describe("One address per page", () => {
  it("leaves canonical addresses and files alone", () => {
    for (const path of ["/", "/about", "/services", "/insights/what-sets-the-timeline", "/work/law-firm", "/favicon.svg", "/assets/index-abc.js", "/robots.txt"]) {
      expect(canonicalRedirect(path, "?a=1")).toBeNull();
    }
  });
  it("removes a trailing slash in one hop and keeps the query string", () => {
    expect(canonicalRedirect("/about/")).toBe("/about");
    expect(canonicalRedirect("/services/", "?utm_source=x&b=2")).toBe("/services?utm_source=x&b=2");
    expect(canonicalRedirect("/work/law-firm/", "?ref=a")).toBe("/work/law-firm?ref=a");
  });
  it("sends renamed pages, with or without a trailing slash, straight to the current page", () => {
    expect(canonicalRedirect("/insights/what-a-15k-website-includes")).toBe("/insights/what-a-custom-website-includes");
    expect(canonicalRedirect("/insights/what-a-15k-website-includes/", "?x=1")).toBe("/insights/what-a-custom-website-includes?x=1");
    expect(canonicalRedirect("/work/mod12-website/")).toBe("/work/law-firm");
  });
  it("never redirects to another site or in a loop", () => {
    expect(canonicalRedirect("//evil.example/")).toBe("/evil.example");
    expect(canonicalRedirect("///")).toBe("/");
    expect(canonicalRedirect("//about/", "?a=1")).toBe("/about?a=1");
    expect(canonicalRedirect("//work//mod12-website/")).toBe("/work/law-firm");
    for (const path of ["/about/", "//about//", "/insights/what-a-15k-website-includes/", "/work/mod12-website/"]) {
      const target = canonicalRedirect(path) ?? "";
      expect(target.startsWith("/") && !target.startsWith("//")).toBe(true);
      expect(canonicalRedirect(target)).toBeNull();
    }
    for (const target of Object.values(movedInsightSlugs)) {
      expect(movedInsightSlugs[target]).toBeUndefined();
      expect(findInsight(target)).toBeDefined();
    }
    for (const target of Object.values(movedWorkSlugs)) {
      expect(movedWorkSlugs[target]).toBeUndefined();
      expect(findCaseStudy(target)).toBeDefined();
    }
  });
});
