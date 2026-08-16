"use server";

import { createSupabaseServerClient } from "@/lib/supabase/server";
import { OperationsRepository } from "@/repositories/operations.repository";

export async function assignTechnicianAction(input: { bookingId: string; technicianId: string }) {
  const repository = new OperationsRepository(await createSupabaseServerClient());
  const { data, error } = await repository.assignTechnician(input.bookingId, input.technicianId);
  if (error) return { ok: false, error: "Technician is not eligible for this booking." };
  return { ok: true, assignment: data };
}

export async function transitionTechnicianJobAction(input: { bookingId: string; nextStatus: string }) {
  const repository = new OperationsRepository(await createSupabaseServerClient());
  const { data, error } = await repository.transitionJob(input.bookingId, input.nextStatus);
  if (error) return { ok: false, error: "This job cannot move to that status." };
  return { ok: true, booking: data };
}
