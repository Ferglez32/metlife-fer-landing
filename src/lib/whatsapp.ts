/**
 * Número por defecto (México: 52 + 10 dígitos). Puede sobreescribirse con `window.__AGENT_WHATSAPP__` en `index.html`.
 */
const FALLBACK_AGENT_PHONE = "526644902990";

function resolveAgentPhone(): string {
  if (typeof window === "undefined") return FALLBACK_AGENT_PHONE;
  const raw = (window as unknown as { __AGENT_WHATSAPP__?: string }).__AGENT_WHATSAPP__;
  const digits = (raw ?? "").replace(/\D/g, "");
  return digits.length >= 10 ? digits : FALLBACK_AGENT_PHONE;
}

/** Compatibilidad; el enlace usa siempre `resolveAgentPhone()` al momento de generarse. */
export const AGENT_PHONE = FALLBACK_AGENT_PHONE;

export const formatCurrency = (n: number) =>
  new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "MXN",
    maximumFractionDigits: 0,
  }).format(n);

export const buildWhatsAppLink = (text: string) =>
  `https://wa.me/${resolveAgentPhone()}?text=${encodeURIComponent(text)}`;

export const simulatorMessage = (params: {
  name: string;
  age: number | string;
  amount: number;
  term: number;
}) => {
  const name = params.name?.trim() || "[Nombre]";
  const age = params.age || "[Edad]";
  return `Hola, soy ${name}. Tengo ${age} años y me interesa un plan de ahorro de ${formatCurrency(
    params.amount
  )} a ${params.term} años. ¿Me podrías dar la cotización oficial?`;
};

export const productMessage = (product: string) =>
  `Hola, me interesa conocer más sobre el plan ${product} de MetLife México. ¿Me podrías dar más información?`;
