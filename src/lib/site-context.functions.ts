import { createServerFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";
import { SITE_URL } from "@/lib/site";
import { resolveSiteContext } from "@/lib/site-origin";

/** Origin and indexability for the address this request arrived on; loaded once by the root route. */
export const getSiteContext = createServerFn({ method: "GET" }).handler(() => {
  const request = getRequest();
  return resolveSiteContext(new URL(request.url), request.headers.get("x-forwarded-host"), SITE_URL);
});
