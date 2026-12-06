import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/config";
import { getInstitutions, getPathways, getResources } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl();
  const paths = [
    "",
    "/pathways",
    "/resources",
    "/network",
    "/contribute",
    "/communities",
    "/showcase",
    "/about",
    ...getPathways().map((p) => `/pathways/${p.slug}`),
    ...getResources().map((r) => `/resources/${r.slug}`),
    ...getInstitutions().map((i) => `/network/${i.slug}`),
  ];
  return paths.map((p) => ({ url: `${base}${p}`, changeFrequency: "monthly", priority: p === "" ? 1 : p.split("/").length > 2 ? 0.5 : 0.7 }));
}
