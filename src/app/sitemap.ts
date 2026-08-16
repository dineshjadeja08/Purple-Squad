import type { MetadataRoute } from "next";
import { categories } from "@/data/categories";
import { servicePackages } from "@/data/services";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = (process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000").replace(/\/$/, "");
  const staticRoutes = ["", "/services", "/offers", "/reviews", "/about", "/contact", "/faq", "/help", "/privacy", "/terms", "/cancellation-policy"];
  return [
    ...staticRoutes.map((route) => ({ url: `${base}${route}`, lastModified: new Date() })),
    ...categories.map((category) => ({ url: `${base}/services/${category.slug}`, lastModified: new Date() })),
    ...servicePackages.map((service) => ({ url: `${base}/services/${service.categorySlug}/${service.slug}`, lastModified: new Date() })),
    { url: `${base}/chennai/ac-service`, lastModified: new Date() },
    { url: `${base}/tirupattur/ac-service`, lastModified: new Date() },
  ];
}
