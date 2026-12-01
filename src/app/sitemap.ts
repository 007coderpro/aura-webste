import type { MetadataRoute } from "next";
import { getPublishedPosts } from "@/lib/blogData";
import { getBlogPostUrl } from "@/lib/blogs";
import { siteUrl } from "@/lib/supabase";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes = ["", "/support", "/pages/about", "/pages/contact", "/pages/privacy", "/pages/terms", "/pages/delete-account", "/blog"];
  const posts = await getPublishedPosts(1000);
  const routes: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${siteUrl}${route}`,
    changeFrequency: route === "/blog" || route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route === "/blog" ? 0.8 : 0.5,
  }));

  return [
    ...routes,
    ...posts.filter((post) => post.robots_meta !== "noindex,nofollow").map((post) => ({
      url: getBlogPostUrl(post, siteUrl),
      lastModified: post.updated_at ?? post.published_at ?? undefined,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
