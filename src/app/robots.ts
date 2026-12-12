import type { MetadataRoute } from "next";
import { COMPANY } from "@/lib/company";

const baseUrl = COMPANY.siteUrl;

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: new URL("/sitemap.xml", baseUrl).toString(),
  };
}
