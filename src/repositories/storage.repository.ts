import type { SupabaseClient } from "@supabase/supabase-js";

const bucket = "booking-attachments";

export class StorageRepository {
  constructor(private supabase: SupabaseClient) {}

  async uploadBookingAttachment(input: { customerId: string; bookingId: string; file: File; pathId: string }) {
    const extension = input.file.name.split(".").pop()?.toLowerCase() ?? "bin";
    const storagePath = `${input.customerId}/${input.bookingId}/${input.pathId}.${extension}`;
    const upload = await this.supabase.storage.from(bucket).upload(storagePath, input.file, {
      contentType: input.file.type,
      upsert: false,
    });
    if (upload.error) return upload;
    return { data: { path: storagePath }, error: null };
  }

  async createSignedUrl(path: string, expiresIn = 300) {
    return this.supabase.storage.from(bucket).createSignedUrl(path, expiresIn);
  }
}
