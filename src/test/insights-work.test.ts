import { describe, expect, it } from "vitest";
import { audiences } from "@/lib/audiences";
import { countWords, findInsight, insights, insightSchemas, WORDS_PER_MINUTE } from "@/lib/insights";
import { caseStudies, CONCEPT_NOTE, findCaseStudy, selectedProjects, workStory } from "@/lib/work";
import { companyNav, siteNav } from "@/components/site/nav";

const allText = (value: unknown) => JSON.stringify(value);

describe("Insights", () => {
  it("has exactly the three approved pieces, each with a measured read time", () => {
    expect(insights.map((insight) => insight.title)).toEqual(["What a $15k website actually includes", "One to three months: what sets the timeline", "You own everything at launch"]);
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
  it("gives every article a publish date, unique section anchors and a slug lookup", () => {
    for (const insight of insights) {
      expect(insight.publishedAt).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(new Set(insight.sections.map((section) => section.id)).size).toBe(insight.sections.length);
      expect(findInsight(insight.slug)).toBe(insight);
    }
    expect(findInsight("missing")).toBeUndefined();
  });
  it("states no figures beyond the approved offer and no client claims", () => {
    const text = allText(insights.map((insight) => insight.sections));
    expect(text.match(/\d+/g) ?? []).toEqual(expect.arrayContaining(["15"]));
    expect((text.match(/\d+/g) ?? []).every((number) => number === "15")).toBe(true);
    expect(text).not.toMatch(/%|testimonial|our clients|draft genius|sarasota/i);
  });
  it("mentions no price other than the $15k start", () => {
    const prices = allText([insights, caseStudies, audiences]).match(/\$\s?\d[\d,.]*k?/g) ?? [];
    expect(prices.length).toBeGreaterThan(0);
    expect(prices.every((price) => price === "$15k")).toBe(true);
  });
});

describe("Work", () => {
  it("shows three case studies: the in-house MOD 12 site, then the tax firm and fitness concepts", () => {
    expect(caseStudies.map((project) => [project.slug, project.kind])).toEqual([["mod12-website", "in-house"], ["bilingual-tax-firm", "concept"], ["premium-fitness-brand", "concept"]]);
    expect(selectedProjects([...caseStudies, workStory])).toHaveLength(3);
  });
  it("labels every concept as a concept design and the MOD 12 site as in-house", () => {
    expect(workStory.label).toBe("In-house project");
    expect(caseStudies.filter((project) => project.kind === "concept").map((project) => project.label)).toEqual(["Concept design", "Concept design"]);
    expect(CONCEPT_NOTE).toMatch(/not client work/);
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
    expect(siteNav.map((item) => item.to)).toEqual(expect.arrayContaining(["/insights", "/work"]));
    expect(companyNav.map((item) => item.name)).toEqual(["Home", "Process", "Insights", "Work", "About"]);
  });
});
