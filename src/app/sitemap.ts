import type { MetadataRoute } from "next";
import { PROJECTS } from "@/data/portfolio";
import { SITE_URL } from "@/lib/metadata";

export const dynamic = "force-static";

// The /p1–/p4 persona views are noindex, so they are left out on purpose.
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/projects/", "/resume/", ...PROJECTS.map((p) => `/projects/${p.id}/`)];
  return paths.map((path) => ({ url: `${SITE_URL}${path}` }));
}
