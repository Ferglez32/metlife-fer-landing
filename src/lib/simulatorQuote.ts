import { addYears, format } from "date-fns";
import { es } from "date-fns/locale";

/** Plazo de pago y crecimiento de prima / suma asegurada como en cotizaciones tipo pesos crecientes. */
export const PAYMENT_TERM_YEARS = 10;
export const PREMIUM_ANNUAL_GROWTH = 0.05;
/** Incremento anual de la suma asegurada: 5% del capital inicial cada año (hasta tope). */
export const SUM_INCREASE_OF_INITIAL = 0.05;
export const SUM_INSURED_CAP_MULTIPLIER = 2.5;

export const MIN_SUM_INSURED = 250_000;
export const MAX_SUM_INSURED = 15_000_000;
export const DEFAULT_SUM_INSURED = 850_000;

export type Gender = "masculino" | "femenino";

export function getCalculatedAge(age: number, gender: Gender, smoker: boolean): number {
  if (!Number.isFinite(age)) return 18;
  const a = Math.round(Math.min(75, Math.max(18, age)));
  if (smoker) return a;
  const discount = gender === "femenino" ? 5 : 2;
  return Math.round(Math.min(75, Math.max(18, a - discount)));
}

/**
 * Prima anual año 1 (total con riders, sin ET con costo).
 * Coeficientes ajustados a tres ejemplos del cotizador real (850k / 1M / 3M).
 */
export function estimateYearOneTotalPremium(sumInsured: number, calculatedAge: number): number {
  const sumM = sumInsured / 1_000_000;
  const rawRate = 0.009_565 + 0.001_091 * calculatedAge - 0.002_085 * sumM;
  const rate = Math.max(0.021, rawRate);
  return Math.round(sumInsured * rate * 100) / 100;
}

export type CoverageRow = {
  key: string;
  label: string;
  sumLabel: string;
  premium: number | null;
};

const R_EP = 173.57 / 37228.567;
const R_PASI = 1632 / 37228.567;
const R_GF = 171 / 37228.567;

export function buildCoverageRows(totalYear1: number, basicSumInsured: number): CoverageRow[] {
  const T = totalYear1;
  const ep = Math.round(T * R_EP * 100) / 100;
  const pasi = Math.round(T * R_PASI * 100) / 100;
  const gf = Math.round(T * R_GF * 100) / 100;
  const basic = Math.round((T - ep - pasi - gf) * 100) / 100;

  const int = (n: number) =>
    new Intl.NumberFormat("es-MX", { maximumFractionDigits: 0 }).format(Math.round(n));

  return [
    { key: "basic", label: "Cobertura básica", sumLabel: int(basicSumInsured), premium: basic },
    {
      key: "ep",
      label: "Exención de pago de primas por invalidez (EP)",
      sumLabel: "Cubierto",
      premium: ep,
    },
    {
      key: "pasi",
      label: "Pago anticipado de suma asegurada por invalidez (PASI)",
      sumLabel: int(basicSumInsured),
      premium: pasi,
    },
    { key: "gf", label: "Gastos funerarios (GF)", sumLabel: int(100_000), premium: gf },
    { key: "et", label: "Enfermedad terminal (ET)", sumLabel: "Cubierto", premium: null },
  ];
}

export type GuaranteeRow = {
  year: number;
  annualPayment: number;
  accumulated: number;
  sumInsured: number;
  cashValue: number;
  paidUpInsurance: number;
  extendedDate: string;
};

function roundCurrency(n: number): number {
  return Math.round(n);
}

/** Pagos años 1–10 con ~5% de incremento anual. */
export function buildAnnualPaymentSchedule(year1Total: number, years: number = PAYMENT_TERM_YEARS): number[] {
  return Array.from({ length: years }, (_, i) =>
    roundCurrency(year1Total * Math.pow(1 + PREMIUM_ANNUAL_GROWTH, i))
  );
}

function sumInsuredAtYear(initial: number, year: number): number {
  const step = initial * SUM_INCREASE_OF_INITIAL;
  const cap = initial * SUM_INSURED_CAP_MULTIPLIER;
  return Math.min(cap, Math.round(initial + (year - 1) * step));
}

function extendedDateLabel(policyYear: number): string {
  if (policyYear >= PAYMENT_TERM_YEARS) {
    return format(new Date(2091, 4, 1), "dd/MMM/yyyy", { locale: es });
  }
  return format(addYears(new Date(), 38 + policyYear), "dd/MMM/yyyy", { locale: es });
}

export function buildGuaranteedProjection(params: {
  initialSumInsured: number;
  year1TotalPremium: number;
  calculatedAge: number;
  projectionYears?: number;
}): { rows: GuaranteeRow[]; paymentSchedule: number[]; accumulatedAtEndOfPay: number } {
  const projectionYears = params.projectionYears ?? 55;
  const schedule = buildAnnualPaymentSchedule(params.year1TotalPremium);
  const accEndPay = schedule.reduce((a, b) => a + b, 0);
  const cash10Ratio =
    0.96 +
    0.04 * Math.min(1, Math.max(0, (params.calculatedAge - 30) / 10)) +
    0.08 * Math.min(1, params.initialSumInsured / 3_000_000);
  const cashAtYear10 = roundCurrency(accEndPay * cash10Ratio);

  const rows: GuaranteeRow[] = [];
  let accumulated = 0;

  for (let y = 1; y <= projectionYears; y++) {
    const pay = y <= PAYMENT_TERM_YEARS ? schedule[y - 1] ?? 0 : 0;
    if (y <= PAYMENT_TERM_YEARS) {
      accumulated += pay;
    }

    const sum = sumInsuredAtYear(params.initialSumInsured, y);

    let cashValue = 0;
    if (y > 2) {
      if (y <= PAYMENT_TERM_YEARS) {
        cashValue = roundCurrency(cashAtYear10 * ((y - 2) / (PAYMENT_TERM_YEARS - 2)));
      } else {
        const endTarget = sum * 0.89;
        const t = Math.min(1, (y - PAYMENT_TERM_YEARS) / (projectionYears - PAYMENT_TERM_YEARS));
        cashValue = roundCurrency(cashAtYear10 + (endTarget - cashAtYear10) * t);
      }
    }

    let paidUpInsurance = 0;
    if (y > 2) {
      if (y <= PAYMENT_TERM_YEARS) {
        paidUpInsurance = roundCurrency(sum * ((y - 2) / (PAYMENT_TERM_YEARS - 2)));
      } else {
        paidUpInsurance = sum;
      }
    }

    rows.push({
      year: y,
      annualPayment: pay,
      accumulated,
      sumInsured: sum,
      cashValue,
      paidUpInsurance,
      extendedDate: extendedDateLabel(y),
    });
  }

  return { rows, paymentSchedule: schedule, accumulatedAtEndOfPay: accEndPay };
}

export function formatPremiumDetail(n: number): string {
  return new Intl.NumberFormat("es-MX", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(n);
}
