import type { MetadataRoute } from "next";
import { categories } from "@/lib/products";

const siteUrl = "https://www.ceroliteindia.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/about",
    "/products",
    "/applications",
    "/gallery",
    "/certifications",
    "/faq",
    "/where-to-buy",
    "/contact",
  ].map((path) => ({
    url: `${siteUrl}${path}`,
    lastModified: new Date(),
  }));

  const categoryRoutes = categories.map((c) => ({
    url: `${siteUrl}/products/${c.slug}`,
    lastModified: new Date(),
  }));

  return [...staticRoutes, ...categoryRoutes];
}
