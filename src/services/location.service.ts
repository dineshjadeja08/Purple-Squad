import { cities } from "@/data/locations";
import { isExternallyHostedEnvironment } from "@/lib/env";
import { hasSupabaseBrowserEnv } from "@/lib/supabase/env";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { LocationRepository } from "@/repositories/location.repository";

export const locationService = {
  async getCities() {
    if (hasSupabaseBrowserEnv()) {
      const repository = new LocationRepository(await createSupabaseServerClient());
      const { data, error } = await repository.listCities();
      if (!error && data) return data.map((city) => ({ id: city.id, name: city.name, slug: city.slug, popularAreas: [] }));
      if (isExternallyHostedEnvironment()) throw new Error("Locations could not be loaded from Supabase.");
    }
    if (isExternallyHostedEnvironment()) throw new Error("Supabase is required for locations in staging and production.");
    return cities;
  },
};
