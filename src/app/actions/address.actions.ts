"use server";

import { revalidatePath } from "next/cache";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { AddressRepository } from "@/repositories/address.repository";
import { createAddressSchema, updateAddressSchema } from "@/schemas/server.schema";
import type { Address } from "@/types";

export async function createAddressAction(input: unknown) {
  const parsed = createAddressSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid address" };
  const supabase = await createSupabaseServerClient();
  const { data: userData } = await supabase.auth.getUser();
  if (!userData.user) return { ok: false, error: "Please login to save an address." };
  const repository = new AddressRepository(supabase);
  const { data, error } = await repository.create(userData.user.id, { ...parsed.data, id: "new" } as Address);
  if (error) return { ok: false, error: "Could not save address." };
  revalidatePath("/account/addresses");
  return { ok: true, address: data };
}

export async function updateAddressAction(input: unknown) {
  const parsed = updateAddressSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid address" };
  const repository = new AddressRepository(await createSupabaseServerClient());
  const { data, error } = await repository.update(parsed.data as Address);
  if (error) return { ok: false, error: "Could not update address." };
  revalidatePath("/account/addresses");
  return { ok: true, address: data };
}

export async function deleteAddressAction(id: string) {
  const repository = new AddressRepository(await createSupabaseServerClient());
  const { error } = await repository.remove(id);
  if (error) return { ok: false, error: "Could not delete address." };
  revalidatePath("/account/addresses");
  return { ok: true };
}
