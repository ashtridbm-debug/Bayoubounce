import type { MetadataRoute } from "next";
import { serviceAreas } from "@/data/serviceAreas";

const SITE_URL = "https://bayou-bounce.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages = [
    { path: "", priority: 1.0, freq: "weekly" as const },
    { path: "services", priority: 0.9, freq: "weekly" as const },
    { path: "faq", priority: 0.7, freq: "monthly" as const },
    { path: "contact", priority: 0.8, freq: "monthly" as const },
    { path: "service-area", priority: 0.8, freq: "monthly" as const },
  ];

  const cityPages = serviceAreas.map((a) => ({
    url: `${SITE_URL}/service-area/${a.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [
    ...pages.map((p) => ({
      url: `${SITE_URL}/${p.path}`,
      lastModified: now,
      changeFrequency: p.freq,
      priority: p.priority,
    })),
    ...cityPages,
  ];
}
