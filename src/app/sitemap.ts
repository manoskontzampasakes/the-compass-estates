import type { MetadataRoute } from "next";
import { company } from "@/data/company";
import { projects } from "@/data/projects";
import { services } from "@/data/services";
import { journal } from "@/data/journal";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticRoutes = [
    "/",
    "/etaireia",
    "/ypiresies",
    ...services.map((service) => service.href),
    "/erga",
    "/diadikasia",
    "/epikoinonia",
    "/politiki-aporritou",
  ];

  const pages: MetadataRoute.Sitemap = staticRoutes.map((path) => ({
    url: `${company.siteUrl}${path}`,
    lastModified: now,
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : 0.7,
  }));

  for (const project of projects) {
    pages.push({
      url: `${company.siteUrl}/erga/${project.slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.5,
    });
  }

  for (const article of journal) {
    pages.push({
      url: `${company.siteUrl}/journal/${article.slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
    });
  }

  return pages;
}
