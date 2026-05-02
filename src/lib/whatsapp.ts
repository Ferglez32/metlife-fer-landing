// Update this number to the agent's WhatsApp (international format, no +)
export const AGENT_PHONE = "525555555555";

export const formatCurrency = (n: number) =>
  new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "MXN",
    maximumFractionDigits: 0,
  }).format(n);

export const buildWhatsAppLink = (text: string) =>
  `https://wa.me/${AGENT_PHONE}?text=${encodeURIComponent(text)}`;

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
