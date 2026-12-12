import type { MetadataRoute } from "next";

const baseUrl = process.env.NEXTAUTH_URL || "https://flintltd.co.uk";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: new URL("/sitemap.xml", baseUrl).toString(),
  };
}
