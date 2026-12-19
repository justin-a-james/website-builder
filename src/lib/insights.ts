import { allServices } from "@/lib/services";
import { clientNeeds, ownershipHandover, processTimeline, reviewRounds } from "@/lib/project-offer";
import { insightShareImage } from "@/lib/share-images";
import { SITE_NAME, UNKNOWN_SITE, siteUrl } from "@/lib/site";

export type InsightSection = { id: string; heading: string; paragraphs: string[]; list?: string[] };
type Article = { slug: string; kicker: string; title: string; summary: string; publishedAt: string; sections: InsightSection[] };

export const INSIGHT_AUTHOR = SITE_NAME;
// Publish date shown on every article (ISO, YYYY-MM-DD). Edit per article below when one is revised.
const PUBLISHED = "2026-12-04";

/**
 * Articles for /insights/[slug]. Specific claims restate approved offer and services copy
 * (the timeline, ownership at launch, the first-reply time) and never state a price;
 * everything else stays general and non-numeric.
 */
const articles: Article[] = [
  {
    slug: "what-a-custom-website-includes",
    kicker: "Scope",
    title: "What a custom website includes",
    summary: "Strategy, design, development and launch, shaped around what your project needs. After a scoping call you get a fixed proposal based on what you actually need.",
    publishedAt: PUBLISHED,
    sections: [
      {
        id: "starting-point",
        heading: "A scope, not a package",
        paragraphs: [
          "A custom website is not a bundle with a set list of pages attached. A website for a new product and a website for an established brand with years of content are different jobs, and treating them identically would mean over-building one or under-serving the other.",
          "So every project starts with what it needs to do. That is worked out in a scoping call, a direct conversation about goals, scope and timeline, and set out afterwards in a fixed proposal based on what you actually need.",
        ],
      },
      {
        id: "strategy",
        heading: "Strategy before screens",
        paragraphs: [
          "The work starts with direction. Before anything is designed, we want to understand your business and the people you want to reach: what they need to know, what they are comparing you with, and what you want them to do next.",
          "That thinking becomes positioning, user journeys and content priorities, tied together in a focused digital roadmap. It is the least visible part of a project and the part that keeps every later decision from turning into a matter of taste.",
        ],
      },
      {
        id: "design",
        heading: "Design made for your brand",
        paragraphs: [
          "Your website should feel like your brand, not a template with a different logo. Design covers typography, hierarchy and layout, shaped so each page has a clear job and the next step feels natural to the person using it.",
          "A distinctive look and a clear path to action are not competing goals. The design stage is where both get worked out together, on the screen sizes people actually use.",
        ],
      },
      {
        id: "development",
        heading: "Development and launch",
        paragraphs: [
          "Sharp design deserves equally considered development. The build covers a responsive website that works across screen sizes, with performance and search built into the foundation from day one rather than patched in afterwards.",
          "Launch is planned, not rushed: a final review, then a handover. The site is set up so your team can keep it up to date once it is live.",
        ],
      },
      {
        id: "services",
        heading: "The services a proposal draws from",
        paragraphs: ["Not every project needs everything. A proposal is shaped around what you actually need, drawn from the work we offer:"],
        list: allServices.map((service) => `${service.title}: ${service.text}`),
      },
      {
        id: "reviews",
        heading: "Review rounds and check-ins",
        paragraphs: [
          `${reviewRounds} You know before the project starts when you will be asked for feedback and how it will be used.`,
          "Between those rounds there are regular check-ins, continuing through launch and handover. You are never left guessing where the project stands or what happens next.",
        ],
      },
      {
        id: "what-shapes-scope",
        heading: "What shapes the scope",
        paragraphs: [
          "Scope is what changes the size of a project. More page types, more content to shape or migrate, more complex functionality and more services from the list above all add work, and the proposal reflects that honestly.",
          "The reverse is also true. If part of the work is already done, such as a brand identity you are happy with or content that is ready to go, the proposal can focus on what is left. The scoping call is where that gets sorted out, so the proposal you see is tied to a specific piece of work rather than a guess.",
        ],
      },
      {
        id: "what-you-keep",
        heading: "What you keep",
        paragraphs: [
          `${ownershipHandover} Whatever the final scope, that part does not change: the website we build is yours to run, change and build on.`,
          "If you want to know what your project would involve, start an inquiry and tell us what you are building. You will hear back within two working days.",
        ],
      },
    ],
  },
  {
    slug: "what-sets-the-timeline",
    kicker: "Timeline",
    title: "One to three months: what sets the timeline",
    summary: processTimeline,
    publishedAt: PUBLISHED,
    sections: [
      {
        id: "short-answer",
        heading: "The short answer",
        paragraphs: [
          `${processTimeline} That is a range rather than a promise, because the honest answer depends on things nobody knows until a project has been scoped.`,
          "What follows is what actually moves a project toward one end of that range or the other, and which of those things are in your hands.",
        ],
      },
      {
        id: "scope",
        heading: "Scope comes first",
        paragraphs: [
          "The size of the job is the biggest factor. A focused site with a small set of page types and a single clear goal is a shorter project than a large site with many templates, several audiences and custom functionality.",
          "Scope also covers which services are involved. A project that begins with strategy and positioning has more to work through than one where the direction is already settled and the task is to design and build it well.",
        ],
      },
      {
        id: "content",
        heading: "Content and brand assets",
        paragraphs: [
          "Websites are made of words and images as much as layouts. When the content exists and the brand assets are ready, design can be built around real material from the start, which is both faster and better.",
          "When content has to be written, gathered from several people or reworked from an older site, that work needs room in the schedule. It is better to plan for it openly than to discover late that pages are waiting on copy.",
        ],
      },
      {
        id: "feedback",
        heading: "Feedback at each review stage",
        paragraphs: [
          `${reviewRounds} Those rounds are where the project either keeps its pace or loses it.`,
          "Timely, consolidated feedback keeps things moving. Feedback that arrives late, or arrives in pieces from different people who have not compared notes, is a common reason website projects run longer than planned. It helps to decide early who gives feedback and who has the final say.",
        ],
      },
      {
        id: "your-part",
        heading: "What we need from you",
        paragraphs: ["The list is short, and each item has a direct effect on how long a project takes:"],
        list: clientNeeds,
      },
      {
        id: "agreeing-the-schedule",
        heading: "How the schedule gets agreed",
        paragraphs: [
          "Timeline is part of the scoping call, alongside goals and scope. Afterwards you get a clear, fixed proposal based on what you actually need, with the review rounds agreed up front.",
          "That means the schedule is not something you find out along the way. You know what is being made, when you will be asked to review it, and what the project is working toward, before any work begins. Regular check-ins then run through launch and handover, so a slipping date is something you hear about early.",
        ],
      },
      {
        id: "fixed-dates",
        heading: "If you have a date in mind",
        paragraphs: [
          "Say so at the start. A launch tied to an event, a funding announcement or a season changes how a project should be shaped, and it is far easier to plan around a date than to chase one.",
          "Sometimes the right answer is a smaller first version: faster timelines are possible for smaller sites, and a focused site that launches on time can be built on afterwards. Sometimes it means agreeing who will turn feedback around quickly. Either way it is a conversation worth having before the proposal is written, not after.",
        ],
      },
      {
        id: "getting-started",
        heading: "Getting started",
        paragraphs: [
          "The first step takes very little time. Tell us what you are building and any timing you have in mind, and you will hear back within two working days. The scoping call follows from there.",
        ],
      },
    ],
  },
  {
    slug: "you-own-everything-at-launch",
    kicker: "Ownership",
    title: "You own everything at launch",
    summary: ownershipHandover,
    publishedAt: PUBLISHED,
    sections: [
      {
        id: "what-it-means",
        heading: "What ownership means here",
        paragraphs: [
          `${ownershipHandover} That sentence is short on purpose. It covers the things a business needs to control in order to run its own website, and it applies to every project.`,
          "It is worth spelling out what each part means, because ownership is one of those words that sounds settled until the day you need to change something.",
        ],
      },
      {
        id: "code",
        heading: "Your code",
        paragraphs: [
          "The code is the website itself: the templates, components and logic that turn a design into something people can use. Owning it means you can keep working on it, with us or with anyone else you choose.",
          "It also means the site is not tied to a private system that only its maker can open. A website is a long-lived asset, and it should outlast any single working relationship.",
        ],
      },
      {
        id: "content",
        heading: "Your content",
        paragraphs: [
          "Your words, images and pages belong to you. That sounds obvious, but content is only really yours if you can get to it and change it.",
          "So the site is set up for your team to keep it up to date after launch. Updating a page, publishing something new or correcting a detail should not need a request to the people who built it.",
        ],
      },
      {
        id: "accounts",
        heading: "Your accounts",
        paragraphs: [
          "Every website depends on accounts behind the scenes: the services that keep it online, connected and measurable. Whoever holds those accounts effectively holds the site.",
          "They are yours at launch. If we ever stopped working together, nothing about your website would depend on a login you do not have.",
        ],
      },
      {
        id: "lock-in",
        heading: "How lock-in usually happens",
        paragraphs: [
          "Lock-in is rarely announced. It tends to arrive through convenience: an account opened in the wrong name because it was quicker, a platform only one team knows how to use, an arrangement where the site keeps running only while a retainer does.",
          "None of that needs bad intent. It simply builds up when ownership is not decided at the beginning. The fix is to decide it at the beginning, and to write it down in plain terms.",
        ],
      },
      {
        id: "handover",
        heading: "What handover looks like",
        paragraphs: [
          "Launch is planned, not rushed: a final review, then a handover of your code, content and accounts, with regular check-ins along the way.",
          "Handover is treated as part of the project rather than an afterthought once the site is live. By the time you launch, you should know what you have, where it lives and how to keep it current.",
        ],
      },
      {
        id: "after-launch",
        heading: "After launch",
        paragraphs: [
          "Launch is a starting point, not a lock-in. You own the code, content and accounts, with a solid foundation ready to support your next move.",
          "If you want help after launch, support is there to keep your site moving forward, shaped around what you actually need. The difference is that it is a choice. You stay because the work is useful, not because leaving is difficult.",
        ],
      },
      {
        id: "questions-to-ask",
        heading: "Questions worth asking any studio",
        paragraphs: ["Whoever you hire, these are worth asking before you sign anything:"],
        list: [
          "Who owns the code when the project ends?",
          "Can my team update the content without help?",
          "Whose name is on the accounts the site depends on?",
          "What happens to the site if we stop working together?",
        ],
      },
      {
        id: "our-answer",
        heading: "Our answer",
        paragraphs: [
          "Ours fits in one line: your code, content and accounts are yours at launch, with no lock-in. If that is how you want your next website to work, tell us what you are building and you will hear back within two working days.",
        ],
      },
    ],
  },
];

export const INSIGHT_TYPE = "Article";
export const WORDS_PER_MINUTE = 200;

export function countWords(sections: InsightSection[]) {
  return sections.flatMap((section) => [section.heading, ...section.paragraphs, ...(section.list ?? [])]).join(" ").split(/\s+/).filter(Boolean).length;
}

const dateFormat = new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" });

/** Read time is measured from the article's own text, never estimated by hand. */
export const insights = articles.map((article) => {
  const wordCount = countWords(article.sections);
  const minutes = Math.max(1, Math.ceil(wordCount / WORDS_PER_MINUTE));
  return { ...article, wordCount, readTime: `${minutes} min read`, publishedLabel: dateFormat.format(new Date(`${article.publishedAt}T00:00:00Z`)) };
});

export type Insight = (typeof insights)[number];

/** Addresses of renamed articles, each pointing at its current slug so old links keep working. */
export const movedInsightSlugs: Record<string, string> = { "what-a-15k-website-includes": "what-a-custom-website-includes" };

export function findInsight(slug: string) {
  return insights.find((insight) => insight.slug === slug);
}

export function insightPath(slug: string) {
  return `/insights/${slug}`;
}

export function insightSchema(insight: Insight, origin: string = UNKNOWN_SITE.origin) {
  const image = insightShareImage(insight.slug);
  const organization = { "@type": "Organization", name: SITE_NAME, ...(origin ? { url: siteUrl("/", origin) } : {}) };
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: insight.title,
    description: insight.summary,
    datePublished: insight.publishedAt,
    wordCount: insight.wordCount,
    author: { ...organization, name: INSIGHT_AUTHOR },
    publisher: organization,
    ...(origin ? { url: siteUrl(insightPath(insight.slug), origin), mainEntityOfPage: siteUrl(insightPath(insight.slug), origin) } : {}),
    ...(origin && image ? { image: siteUrl(image, origin) } : {}),
  };
}

export const insightSchemas = insights.map((insight) => insightSchema(insight));

export function insightBreadcrumbSchema(insight: Insight, origin: string = UNKNOWN_SITE.origin) {
  const crumbs = [["Home", "/"], ["Insights", "/insights"], [insight.title, insightPath(insight.slug)]] as const;
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map(([name, path], index) => ({ "@type": "ListItem", position: index + 1, name, ...(origin ? { item: siteUrl(path, origin) } : {}) })),
  };
}
