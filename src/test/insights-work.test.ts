import { describe, expect, it } from "vitest";
import { audiences } from "@/lib/audiences";
import { insights, insightSchemas } from "@/lib/insights";
import { selectedProjects, workProjects, workStory } from "@/lib/work";
import { companyNav, siteNav } from "@/components/site/nav";

const allText = (value: unknown) => JSON.stringify(value);

describe("Insights", () => {
  it("has exactly the three approved pieces, each with a measured read time", () => {
    expect(insights.map((insight) => insight.title)).toEqual(["What a $15k website actually includes", "One to three months: what sets the timeline", "You own everything at launch"]);
    expect(insights.every((insight) => /^\d+ min read$/.test(insight.readTime))).toBe(true);
    expect(insightSchemas.map((schema) => schema.headline)).toEqual(insights.map((insight) => insight.title));
  });
  it("mentions no price other than the $15k start", () => {
    const prices = allText([insights, workStory, audiences]).match(/\$\s?\d[\d,.]*k?/g) ?? [];
    expect(prices.length).toBeGreaterThan(0);
    expect(prices.every((price) => price === "$15k")).toBe(true);
  });
});

describe("Work", () => {
  it("supports at most three projects with MOD 12 first and two unfilled client slots", () => {
    expect(workProjects).toHaveLength(3);
    expect(workProjects[0]?.id).toBe("mod12");
    expect(workProjects.slice(1).map((project) => project.title)).toEqual([null, null]);
    expect(selectedProjects([...workProjects, workStory])).toHaveLength(3);
  });
  it("leaves unverified scores, results, screenshots and stack unfilled", () => {
    expect(workStory.lighthouse).toEqual({ performance: null, accessibility: null, bestPractices: null, seo: null });
    expect(workStory.techStack).toBeNull();
    for (const project of workProjects) {
      expect(project.delivered).toHaveLength(3);
      expect(project.screenshots).toEqual({ desktop: null, mobile: null });
      expect(project.result).toEqual({ metric: null, value: null });
    }
  });
  it("shows one in-house story with no removed project name or client claims", () => {
    expect(workStory.label).toBe("In-house project");
    expect(allText(workStory)).not.toMatch(/draft genius|sarasota|testimonial/i);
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
