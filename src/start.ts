import { createStart, createCsrfMiddleware, createMiddleware } from "@tanstack/react-start";

import { renderErrorPage } from "./lib/error-page";
import { SITE_URL } from "./lib/site";
import { resolveSiteContext } from "./lib/site-origin";

const errorMiddleware = createMiddleware().server(async ({ next }) => {
  try {
    return await next();
  } catch (error) {
    if (error != null && typeof error === "object" && "statusCode" in error) {
      throw error;
    }
    console.error(error);
    return new Response(renderErrorPage(), {
      status: 500,
      headers: { "content-type": "text/html; charset=utf-8" },
    });
  }
});

// Editor previews and local runs must not be indexed: mark every response they serve.
// The public address is left untouched.
const previewNoindexMiddleware = createMiddleware().server(async ({ next, request }) => {
  const result = await next();
  if (!resolveSiteContext(new URL(request.url), request.headers.get("x-forwarded-host"), SITE_URL).indexable) {
    try {
      result.response.headers.set("X-Robots-Tag", "noindex, nofollow");
    } catch {
      // Immutable headers (some redirects): the page-level robots tag still applies.
    }
  }
  return result;
});

// Start installs this automatically when src/start.ts is absent; defining the
// file opts out, so re-add it explicitly to keep server functions protected
// from cross-site requests.
const csrfMiddleware = createCsrfMiddleware({
  filter: (ctx) => ctx.handlerType === "serverFn",
});

export const startInstance = createStart(() => ({
  requestMiddleware: [errorMiddleware, previewNoindexMiddleware, csrfMiddleware],
}));
