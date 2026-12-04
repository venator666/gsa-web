import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  "use cache";
  const lastModified = new Date();
  const routes = ["", "/galeri", "/kontak"];
  return routes.map((path) => ({
    url: `${site.url}${path}`,
    lastModified,
    changeFrequency: path === "" ? "monthly" : "weekly",
    priority: path === "" ? 1 : 0.8,
  }));
}
