import type { MetadataRoute } from "next";
import { company } from "@/data/company";
import { projects } from "@/data/projects";

const staticRoutes = [
  "/",
  "/ypiresies",
  "/ypiresies/thermomonoseis",
  "/ypiresies/gypsosanides",
  "/ypiresies/dapeda-ependiseis",
  "/ypiresies/chromatismoi",
  "/ypiresies/skyrodema-ikriomata",
  "/ypiresies/ydravlikes-egkatastaseis",
  "/erga",
  "/etaireia",
  "/epikoinonia",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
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

  return pages;
}
