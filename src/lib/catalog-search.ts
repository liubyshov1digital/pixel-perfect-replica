import { z } from "zod";
export const catalogSearch = z.object({
  status: z.string().optional(),
  brand: z.string().optional(),
  body: z.string().optional(),
  budget: z.string().optional(),
});
