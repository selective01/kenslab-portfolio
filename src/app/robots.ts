import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site-url";

/** Served at /robots.txt. Lets search engines crawl the public site and skip the admin panel. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/admin"] },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
