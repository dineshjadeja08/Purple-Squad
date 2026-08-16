import { servicePackages } from "@/data/services";
import { serviceCatalogService } from "@/services/service-catalog.service";

export const servicesService = {
  async getCategories() {
    return serviceCatalogService.getCategories();
  },
  async getServicesByCategory(categorySlug: string) {
    return serviceCatalogService.getPackagesByCategory(categorySlug);
  },
  async getServiceBySlug(slug: string) {
    return servicePackages.find((service) => service.slug === slug) ?? null;
  },
  async search(query: string) {
    const term = query.trim().toLowerCase();
    if (!term) return [];
    return servicePackages.filter((service) =>
      [service.name, service.shortDescription, service.categorySlug, ...service.keywords]
        .join(" ")
        .toLowerCase()
        .includes(term),
    );
  },
};
