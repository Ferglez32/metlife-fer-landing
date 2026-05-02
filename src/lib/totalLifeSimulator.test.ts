import { describe, expect, it } from "vitest";
import {
  accumulatedContributions,
  cashThroughCalendarYear10,
  cashValueAtYear,
  chartAccumulated,
  chartCashValue,
  CHART_MAX_POLICY_YEAR,
  computeTotalLifeSimulation,
  initialAnnualPremium,
  sumInsuredAfterYear10,
  sumInsuredAtYear,
} from "./totalLifeSimulator";

describe("totalLifeSimulator", () => {
  const monthly = 5000;
  const term = 10;

  it("años 1 y 2: valor en efectivo 0", () => {
    expect(cashValueAtYear(monthly, 1, term)).toBe(0);
    expect(cashValueAtYear(monthly, 2, term)).toBe(0);
  });

  it("año 10: 98,5% del pago acumulado (cierre año 10)", () => {
    const acc10 = accumulatedContributions(monthly, 10, term);
    expect(cashThroughCalendarYear10(monthly, 10, term)).toBe(Math.round(0.985 * acc10));
  });

  it("post último pago (plazo 10): +6,5% anual desde saldo año 10", () => {
    const v10 = cashThroughCalendarYear10(monthly, 10, term);
    expect(cashValueAtYear(monthly, 11, term)).toBe(Math.round(v10 * 1.065));
  });

  it("SA post año 10 crece 3,5% anual compuesto", () => {
    const SA10 = sumInsuredAtYear(monthly, 10);
    expect(sumInsuredAfterYear10(monthly, 11)).toBe(Math.round(SA10 * 1.035));
  });

  it("SA inicial = prima base × 26,38", () => {
    const A0 = initialAnnualPremium(monthly);
    expect(sumInsuredAtYear(monthly, 0)).toBe(Math.round(A0 * 26.38));
  });

  it("gráfico: 21 puntos hasta año 20; aportado plano desde año 11", () => {
    const r = computeTotalLifeSimulation(monthly, term);
    expect(r.chartData.length).toBe(CHART_MAX_POLICY_YEAR + 1);
    const a10 = r.chartData[10].Aportado;
    expect(r.chartData[11].Aportado).toBe(a10);
    expect(r.chartData[20].Aportado).toBe(a10);
  });

  it("gráfico: ahorro supera aportado poco después del año 10", () => {
    const r = computeTotalLifeSimulation(monthly, term);
    expect(r.chartData[11].Proyectado).toBeGreaterThan(r.chartData[11].Aportado);
  });

  it("longTerm: hitos año 15 y 20", () => {
    const r = computeTotalLifeSimulation(monthly, term);
    const v10 = cashThroughCalendarYear10(monthly, 10, term);
    expect(r.longTerm.frozenContributions).toBe(Math.round(accumulatedContributions(monthly, 10, term)));
    expect(r.longTerm.year15.ahorro).toBe(Math.round(v10 * Math.pow(1.065, 5)));
    expect(r.longTerm.year20.ahorro).toBe(Math.round(v10 * Math.pow(1.065, 10)));
  });

  it("chartAccumulated y chartCashValue para año 15", () => {
    expect(chartAccumulated(monthly, 15, term)).toBe(Math.round(accumulatedContributions(monthly, 10, term)));
    const v10 = cashThroughCalendarYear10(monthly, 10, term);
    expect(chartCashValue(monthly, 15, term)).toBe(Math.round(v10 * Math.pow(1.065, 5)));
  });
});
