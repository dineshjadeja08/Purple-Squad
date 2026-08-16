import type { SupabaseClient } from "@supabase/supabase-js";

type ServicePackageRow = { id: string };
type ServiceWithPackages = { service_packages: ServicePackageRow[] };
type AreaPriceRow = { package_id: string };

export class ServiceRepository {
  constructor(private supabase: SupabaseClient) {}

  async listCategories() {
    return this.supabase.from("service_categories").select("*").order("sort_order");
  }

  async listPackagesByCategory(categorySlug: string, serviceAreaId?: string) {
    const query = this.supabase
      .from("services")
      .select("*, service_categories!inner(slug), service_packages(*, service_package_inclusions(*), service_package_exclusions(*), service_package_steps(*))")
      .eq("service_categories.slug", categorySlug)
      .eq("is_active", true)
      .order("sort_order");

    const result = await query;
    if (!serviceAreaId || result.error) return result;

    const services = result.data as ServiceWithPackages[];
    const packageIds = services.flatMap((service) => service.service_packages.map((pkg: ServicePackageRow) => pkg.id));
    const areaPrices = await this.supabase.from("service_area_packages").select("*").eq("service_area_id", serviceAreaId).in("package_id", packageIds).eq("is_available", true);
    if (areaPrices.error) return result;
    const available = new Set((areaPrices.data as AreaPriceRow[]).map((row) => row.package_id));
    return { ...result, data: services.map((service) => ({ ...service, service_packages: service.service_packages.filter((pkg: ServicePackageRow) => available.has(pkg.id)) })) };
  }
}
