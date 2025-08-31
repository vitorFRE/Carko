import { z } from "zod";

export const createCarSchema = z.object({
  make: z.string().min(1, "Marca é obrigatória"),
  model: z.string().min(1, "Modelo é obrigatório"),
  year: z
    .number()
    .min(1900)
    .max(new Date().getFullYear() + 1),
  color: z.string().min(1, "Cor é obrigatória"),
  price: z.number().positive().optional(),
  mileage: z.number().min(0).optional(),
  fuelType: z.enum(["gasolina", "diesel", "eletrico", "hibrido", "flex"]).optional(),
  transmission: z.enum(["manual", "automatico"]).optional(),
  description: z.string().max(500).optional(),
});

export const updateCarSchema = createCarSchema.partial();

export type CreateCarFormData = z.infer<typeof createCarSchema>;
export type UpdateCarFormData = z.infer<typeof updateCarSchema>;
