import { services } from "@/lib/services";

/** The three approved audiences. Each line reuses existing site copy; no industries or client names. */
export const audiences = [
  { name: "Small businesses", text: "A clear, fixed proposal based on what you actually need." },
  { name: "Startups", text: services[2].text },
  { name: "Established brands", text: services[1].text },
];
