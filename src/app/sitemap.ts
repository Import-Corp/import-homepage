import type { MetadataRoute } from "next";
import { SITE_URL, pages } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return Object.entries(pages)
    .filter(([, page]) => !page.noindex)
    .map(([path]) => ({ url: new URL(path, SITE_URL).href }));
}
