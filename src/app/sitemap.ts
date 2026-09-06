import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://aimandev.vercel.app";

  const staticPages = ["", "/about", "/projects", "/blog", "/contact"];

  const projectSlugs = [
    "saas-interface-layer",
    "aura-design-system",
    "ecommerce-platform",
    "creative-agency-rebrand",
  ];

  const blogSlugs = [
    "building-portfolio-nextjs-sanity",
    "why-i-switched-to-fullstack",
    "10-vs-code-extensions",
  ];

  const staticRoutes = staticPages.map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : 0.8,
  }));

  const projectRoutes = projectSlugs.map((slug) => ({
    url: `${baseUrl}/projects/${slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const blogRoutes = blogSlugs.map((slug) => ({
    url: `${baseUrl}/blog/${slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...projectRoutes, ...blogRoutes];
}
