import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/constants/site.constants";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // Private / non-content areas — no value in Google crawling these.
      disallow: ["/admin", "/driver", "/login", "/register", "/my-bookings"],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
