"use server";

import { createSupabaseServerClient } from "@/lib/supabase/server";
import { SupportRepository } from "@/repositories/support.repository";
import { supportTicketSchema } from "@/schemas/server.schema";

export async function createSupportTicketAction(input: unknown) {
  const parsed = supportTicketSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid support request." };
  const repository = new SupportRepository(await createSupabaseServerClient());
  const { data, error } = await repository.create(parsed.data);
  if (error) return { ok: false, error: "Could not create support ticket." };
  return { ok: true, ticket: data };
}
