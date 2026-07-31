import type { MetadataRoute } from "next";
import { brand } from "@/lib/brand";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `https://${brand.domain}`, lastModified: new Date(), priority: 1 },
  ];
}
