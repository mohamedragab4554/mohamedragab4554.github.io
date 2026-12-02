import type { MetadataRoute } from "next";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "experience/", "research/", "about/", ...projects.map((p) => `projects/${p.slug}/`)];
  return pages.map((p) => ({ url: `${profile.siteUrl}/${p}`, changeFrequency: "monthly", priority: p === "" ? 1 : 0.7 }));
}
