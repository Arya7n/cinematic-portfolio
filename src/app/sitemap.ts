import type { MetadataRoute } from "next";
import { getAllProjectSlugs } from "@/data/projects";
import { site } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = getAllProjectSlugs().map((slug) => ({
    url: `${site.url}/projects/${slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [
    {
      url: site.url,
      changeFrequency: "weekly",
      priority: 1,
    },
    ...pages,
  ];
}
