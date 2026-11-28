import { describe, expect, it } from "vitest";
import { calculateCommission } from "@/lib/local";

describe("Comisión del local", () => {
  it("calcula exactamente el 10% del consumo", () => {
    expect(calculateCommission(8400)).toBe(840);
    expect(calculateCommission(1284600)).toBe(128460);
  });
});
