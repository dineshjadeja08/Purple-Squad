import { z } from "zod";

export const locationSearchSchema = z.object({
  query: z.string().trim().min(1).max(80),
});
