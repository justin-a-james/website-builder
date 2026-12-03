/** Primary navigation, shared by the header and the mobile menu so both always list the same pages. */
export const siteNav = [
  { to: "/services", name: "Services" },
  { to: "/work", name: "Work" },
  { to: "/process", name: "Process" },
  { to: "/insights", name: "Insights" },
  { to: "/about", name: "About" },
  { to: "/contact", name: "Contact" },
] as const;

/** Footer "Company" column. */
export const companyNav = [
  { to: "/", name: "Home" },
  { to: "/process", name: "Process" },
  { to: "/insights", name: "Insights" },
  { to: "/work", name: "Work" },
  { to: "/about", name: "About" },
] as const;
