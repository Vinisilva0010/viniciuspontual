import { MetadataRoute } from "next";
import { blogPosts } from "@/lib/blog-posts";
import { csTopics } from "@/lib/cs-topics";
import { projectSeoSlugs } from "@/lib/project-seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://viniciuspontual.zanvexis.com";
  const lastModified = new Date("2026-12-29T00:00:00.000Z");

  const locales = ["en", "pt"];

  const staticRoutes = [
    { path: "", changeFrequency: "weekly" as const, priority: 1.0 },
    { path: "/sobre", changeFrequency: "monthly" as const, priority: 0.9 },
    { path: "/contato", changeFrequency: "monthly" as const, priority: 0.8 },
    { path: "/blog", changeFrequency: "daily" as const, priority: 0.9 },
    { path: "/projetos", changeFrequency: "weekly" as const, priority: 0.9 },
    { path: "/ciencia-da-computacao", changeFrequency: "monthly" as const, priority: 0.5 },
    { path: "/faq", changeFrequency: "monthly" as const, priority: 0.8 },
    { path: "/privacidade", changeFrequency: "yearly" as const, priority: 0.3 },
  ];

  // Every real /projetos/* route, from the same source as page metadata.
  // (Previously this list missed ia-medica/reputacao and included the
  // nonexistent /projetos/parity and /projetos/veymark roots = 404s.)
  const projectSlugs = projectSeoSlugs;

  const sitemapEntries: MetadataRoute.Sitemap = [];

  for (const route of staticRoutes) {
    for (const locale of locales) {
      const url = `${baseUrl}/${locale}${route.path}`;
      sitemapEntries.push({
        url,
        lastModified,
        changeFrequency: route.changeFrequency,
        priority: route.priority,
        alternates: {
          languages: {
            en: `${baseUrl}/en${route.path}`,
            pt: `${baseUrl}/pt${route.path}`,
            "x-default": `${baseUrl}/en${route.path}`,
          },
        },
      });
    }
  }

  for (const slug of projectSlugs) {
    for (const locale of locales) {
      const url = `${baseUrl}/${locale}/projetos/${slug}`;
      sitemapEntries.push({
        url,
        lastModified,
        changeFrequency: "monthly" as const,
        priority: 0.85,
        alternates: {
          languages: {
            en: `${baseUrl}/en/projetos/${slug}`,
            pt: `${baseUrl}/pt/projetos/${slug}`,
            "x-default": `${baseUrl}/en/projetos/${slug}`,
          },
        },
      });
    }
  }


  for (const post of blogPosts) {
    for (const locale of locales) {
      sitemapEntries.push({
        url: `${baseUrl}/${locale}/blog/${post.slug}`,
        lastModified: new Date(post.date + "T12:00:00.000Z"),
        changeFrequency: "monthly",
        priority: 0.8,
        alternates: { languages: { en: `${baseUrl}/en/blog/${post.slug}`, pt: `${baseUrl}/pt/blog/${post.slug}`, "x-default": `${baseUrl}/en/blog/${post.slug}` } },
      });
    }
  }
  for (const topic of csTopics) {
    for (const locale of locales) {
      sitemapEntries.push({
        url: `${baseUrl}/${locale}/ciencia-da-computacao/${topic.slug}`,
        lastModified,
        changeFrequency: "monthly",
        priority: 0.5,
        alternates: { languages: { en: `${baseUrl}/en/ciencia-da-computacao/${topic.slug}`, pt: `${baseUrl}/pt/ciencia-da-computacao/${topic.slug}`, "x-default": `${baseUrl}/en/ciencia-da-computacao/${topic.slug}` } },
      });
    }
  }
  return sitemapEntries;
}