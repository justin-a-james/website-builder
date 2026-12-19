import customWebsite from "@/assets/share-insight-what-a-custom-website-includes.jpg.asset.json";
import timeline from "@/assets/share-insight-what-sets-the-timeline.jpg.asset.json";
import ownership from "@/assets/share-insight-you-own-everything-at-launch.jpg.asset.json";
import taxFirm from "@/assets/share-work-bilingual-tax-firm.jpg.asset.json";
import lawFirm from "@/assets/share-work-law-firm.jpg.asset.json";
import fitness from "@/assets/share-work-premium-fitness-brand.jpg.asset.json";

/**
 * 1200x630 share images, one per story, made from the artwork the page itself shows
 * (the article's card graphic, the case study's desktop mockup). Keyed by slug; a story
 * without an entry falls back to the site-wide share image.
 */
const insightShareImages: Record<string, string> = {
  "what-a-custom-website-includes": customWebsite.url,
  "what-sets-the-timeline": timeline.url,
  "you-own-everything-at-launch": ownership.url,
};
const workShareImages: Record<string, string> = {
  "law-firm": lawFirm.url,
  "bilingual-tax-firm": taxFirm.url,
  "premium-fitness-brand": fitness.url,
};

export function insightShareImage(slug: string): string | undefined {
  return insightShareImages[slug];
}
export function workShareImage(slug: string): string | undefined {
  return workShareImages[slug];
}
