import { describe, expect, it } from "vitest";
import { matchesCar } from "@/lib/catalog-search";

const bmw = { name: "BMW M4 Competition", year: 2022, price: 48900, status: "У наявності", type: "Купе", mileage: 38000, fuel: "Бензин" };

describe("car parameter matching", () => {
  it("combines all chosen parameters", () => {
    expect(matchesCar(bmw, { brand: "BMW", model: bmw.name, year: "2022", body: "Купе", budget: "До $50 000", mileage: "До 40 000 км", fuel: "Бензин", status: "У наявності" })).toBe(true);
  });
  it.each([
    { brand: "Audi" }, { model: "Tesla Model 3 Long Range" }, { year: "2021" },
    { body: "Седан" }, { budget: "До $30 000" }, { fuel: "Електро" }, { status: "У дорозі" },
  ])("rejects a mismatched parameter %j", (filters) => expect(matchesCar(bmw, filters)).toBe(false));
  it("enforces mileage including the boundary", () => {
    expect(matchesCar({ ...bmw, mileage: 40000 }, { mileage: "До 40 000 км" })).toBe(true);
    expect(matchesCar({ ...bmw, mileage: 40001 }, { mileage: "До 40 000 км" })).toBe(false);
  });
  it("reset accepts every car", () => expect(matchesCar(bmw, {})).toBe(true));
});