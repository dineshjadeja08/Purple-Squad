import { createSupabaseServerClient } from "@/lib/supabase/server";
import { ProfileRepository } from "@/repositories/profile.repository";

export const profileService = {
  async getCurrentProfile() {
    const repository = new ProfileRepository(await createSupabaseServerClient());
    return repository.getCurrentProfile();
  },
  async updateCurrentProfile(input: { full_name?: string; email?: string | null; avatar_url?: string | null }) {
    const repository = new ProfileRepository(await createSupabaseServerClient());
    return repository.updateCurrentProfile(input);
  },
};
