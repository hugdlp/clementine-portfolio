import type { MetadataRoute } from "next";
import { ProjectsDetailsData } from "@/data/ProjectsDetailsData";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const projects = ProjectsDetailsData.map((project) => ({
    url: `${SITE_URL}/projects/${project.slug}`,
    lastModified: new Date(),
    priority: 0.8,
  }));

  return [
    { url: SITE_URL, lastModified: new Date(), priority: 1 },
    { url: `${SITE_URL}/contact`, lastModified: new Date(), priority: 0.6 },
    ...projects,
  ];
}
