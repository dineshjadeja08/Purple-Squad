"use server";

import { revalidatePath } from "next/cache";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { ProfileRepository } from "@/repositories/profile.repository";
import { updateProfileSchema } from "@/schemas/server.schema";

export async function updateProfileAction(input: unknown) {
  const parsed = updateProfileSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid profile details" };
  const repository = new ProfileRepository(await createSupabaseServerClient());
  const { data, error } = await repository.updateCurrentProfile({
    full_name: parsed.data.name,
    email: parsed.data.email || null,
  });
  if (error) return { ok: false, error: "Could not save profile." };
  revalidatePath("/account/profile");
  return { ok: true, profile: data };
}
