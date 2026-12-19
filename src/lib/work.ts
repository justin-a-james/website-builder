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
  slug: "law-firm",
  kind: "concept",
  label: "Concept design",
  title: "Alder & Vale",
  sector: "Legal services · Individuals and businesses",
  summary: "Alder & Vale is a fictional law firm concept built around clear practice areas, a calm first impression and a straightforward path to an initial inquiry.",
  brief: [
    "The imagined firm helps individuals and businesses understand their legal options. This design exercise explores how its website could make that first conversation easier.",
    "The site should explain practice areas in plain language and help visitors find the right place to ask for help, without promising outcomes or inventing credentials.",
  ],
  decisions: [
    { title: "Clarity before complexity", text: "Plain-language practice areas help visitors recognize the kind of support they need without navigating legal jargon." },
    { title: "A calm first impression", text: "A column-and-scales logo, warm architectural imagery and restrained typography create a calm first impression without invented credentials." },
    { title: "One clear inquiry path", text: "A consistent consultation action leads to a short inquiry rather than a long questionnaire." },
    { title: "Set expectations early", text: "The design separates an initial inquiry from an engagement, without suggesting that a message creates an attorney-client relationship." },
  ],
  journey: [
    "Arrive on the homepage and understand the firm's focus.",
    "Explore the practice area that fits the situation.",
    "Read how an initial conversation would work.",
    "Open a short inquiry and describe the help needed.",
    "Wait for the firm to respond before sharing sensitive documents.",
  ],
};

/** Preserve the previous story address after replacing the in-house project. */
export const movedWorkSlugs: Record<string, string> = { "mod12-website": "law-firm" };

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
