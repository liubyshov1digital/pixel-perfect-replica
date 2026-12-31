import { z } from "zod";
export const catalogSearch = z.object({
  status: z.string().optional(),
  brand: z.string().optional(),
  body: z.string().optional(),
  budget: z.string().optional(),
  model: z.string().optional(),
  year: z.string().optional(),
  mileage: z.string().optional(),
  fuel: z.string().optional(),
});

export function matchesCar(
  car: { name: string; year: number; price: number; status: string; type: string; mileage: number; fuel: string },
  filters: { status?: string; brand?: string; body?: string; budget?: string; model?: string; year?: string; mileage?: string; fuel?: string },
) {
  const budgets: Record<string, number> = { "До $25 000": 25000, "До $30 000": 30000, "До $50 000": 50000 };
  return (!filters.status || filters.status === "Усі автомобілі" || car.status === filters.status)
    && (!filters.brand || filters.brand === "Усі марки" || car.name.startsWith(filters.brand + " "))
    && (!filters.body || filters.body === "Будь-який кузов" || car.type === filters.body)
    && (car.price <= (budgets[filters.budget ?? ""] ?? Infinity))
    && (!filters.model || filters.model === "Усі моделі" || car.name === filters.model)
    && (!filters.year || filters.year === "Будь-який рік" || car.year === Number(filters.year))
    && (!filters.mileage || filters.mileage === "Будь-який пробіг" || car.mileage <= (filters.mileage === "До 40 000 км" ? 40000 : 60000))
    && (!filters.fuel || filters.fuel === "Будь-яке паливо" || car.fuel === filters.fuel);
}
