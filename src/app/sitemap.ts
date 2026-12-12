import type { MetadataRoute } from "next";
import { COMPANY } from "@/lib/company";
import { SERVICES } from "@/lib/services";

const baseUrl = COMPANY.siteUrl;

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/contact",
    ...SERVICES.map((service) => `/services/${service.slug}`),
    ...["richmond", "clapham", "hampstead", "ealing"].map((area) => `/areas/${area}`),
  ];

  return paths.map((path) => ({
    url: new URL(path, baseUrl).toString(),
  }));
}
