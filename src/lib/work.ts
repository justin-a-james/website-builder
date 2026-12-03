import { SITE_NAME } from "@/lib/site";

/** The single Work story. In-house only: no client names, results, testimonials or screenshots. */
export const workStory = {
  label: "In-house project",
  title: "The MOD 12 website",
  what: "The site you are on now: our own web design and development site, made in-house.",
  processIntro: "It follows the same steps and principles we describe for client projects.",
  process: [
    { title: "Strategy & direction", text: "Positioning, user journeys and content priorities." },
    { title: "Design", text: "Thoughtful typography, clear hierarchy and considered layouts." },
    { title: "Development", text: "Built to work across screen sizes, with performance and search built into the foundation." },
  ],
  artworkNote: "Decorative MOD 12 brand artwork. Not a project screenshot.",
  clientSlot: { label: "Client work", title: "Reserved for client projects.", text: "Client stories will appear here once there are real ones to share. No invented names, results or screenshots." },
};

export const workSchema = {
  "@context": "https://schema.org",
  "@type": "CreativeWork",
  name: workStory.title,
  description: workStory.what,
  creator: { "@type": "Organization", name: SITE_NAME },
};
