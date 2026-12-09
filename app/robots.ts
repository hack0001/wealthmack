export const dynamic = "force-static";

import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  // Open to everyone, including the crawlers AI search tools use to find and
  // cite pages. Named explicitly so nobody "tidies" them into a block later.
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: ["OAI-SearchBot", "ChatGPT-User", "PerplexityBot", "Perplexity-User", "Claude-SearchBot", "Claude-User", "Bingbot", "Googlebot"], allow: "/" },
    ],
    sitemap: `${site.url}/sitemap.xml`,
  };
}
