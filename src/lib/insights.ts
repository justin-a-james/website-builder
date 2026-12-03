import { allServices } from "@/lib/services";
import { clientNeeds, ownershipHandover, processTimeline, projectPriceSignal, reviewRounds } from "@/lib/project-offer";
import { SITE_NAME } from "@/lib/site";

type InsightSection = { heading: string; paragraphs: string[]; list?: string[] };

/** Short articles for /insights. Every sentence restates approved copy from the offer and services data. */
const articles: { slug: string; kicker: string; title: string; summary: string; sections: InsightSection[] }[] = [
  {
    slug: "what-a-15k-website-includes",
    kicker: "Pricing",
    title: "What a $15k website actually includes",
    summary: `${projectPriceSignal} After a scoping call you get a fixed proposal based on what you actually need.`,
    sections: [
      { heading: "A starting point, then a fixed proposal", paragraphs: [`${projectPriceSignal} After a scoping call you get a fixed proposal based on what you actually need.`, "The scoping call is a direct conversation about goals, scope, budget and timeline."] },
      { heading: "The work a proposal draws from", paragraphs: ["A proposal is shaped around what you actually need, drawn from the services we offer:"], list: allServices.map((service) => `${service.title}: ${service.text}`) },
      { heading: "Built into every project", paragraphs: [reviewRounds, "Regular check-ins continue through launch and handover.", ownershipHandover] },
    ],
  },
  {
    slug: "what-sets-the-timeline",
    kicker: "Timeline",
    title: "One to three months: what sets the timeline",
    summary: processTimeline,
    sections: [
      { heading: "Scope comes first", paragraphs: [processTimeline] },
      { heading: "Agreed on the scoping call", paragraphs: ["The scoping call is a direct conversation about goals, scope, budget and timeline.", "Afterwards you get a clear, fixed proposal based on what you actually need. Review rounds are agreed up front in that proposal."] },
      { heading: "Review rounds and your part", paragraphs: [reviewRounds, "Here is what we need from you along the way:"], list: clientNeeds },
    ],
  },
  {
    slug: "you-own-everything-at-launch",
    kicker: "Ownership",
    title: "You own everything at launch",
    summary: ownershipHandover,
    sections: [
      { heading: "Yours, with no lock-in", paragraphs: [ownershipHandover, "No lock-in. Just a solid foundation to move forward."] },
      { heading: "A planned handover", paragraphs: ["Launch is planned, not rushed: a final review, then a handover of your code, content and accounts, with regular check-ins along the way.", "Your site is set up so your team can keep it up to date after launch. The content, and the accounts behind it, are yours."] },
      { heading: "After launch", paragraphs: ["Launch is a starting point, not a lock-in. You own the code, content and accounts, with a solid foundation ready to support your next move.", "After launch, support is there to keep your site moving forward, shaped around what you actually need."] },
    ],
  },
];

export const INSIGHT_TYPE = "Article";
const WORDS_PER_MINUTE = 200;

function wordCount(sections: InsightSection[]) {
  return sections.flatMap((section) => [section.heading, ...section.paragraphs, ...(section.list ?? [])]).join(" ").split(/\s+/).filter(Boolean).length;
}

/** Read time is measured from the article's own text, never estimated by hand. */
export const insights = articles.map((article) => {
  const minutes = Math.max(1, Math.ceil(wordCount(article.sections) / WORDS_PER_MINUTE));
  return { ...article, readTime: `${minutes} min read` };
});

export type Insight = (typeof insights)[number];

export const insightSchemas = insights.map((insight) => ({
  "@context": "https://schema.org",
  "@type": "Article",
  headline: insight.title,
  description: insight.summary,
  author: { "@type": "Organization", name: SITE_NAME },
  publisher: { "@type": "Organization", name: SITE_NAME },
}));
