import type { MetadataRoute } from "next";
import { absoluteUrl, blogs, legalPages, services, siteUrl } from "@/lib/site";

const updated = new Date("2026-12-06T00:00:00+05:30");

const staticPages: Array<{
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
}> = [
  { path: "", changeFrequency: "daily", priority: 1.0 },
  { path: "/about", changeFrequency: "monthly", priority: 0.8 },
  { path: "/services", changeFrequency: "weekly", priority: 0.9 },
  { path: "/pricing", changeFrequency: "monthly", priority: 0.8 },
  { path: "/blogs", changeFrequency: "weekly", priority: 0.8 },
  { path: "/contact", changeFrequency: "monthly", priority: 0.8 },
  { path: "/faq", changeFrequency: "monthly", priority: 0.6 },
  { path: "/sitemap", changeFrequency: "monthly", priority: 0.4 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const legalRoutes = Object.keys(legalPages).map((key) => ({
    url: `${siteUrl}/${key}`,
    lastModified: updated,
    changeFrequency: "yearly" as const,
    priority: 0.3,
  }));

  const serviceRoutes = services.map((service) => ({
    url: `${siteUrl}/services/${service.slug}`,
    lastModified: updated,
    changeFrequency: "monthly" as const,
    priority: 0.8,
    images: [absoluteUrl(service.image)],
  }));

  const blogRoutes = blogs.map((post) => ({
    url: `${siteUrl}/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: "weekly" as const,
    priority: 0.7,
    images: [absoluteUrl(post.image)],
  }));

  return [
    ...staticPages.map((page) => ({
      url: `${siteUrl}${page.path}`,
      lastModified: updated,
      changeFrequency: page.changeFrequency,
      priority: page.priority,
    })),
    ...serviceRoutes,
    ...blogRoutes,
    ...legalRoutes,
  ];
}
