export const services = [
  {
    number: "01",
    title: "Strategy & direction",
    text: "Positioning, user journeys, and a clear digital roadmap built around your business goals.",
    paragraphs: [
      "A clear direction starts with understanding your business and the people you want to reach. We shape positioning around what matters to your customers and what your website needs to achieve.",
      "From user journeys to content priorities, every decision has a purpose. A focused digital roadmap connects your business goals to the pages, messages and interactions that support them.",
    ],
  },
  {
    number: "02",
    title: "Design that performs",
    text: "Distinctive, conversion-minded interfaces that make your brand feel considered at every touchpoint.",
    paragraphs: [
      "Your website should feel like your brand, not a template with a different logo. Thoughtful typography, clear hierarchy and considered layouts give each touchpoint a consistent direction.",
      "Good web design makes the next step feel natural. We build interfaces around the people using them, balancing a distinctive visual identity with clear paths to the information and actions that matter.",
    ],
  },
  {
    number: "03",
    title: "Development",
    text: "Fast, responsive websites engineered for a seamless launch and effortless growth.",
    paragraphs: [
      "Sharp design deserves equally considered development. We build websites that work across screen sizes, with performance and search built into the foundation from day one.",
      "Launch is a starting point, not a lock-in. You own the code, content and accounts, with a solid foundation ready to support your next move.",
    ],
  },
] as const;

/** Additional services: revealed by the homepage toggle and listed in full on /services. */
export const moreServices = [
  {
    number: "04",
    title: "SEO & performance",
    text: "Search-ready structure and fast load times, built into the foundation from day one.",
    paragraphs: [
      "Search and speed are part of the plan from day one, not a checklist saved for the finish line. Clear page structure and descriptive page information help people and search engines understand your site.",
      "Fast pages keep visitors moving. We watch load times across screen sizes through design and build, so the site feels quick where it matters.",
    ],
  },
  {
    number: "05",
    title: "Content & CMS",
    text: "Clear page content and an editing setup your team can keep up to date.",
    paragraphs: [
      "Good content makes the design work. We shape page content around your goals, starting from the brand assets and material you already have.",
      "Your site is set up so your team can keep it up to date after launch. The content, and the accounts behind it, are yours.",
    ],
  },
  {
    number: "06",
    title: "Launch & ongoing support",
    text: "A smooth launch and handover, with support to keep your site moving forward.",
    paragraphs: [
      "Launch is planned, not rushed: a final review, then a handover of your code, content and accounts, with regular check-ins along the way.",
      "After launch, support is there to keep your site moving forward, shaped around what you actually need.",
    ],
  },
] as const;

/** Every service, in display order. The Services page and structured data use this list. */
export const allServices = [...services, ...moreServices];
