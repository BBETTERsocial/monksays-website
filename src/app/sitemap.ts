import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;
  const routes: { path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] }[] =
    [
      { path: "", priority: 1, changeFrequency: "weekly" },
      { path: "/about", priority: 0.8, changeFrequency: "monthly" },
      {
        path: "/softgel-capsule-manufacturing",
        priority: 0.9,
        changeFrequency: "monthly",
      },
      {
        path: "/hard-capsule-manufacturing",
        priority: 0.9,
        changeFrequency: "monthly",
      },
      { path: "/powder-manufacturing", priority: 0.9, changeFrequency: "monthly" },
      { path: "/oil-manufacturing", priority: 0.9, changeFrequency: "monthly" },
      { path: "/contact", priority: 0.9, changeFrequency: "monthly" },
      { path: "/privacy-policy", priority: 0.3, changeFrequency: "yearly" },
      { path: "/terms", priority: 0.3, changeFrequency: "yearly" },
    ];

  return routes.map((route) => ({
    url: `${base}${route.path}`,
    lastModified: new Date(),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
