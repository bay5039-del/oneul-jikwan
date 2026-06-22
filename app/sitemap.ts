import type { MetadataRoute } from "next";
import { categories, teams } from "@/lib/data";

const baseUrl = "https://oneul-jikgwan.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: baseUrl,
      lastModified: new Date()
    },
    ...teams.flatMap((team) => [
      {
        url: `${baseUrl}/teams/${team.slug}`,
        lastModified: new Date()
      },
      ...categories.map((category) => ({
        url: `${baseUrl}/teams/${team.slug}/${category.slug}`,
        lastModified: new Date()
      }))
    ])
  ];
}
