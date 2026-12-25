import type { MetadataRoute } from "next";
import { SITE_ORIGIN } from "@/lib/site";

// Search engines only reach this file once the password gate is off (SITE_OPEN=true).
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/unlock"] },
    sitemap: `${SITE_ORIGIN}/sitemap.xml`,
    host: SITE_ORIGIN,
  };
}
