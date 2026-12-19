type NavPath = "/about" | "/contact" | "/services" | "/process" | "/work" | "/insights";
export type NavLink = { to: NavPath; name: string; hash?: string };
export type NavGroup = { name: string; links: readonly NavLink[] };
export type NavItem = NavLink | NavGroup;

/** Primary navigation: four categories, shared by the header and the mobile menu so both always list the same pages. */
export const siteNav: readonly NavItem[] = [
  { name: "Who we are", links: [{ to: "/about", name: "About" }, { to: "/contact", name: "Contact" }] },
  { name: "What we do", links: [{ to: "/services", name: "Services" }, { to: "/process", name: "Process" }, { to: "/services", hash: "faqs", name: "FAQs" }] },
  { to: "/work", name: "Our work" },
  { to: "/insights", name: "Our thinking" },
];

/** Every destination reachable from the primary navigation, in order. */
export const navLinks: NavLink[] = siteNav.flatMap((item) => ("links" in item ? [...item.links] : [item]));

/** Footer "Company" column. */
export const companyNav = [
  { to: "/", name: "Home" },
  { to: "/process", name: "Process" },
  { to: "/insights", name: "Insights" },
  { to: "/work", name: "Work" },
  { to: "/about", name: "About" },
] as const;
