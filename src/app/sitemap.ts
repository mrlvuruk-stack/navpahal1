import { MetadataRoute } from "next";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://navpahal.org";
  
  // Static routes
  const routes = [
    "",
    "/about",
    "/programs",
    "/events",
    "/blog",
    "/resources",
    "/impact",
    "/volunteer",
    "/gallery",
    "/contact",
    "/partner-with-us",
    "/privacy-policy",
    "/terms-and-conditions",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date().toISOString(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));

  try {
    const { db } = await import("@/lib/db");
    
    const posts = await db.getBlogPosts();
    const postRoutes = posts
      .filter((post) => post.status === "Published")
      .map((post) => ({
        url: `${baseUrl}/blog/${post.slug}`,
        lastModified: new Date(post.publishedAt || post.createdAt).toISOString(),
        changeFrequency: "monthly" as const,
        priority: 0.6,
      }));

    const events = await db.getEvents();
    const eventRoutes = events.map((event) => ({
      url: `${baseUrl}/events/${event.slug}`,
      lastModified: new Date(event.createdAt).toISOString(),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    }));

    return [...routes, ...postRoutes, ...eventRoutes];
  } catch (err) {
    console.error("Sitemap dynamic generation failed", err);
    return routes;
  }
}
