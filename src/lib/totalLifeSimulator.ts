/**
 * Métricas ilustrativas alineadas a tabla MetLife TotalLife (referencia interna).
 * Gráfico hasta año 20: aportado plano desde año 11; ahorro 6,5% compuesto desde V(cierre año 10).
 */

const PREMIUM_COMPOUND = 0.05;
const SA_INITIAL_FACTOR = 26.38;
const SA_POST_YEAR10 = 0.035;
const CASH_EQUILIBRIUM_FACTOR = 0.985;
const POST_TERM_GROWTH = 0.065;
const EQUILIBRIUM_YEAR = 10;

/** Eje X del gráfico: año 0 … año 20. */
export const CHART_MAX_POLICY_YEAR = 20;

export function initialAnnualPremium(monthly: number): number {
  return monthly * 12;
}

export function annualPremium(monthly: number, policyYear: number, paymentTerm: number): number {
  if (policyYear < 1 || policyYear > paymentTerm) return 0;
  const A0 = initialAnnualPremium(monthly);
  return A0 * Math.pow(1 + PREMIUM_COMPOUND, policyYear - 1);
}

export function accumulatedContributions(monthly: number, policyYear: number, paymentTerm: number): number {
  if (policyYear <= 0) return 0;
  const n = Math.min(policyYear, paymentTerm);
  const A0 = initialAnnualPremium(monthly);
  if (n <= 0) return 0;
  return (A0 * (Math.pow(1 + PREMIUM_COMPOUND, n) - 1)) / PREMIUM_COMPOUND;
}

export function sumInsuredAtYear(monthly: number, policyYear: number): number {
  const SA0 = initialAnnualPremium(monthly) * SA_INITIAL_FACTOR;
  if (policyYear <= 0) return Math.round(SA0);
  return Math.round(SA0 * Math.pow(1 + PREMIUM_COMPOUND, policyYear));
}

/** SA a partir del cierre del año 10: +3,5% compuesto sobre la SA del año 10. */
export function sumInsuredAfterYear10(monthly: number, policyYear: number): number {
  if (policyYear <= 10) return sumInsuredAtYear(monthly, policyYear);
  const SA10 = sumInsuredAtYear(monthly, 10);
  return Math.round(SA10 * Math.pow(1 + SA_POST_YEAR10, policyYear - 10));
}

const accAt = (monthly: number, y: number, paymentTerm: number) =>
  accumulatedContributions(monthly, y, paymentTerm);

/**
 * Valor en efectivo hasta el cierre del año calendario 10 (fase de acumulación / equilibrio).
 * Años 1–2: 0. Años 3..M: factor lineal hasta 0,985×acumulado(M). Años M+1..10: 0,985×acumulado(10).
 */
export function cashThroughCalendarYear10(
  monthly: number,
  policyYear: number,
  paymentTerm: number
): number {
  if (policyYear <= 0 || policyYear <= 2) return 0;
  if (paymentTerm <= 2) return 0;

  const M = Math.min(EQUILIBRIUM_YEAR, paymentTerm);

  if (policyYear <= M) {
    const denom = M - 2;
    return Math.round((accAt(monthly, policyYear, paymentTerm) * CASH_EQUILIBRIUM_FACTOR * (policyYear - 2)) / denom);
  }

  if (policyYear <= EQUILIBRIUM_YEAR) {
    return Math.round(CASH_EQUILIBRIUM_FACTOR * accAt(monthly, EQUILIBRIUM_YEAR, paymentTerm));
  }

  return Math.round(CASH_EQUILIBRIUM_FACTOR * accAt(monthly, EQUILIBRIUM_YEAR, paymentTerm));
}

/** Valor en efectivo solo durante el plazo de pago (sin años posteriores al último pago). */
function cashDuringPaymentOnly(monthly: number, policyYear: number, paymentTerm: number): number {
  if (policyYear <= 0 || policyYear <= 2) return 0;
  if (paymentTerm <= 2) return 0;
  if (policyYear > EQUILIBRIUM_YEAR && policyYear <= paymentTerm) {
    return Math.round(CASH_EQUILIBRIUM_FACTOR * accAt(monthly, policyYear, paymentTerm));
  }
  return cashThroughCalendarYear10(monthly, policyYear, paymentTerm);
}

/**
 * Valor en efectivo al cierre del año de póliza (tarjetas / cierre de plazo).
 * Tras el último año de pago: compuesto 6,5% anual sobre el saldo al cierre del plazo.
 */
export function cashValueAtYear(monthly: number, policyYear: number, paymentTerm: number): number {
  if (policyYear <= 0 || policyYear <= 2) return 0;
  if (paymentTerm <= 2) return 0;

  if (policyYear > paymentTerm) {
    const vEnd = cashDuringPaymentOnly(monthly, paymentTerm, paymentTerm);
    return Math.round(vEnd * Math.pow(1 + POST_TERM_GROWTH, policyYear - paymentTerm));
  }

  return cashDuringPaymentOnly(monthly, policyYear, paymentTerm);
}

export function chartAccumulated(monthly: number, policyYear: number, paymentTerm: number): number {
  if (policyYear <= 0) return 0;
  if (policyYear <= EQUILIBRIUM_YEAR) {
    return Math.round(accumulatedContributions(monthly, policyYear, paymentTerm));
  }
  return Math.round(accumulatedContributions(monthly, EQUILIBRIUM_YEAR, paymentTerm));
}

export function chartCashValue(monthly: number, policyYear: number, paymentTerm: number): number {
  if (policyYear <= 0) return 0;
  if (policyYear <= 2) return 0;
  if (policyYear <= EQUILIBRIUM_YEAR) {
    return cashThroughCalendarYear10(monthly, policyYear, paymentTerm);
  }
  const v10 = cashThroughCalendarYear10(monthly, EQUILIBRIUM_YEAR, paymentTerm);
  return Math.round(v10 * Math.pow(1 + POST_TERM_GROWTH, policyYear - EQUILIBRIUM_YEAR));
}

export type TotalLifeChartPoint = { year: string; Aportado: number; Proyectado: number };

export type LongTermMilestones = {
  frozenContributions: number;
  year15: { ahorro: number };
  year20: { ahorro: number };
};

function buildChartData(monthly: number, paymentTerm: number): TotalLifeChartPoint[] {
  const points: TotalLifeChartPoint[] = [{ year: "Año 0", Aportado: 0, Proyectado: 0 }];
  for (let y = 1; y <= CHART_MAX_POLICY_YEAR; y++) {
    points.push({
      year: `Año ${y}`,
      Aportado: chartAccumulated(monthly, y, paymentTerm),
      Proyectado: chartCashValue(monthly, y, paymentTerm),
    });
  }
  return points;
}

function buildLongTermMilestones(monthly: number, paymentTerm: number): LongTermMilestones {
  const frozen = Math.round(accumulatedContributions(monthly, EQUILIBRIUM_YEAR, paymentTerm));
  const v10 = cashThroughCalendarYear10(monthly, EQUILIBRIUM_YEAR, paymentTerm);
  const post = (y: number) => Math.round(v10 * Math.pow(1 + POST_TERM_GROWTH, y - EQUILIBRIUM_YEAR));
  return {
    frozenContributions: frozen,
    year15: { ahorro: post(15) },
    year20: { ahorro: post(20) },
  };
}

export function computeTotalLifeSimulation(monthly: number, paymentTerm: number): {
  chartData: TotalLifeChartPoint[];
  totalContributed: number;
  projected: number;
  insured: number;
  longTerm: LongTermMilestones;
} {
  const accEnd = Math.round(accumulatedContributions(monthly, paymentTerm, paymentTerm));

  return {
    chartData: buildChartData(monthly, paymentTerm),
    totalContributed: accEnd,
    projected: cashValueAtYear(monthly, paymentTerm, paymentTerm),
    insured: sumInsuredAtYear(monthly, paymentTerm),
    longTerm: buildLongTermMilestones(monthly, paymentTerm),
  };
}
