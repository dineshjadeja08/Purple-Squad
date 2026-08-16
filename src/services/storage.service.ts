import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { hasSupabaseBrowserEnv } from "@/lib/supabase/env";
import { StorageRepository } from "@/repositories/storage.repository";

const allowedMimeTypes = new Set(["image/jpeg", "image/png", "image/webp", "video/mp4"]);
const maxBytes = 15 * 1024 * 1024;

export const storageService = {
  validateAttachment(file: File) {
    if (!allowedMimeTypes.has(file.type)) return { ok: false, error: "Unsupported file type." };
    if (file.size > maxBytes) return { ok: false, error: "File is too large." };
    return { ok: true };
  },
  async uploadBookingAttachment(input: { customerId: string; bookingId: string; file: File }) {
    const validation = this.validateAttachment(input.file);
    if (!validation.ok) return { data: null, error: validation.error };
    if (!hasSupabaseBrowserEnv()) return { data: null, error: "Supabase storage is not configured." };
    const repository = new StorageRepository(createSupabaseBrowserClient());
    const result = await repository.uploadBookingAttachment({ ...input, pathId: crypto.randomUUID() });
    if (result.error) return { data: null, error: result.error.message };
    return { data: result.data, error: null };
  },
};
