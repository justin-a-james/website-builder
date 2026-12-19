import { describe, expect, it } from "vitest";
import { audiences } from "@/lib/audiences";
import { countWords, findInsight, insights, insightSchema, insightSchemas, movedInsightSlugs, WORDS_PER_MINUTE } from "@/lib/insights";
import { inquirySteps, processSteps, projectFaqs } from "@/lib/project-offer";
import { allServices } from "@/lib/services";
import { caseStudies, CONCEPT_NOTE, findCaseStudy, selectedProjects, workStory, movedWorkSlugs } from "@/lib/work";
import { companyNav, navLinks, siteNav } from "@/components/site/nav";

const allText = (value: unknown) => JSON.stringify(value);

describe("Insights", () => {
  it("has exactly the three approved pieces, each with a measured read time", () => {
    expect(insights.map((insight) => insight.title)).toEqual(["What a custom website includes", "One to three months: what sets the timeline", "You own everything at launch"]);
    expect(insights.every((insight) => /^\d+ min read$/.test(insight.readTime))).toBe(true);
    expect(insightSchemas.map((schema) => schema.headline)).toEqual(insights.map((insight) => insight.title));
  });
  it("gives every article 500-800 words and a read time calculated from that count", () => {
    for (const insight of insights) {
      expect(insight.wordCount).toBe(countWords(insight.sections));
      expect(insight.wordCount).toBeGreaterThanOrEqual(500);
      expect(insight.wordCount).toBeLessThanOrEqual(800);
      expect(insight.readTime).toBe(`${Math.ceil(insight.wordCount / WORDS_PER_MINUTE)} min read`);
      expect(insight.readTime).not.toBe("1 min read");
    }
  });
  it("shows a publish date only when a real one is set, with unique section anchors and a slug lookup", () => {
    for (const insight of insights) {
      expect(insight.publishedAt).toBeUndefined();
      expect(insight.publishedLabel).toBeUndefined();
      expect(insightSchema(insight, "https://example.com")).not.toHaveProperty("datePublished");
      expect(new Set(insight.sections.map((section) => section.id)).size).toBe(insight.sections.length);
      expect(findInsight(insight.slug)).toBe(insight);
    }
    expect(findInsight("missing")).toBeUndefined();
  });
  it("states no figures beyond the approved offer and no client claims", () => {
    const text = allText(insights.map((insight) => insight.sections));
    expect(text).not.toMatch(/\d/);
    expect(text).not.toMatch(/%|testimonial|our clients|draft genius|sarasota/i);
  });
  it("states no price, minimum or budget anywhere in the site's content", () => {
    const text = allText([insights, caseStudies, audiences, projectFaqs, inquirySteps, processSteps, allServices, siteNav]);
    expect(text).not.toMatch(/\$|\d+k\b|pric|budget|minimum|\bcosts?\b|\bfees?\b/i);
  });
  it("serves the renamed article at a price-free address and redirects the old one", () => {
    expect(insights[0]?.slug).toBe("what-a-custom-website-includes");
    expect(movedInsightSlugs).toEqual({ "what-a-15k-website-includes": "what-a-custom-website-includes" });
    expect(findInsight(movedInsightSlugs["what-a-15k-website-includes"] ?? "")).toBe(insights[0]);
  });
});

describe("Work", () => {
  it("shows three case studies: the law firm, tax firm and fitness concepts", () => {
    expect(caseStudies.map((project) => [project.slug, project.kind])).toEqual([["law-firm", "concept"], ["bilingual-tax-firm", "concept"], ["premium-fitness-brand", "concept"]]);
    expect(selectedProjects([...caseStudies, workStory])).toHaveLength(3);
  });
  it("labels all three projects as concept designs", () => {
    expect(workStory.label).toBe("Concept design");
    expect(caseStudies.filter((project) => project.kind === "concept").map((project) => project.label)).toEqual(["Concept design", "Concept design", "Concept design"]);
    expect(CONCEPT_NOTE).toMatch(/not client work/);
  });
  it("keeps the previous in-house address pointing to the law firm story", () => {
    expect(movedWorkSlugs["mod12-website"]).toBe("law-firm");
    expect(findCaseStudy(movedWorkSlugs["mod12-website"] ?? "")?.title).toBe("Alder & Vale");
    expect(findCaseStudy("mod12-website")).toBeUndefined();
  });
  it("gives each story a brief, design decisions and a customer journey behind a working link", () => {
    for (const project of caseStudies) {
      expect(project.brief.length).toBeGreaterThan(0);
      expect(project.decisions.length).toBeGreaterThanOrEqual(3);
      expect(project.journey.length).toBeGreaterThanOrEqual(3);
      expect(findCaseStudy(project.slug)).toBe(project);
    }
    expect(findCaseStudy("missing")).toBeUndefined();
  });
  it("claims no results, endorsements, clients or figures, and leaves no placeholders", () => {
    const text = allText(caseStudies).replace(/mod ?12/gi, "");
    expect(text).not.toMatch(/\d|%|testimonial|our clients|award|increased|placeholder|draft genius|sarasota/i);
  });
});

describe("Audiences and navigation", () => {
  it("lists the three approved audiences", () => {
    expect(audiences.map((audience) => audience.name)).toEqual(["Small businesses", "Startups", "Established brands"]);
  });
  it("links Insights and Work from the header, mobile menu and footer", () => {
    expect(navLinks.map((item) => item.to)).toEqual(expect.arrayContaining(["/insights", "/work"]));
    expect(companyNav.map((item) => item.name)).toEqual(["Home", "Process", "Insights", "Work", "About"]);
  });
  it("groups the primary navigation into four sentence-case categories", () => {
    expect(siteNav.map((item) => item.name)).toEqual(["Who we are", "What we do", "Our work", "Our thinking"]);
    expect(navLinks.map((link) => `${link.name} ${link.to}${link.hash ? `#${link.hash}` : ""}`)).toEqual([
      "About /about", "Contact /contact", "Services /services", "Process /process", "FAQs /services#faqs", "Our work /work", "Our thinking /insights",
    ]);
  });
});
