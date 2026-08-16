import { categories as mockCategories } from "@/data/categories";
import { servicePackages as mockPackages } from "@/data/services";
import { isExternallyHostedEnvironment } from "@/lib/env";
import { hasSupabaseBrowserEnv } from "@/lib/supabase/env";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { ServiceRepository } from "@/repositories/service.repository";
import type { Category, ServicePackage } from "@/types";

type PackageDetailRow = {
  id: string;
  slug: string;
  name: string;
  short_description: string | null;
  description: string | null;
  base_price_paise: number;
  discounted_price_paise: number | null;
  duration_minutes: number;
  warranty_days: number;
  is_popular: boolean;
  service_package_inclusions: Array<{ text: string }>;
  service_package_exclusions: Array<{ text: string }>;
  service_package_steps: Array<{ title: string }>;
};

type ServiceDetailRow = {
  name: string;
  slug: string;
  short_description: string | null;
  description: string | null;
  thumbnail_url: string | null;
  service_packages: PackageDetailRow[];
};

export const serviceCatalogService = {
  async getCategories(): Promise<Category[]> {
    if (!hasSupabaseBrowserEnv()) {
      if (isExternallyHostedEnvironment()) throw new Error("Supabase is required for service catalog in staging and production.");
      return mockCategories;
    }
    const repository = new ServiceRepository(await createSupabaseServerClient());
    const { data, error } = await repository.listCategories();
    if (error || !data || data.length === 0) {
      if (isExternallyHostedEnvironment()) throw new Error("Service catalog could not be loaded from Supabase.");
      return mockCategories;
    }
    return data.map((row) => ({
      id: row.id,
      slug: row.slug,
      name: row.name,
      description: row.description ?? "",
      icon: row.icon ?? "Sparkles",
      status: row.is_active ? "active" : "coming-soon",
    }));
  },
  async getPackagesByCategory(categorySlug: string): Promise<ServicePackage[]> {
    if (!hasSupabaseBrowserEnv()) {
      if (isExternallyHostedEnvironment()) throw new Error("Supabase is required for service packages in staging and production.");
      return mockPackages.filter((service) => service.categorySlug === categorySlug);
    }
    const repository = new ServiceRepository(await createSupabaseServerClient());
    const { data, error } = await repository.listPackagesByCategory(categorySlug);
    if (error || !data || data.length === 0) {
      if (isExternallyHostedEnvironment()) throw new Error("Service packages could not be loaded from Supabase.");
      return mockPackages.filter((service) => service.categorySlug === categorySlug);
    }
    return (data as ServiceDetailRow[]).flatMap((service) =>
      service.service_packages.map((pkg: PackageDetailRow) => ({
        id: pkg.id,
        slug: pkg.slug,
        name: service.name === pkg.name ? service.name : `${service.name}`,
        categorySlug,
        shortDescription: pkg.short_description ?? service.short_description ?? "",
        description: pkg.description ?? service.description ?? "",
        price: Math.round(pkg.base_price_paise / 100),
        discountedPrice: pkg.discounted_price_paise ? Math.round(pkg.discounted_price_paise / 100) : undefined,
        rating: 4.8,
        reviewCount: 0,
        duration: `${pkg.duration_minutes} mins`,
        thumbnail: service.thumbnail_url ?? "/window.svg",
        images: [service.thumbnail_url ?? "/window.svg"],
        popular: pkg.is_popular,
        benefits: [],
        included: pkg.service_package_inclusions.map((item: { text: string }) => item.text),
        excluded: pkg.service_package_exclusions.map((item: { text: string }) => item.text),
        process: pkg.service_package_steps.map((item: { title: string }) => item.title),
        warranty: pkg.warranty_days ? `${pkg.warranty_days}-day service warranty.` : "Warranty details available at booking.",
        locations: [],
        keywords: [service.name, pkg.name, service.slug, pkg.slug],
      })),
    );
  },
};
