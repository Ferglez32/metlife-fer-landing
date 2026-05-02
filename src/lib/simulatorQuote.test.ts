import { describe, expect, it } from "vitest";
import { estimateYearOneTotalPremium, getCalculatedAge } from "./simulatorQuote";

describe("estimateYearOneTotalPremium", () => {
  it("matches three real cotizador anchors within 1%", () => {
    const a = estimateYearOneTotalPremium(1_000_000, 30);
    const b = estimateYearOneTotalPremium(850_000, 33);
    const c = estimateYearOneTotalPremium(3_000_000, 38);
    expect(Math.abs(a - 40_210.15) / 40_210.15).toBeLessThan(0.01);
    expect(Math.abs(b - 37_228.57) / 37_228.57).toBeLessThan(0.01);
    expect(Math.abs(c - 134_326.44) / 134_326.44).toBeLessThan(0.01);
  });
});

describe("getCalculatedAge", () => {
  it("applies non-smoker discounts like the official examples", () => {
    expect(getCalculatedAge(35, "femenino", false)).toBe(30);
    expect(getCalculatedAge(35, "masculino", false)).toBe(33);
    expect(getCalculatedAge(40, "masculino", false)).toBe(38);
    expect(getCalculatedAge(35, "masculino", true)).toBe(35);
  });
});
