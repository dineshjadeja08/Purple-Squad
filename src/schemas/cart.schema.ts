import { z } from "zod";

export const cartLineSchema = z.object({
  serviceId: z.string().min(1),
  quantity: z.number().int().positive(),
});
