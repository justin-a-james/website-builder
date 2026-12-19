import { SITE_NAME } from "@/lib/site";

export type CaseStudy = {
  slug: string;
  /** Only "in-house" is real, shipped work. A "concept" is a design exercise for an invented brand. */
  kind: "in-house" | "concept";
  label: string;
  title: string;
  sector: string;
  summary: string;
  brief: string[];
  decisions: { title: string; text: string }[];
  journey: string[];
};

/** Shown beside every concept so it is never mistaken for client work. */
export const CONCEPT_NOTE = "This is a concept design by MOD 12. The brand is invented to show how we would approach this kind of business. It is not client work and no results are claimed.";

export const workStory: CaseStudy = {
  slug: "mod12-website",
  kind: "in-house",
  label: "In-house project",
  title: "The MOD 12 website",
  sector: "Web design & development group",
  summary: "The site you are on now, designed and built in-house to explain what MOD 12 does and make starting a project simple.",
  brief: [
    "MOD 12 needed its own site to do what it promises clients: explain the offer clearly, show how a project runs, and make it easy to start a conversation.",
    "It also had to state the starting price, the usual timeline and who owns the finished work, without making visitors dig for them.",
  ],
  decisions: [
    { title: "One loud idea", text: "Red speed lines and a single headline carry the brand, so the rest of each page can stay quiet and readable." },
    { title: "Answers before the form", text: "Price, timeline and ownership sit on the page, so the inquiry form only asks for what is needed to reply." },
    { title: "One form everywhere", text: "Every Start a project button opens the same short form, so there is one path to learn rather than several." },
    { title: "Motion you can turn off", text: "The hero video plays only on larger screens and gives way to a still image when reduced motion is switched on." },
  ],
  journey: [
    "Arrive on the homepage and see what MOD 12 does.",
    "Look through the work and the services.",
    "Check the price, the timeline and how a project runs.",
    "Open the inquiry form and send a short brief.",
    "Get a reply within two working days.",
  ],
};

export const caseStudies: CaseStudy[] = [
  workStory,
  {
    slug: "bilingual-tax-firm",
    kind: "concept",
    label: "Concept design",
    title: "Puente Tax",
    sector: "Bilingual tax firm · English and Spanish",
    summary: "A concept for a tax firm that serves clients in English and Spanish, built around the question people ask first: what do I need to bring?",
    brief: [
      "The imagined firm prepares taxes for individuals and small businesses, and works with clients in both English and Spanish.",
      "The site has to feel equally complete in either language, take some of the worry out of tax paperwork, and get people to a consultation with the right documents in hand.",
    ],
    decisions: [
      { title: "A language switch always in reach", text: "English and Español sit in the header of every page, and switching keeps you on the page you were reading." },
      { title: "Written twice, not translated after", text: "Each page is planned with both versions side by side, so headings, buttons and forms fit in either language." },
      { title: "A checklist instead of a pitch", text: "The homepage leads with what to bring, because knowing that is what lets someone book." },
      { title: "Calm and plain", text: "Deep green, warm sand and large serif headings keep long forms readable on a phone." },
    ],
    journey: [
      "Arrive from a search in either language.",
      "Pick English or Español once, and the choice is kept.",
      "Choose the service that fits: personal taxes, a small business, or a letter that needs answering.",
      "Read the checklist of documents to bring.",
      "Book a consultation.",
    ],
  },
  {
    slug: "premium-fitness-brand",
    kind: "concept",
    label: "Concept design",
    title: "Kiln Training Club",
    sector: "Premium fitness brand · Classes and memberships",
    summary: "A concept for a premium training studio whose site has one job: get a first-time visitor into a trial session.",
    brief: [
      "The imagined studio runs coached strength and conditioning classes in small groups.",
      "Its site needs to feel as considered as the space itself, and make booking a first session quick on a phone.",
    ],
    decisions: [
      { title: "Dark, with one accent", text: "Near-black pages, bone-white type and a single sharp lime, used only for things you can tap." },
      { title: "The timetable is the homepage", text: "This week's classes sit straight under the headline, so visitors see when they could train before reading anything else." },
      { title: "One action per screen", text: "Every section ends in the same Book a trial button, and on phones it stays fixed to the bottom of the screen." },
      { title: "Type does the lifting", text: "Large, heavy headings give the brand its energy without leaning on stock gym photos." },
    ],
    journey: [
      "Arrive from social media or a search.",
      "See this week's classes straight away.",
      "Open a class to see who coaches it and what to expect.",
      "Book a trial session.",
      "Get a confirmation with what to bring.",
    ],
  },
];

/** The shared presentation never shows more than three projects. */
export function selectedProjects(projects: readonly CaseStudy[]) {
  return projects.slice(0, 3);
}
export function findCaseStudy(slug: string) {
  return caseStudies.find((project) => project.slug === slug);
}
export function caseStudyPath(slug: string) {
  return `/work/${slug}`;
}

export const workSchema = {
  "@context": "https://schema.org",
  "@type": "CreativeWork",
  name: workStory.title,
  description: workStory.summary,
  creator: { "@type": "Organization", name: SITE_NAME },
};
