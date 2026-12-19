import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });
  it("matches the About page at /about", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(router.matchRoutes("/about").at(-1)?.routeId).toBe("/about");
  });
  it("matches the Services page at /services", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(router.matchRoutes("/services").at(-1)?.routeId).toBe("/services");
  });
  it("matches the Process page at /process", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(router.matchRoutes("/process").at(-1)?.routeId).toBe("/process");
  });
  it("matches the Contact page at /contact", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(router.matchRoutes("/contact").at(-1)?.routeId).toBe("/contact");
  });
  it("matches the Insights page at /insights", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(router.matchRoutes("/insights").at(-1)?.routeId).toBe("/insights/");
  });
  it("matches an article page at /insights/[slug]", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(router.matchRoutes("/insights/you-own-everything-at-launch").at(-1)?.routeId).toBe("/insights/$slug");
  });
  it("matches the Work page at /work", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(router.matchRoutes("/work").at(-1)?.routeId).toBe("/work/");
  });
  it("matches a case-study story at /work/[slug]", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(router.matchRoutes("/work/bilingual-tax-firm").at(-1)?.routeId).toBe("/work/$slug");
  });
  it("matches the Privacy Policy page at /privacy", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(router.matchRoutes("/privacy").at(-1)?.routeId).toBe("/privacy");
  });
  it("matches the Terms of Use page at /terms", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(router.matchRoutes("/terms").at(-1)?.routeId).toBe("/terms");
  });
});
