import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// /admin is left out on purpose: it carries a noindex tag, which crawlers can only see if they may fetch it.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
