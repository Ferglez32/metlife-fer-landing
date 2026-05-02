import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Calculator, TrendingUp, ShieldCheck, MessageCircle, PiggyBank, Target } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import { buildWhatsAppLink, formatCurrency, simulatorMessage } from "@/lib/whatsapp";
import { computeTotalLifeSimulation } from "@/lib/totalLifeSimulator";
import { MetLifeInlineLogo } from "@/components/landing/HeroBrandLogos";

const TERMS = [5, 10, 15, 20] as const;
const MIN_MONTHLY_AMOUNT = 3000;

export const Simulator = () => {
  const [name, setName] = useState("");
  const [age, setAge] = useState<number | "">(35);
  const [amountInput, setAmountInput] = useState("5000");
  const [term, setTerm] = useState<number>(10);
  const parsedAmount = Number(amountInput);
  const amount =
    Number.isFinite(parsedAmount) && parsedAmount >= MIN_MONTHLY_AMOUNT
      ? parsedAmount
      : MIN_MONTHLY_AMOUNT;
  const isBelowMinimum =
    amountInput !== "" && Number.isFinite(parsedAmount) && parsedAmount < MIN_MONTHLY_AMOUNT;

  const { totalContributed, projected, insured, chartData, longTerm } = useMemo(
    () => computeTotalLifeSimulation(amount, term),
    [amount, term]
  );

  const waLink = buildWhatsAppLink(
    simulatorMessage({ name, age, amount, term })
  );

  return (
    <section id="simulador" className="bg-background py-20 md:py-28">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto mb-12 max-w-2xl text-center"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary-light px-4 py-1.5 text-xs font-semibold text-primary-dark">
            <Calculator className="h-3.5 w-3.5" />
            Simulador Inteligente
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-5xl">
            Calcula el crecimiento de tu ahorro
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Ajusta los valores y mira en tiempo real cómo crece tu patrimonio.
          </p>
        </motion.div>

        <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-5">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="rounded-2xl border border-border bg-gradient-card p-6 shadow-soft lg:col-span-2"
          >
            <h3 className="mb-6 text-lg font-bold text-foreground">Tus datos</h3>
            <div className="space-y-5">
              <div>
                <Label htmlFor="sim-name" className="text-sm font-medium">
                  Nombre
                </Label>
                <Input
                  id="sim-name"
                  placeholder="Ej. María González"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-1.5"
                />
              </div>

              <div>
                <Label htmlFor="sim-age" className="text-sm font-medium">
                  Edad
                </Label>
                <Input
                  id="sim-age"
                  type="number"
                  min={18}
                  max={75}
                  value={age}
                  onChange={(e) => setAge(e.target.value === "" ? "" : Number(e.target.value))}
                  className="mt-1.5"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="sim-amount" className="text-sm font-medium">
                    Aportación mensual
                  </Label>
                  <span className="text-sm font-bold text-primary">{formatCurrency(amount)}</span>
                </div>
                <Input
                  id="sim-amount"
                  type="text"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  placeholder="Ej. 5000"
                  step={100}
                  value={amountInput}
                  onChange={(e) => {
                    const onlyDigits = e.target.value.replace(/\D/g, "");
                    setAmountInput(onlyDigits);
                  }}
                  onBlur={() => {
                    if (amountInput === "") {
                      setAmountInput(String(MIN_MONTHLY_AMOUNT));
                      return;
                    }

                    if (parsedAmount < MIN_MONTHLY_AMOUNT) {
                      setAmountInput(String(MIN_MONTHLY_AMOUNT));
                    }
                  }}
                  className="mt-1.5"
                />
                <p className="mt-1 text-xs text-muted-foreground">
                  El monto mensual mínimo es de {formatCurrency(MIN_MONTHLY_AMOUNT)}. Tu plan usa ese mínimo si
                  escribes una cantidad menor.
                </p>
                {isBelowMinimum ? (
                  <p className="mt-1 text-xs text-primary">
                    Para cuidar tu proyección, tomamos {formatCurrency(MIN_MONTHLY_AMOUNT)} como base.
                  </p>
                ) : null}
              </div>

              <div>
                <Label className="mb-2 block text-sm font-medium">Plazo</Label>
                <div className="grid grid-cols-4 gap-2">
                  {TERMS.map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setTerm(t)}
                      className={`rounded-lg border-2 py-2.5 text-sm font-bold transition-all ${
                        term === t
                          ? "border-primary bg-primary text-primary-foreground shadow-soft"
                          : "border-border bg-background text-muted-foreground hover:border-primary/50 hover:text-primary"
                      }`}
                    >
                      {t} años
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="rounded-2xl border border-border bg-background p-6 shadow-soft lg:col-span-3"
          >
            <div className="mb-6 grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-primary/20 bg-primary-light p-4">
                <div className="flex items-center gap-2 text-primary-dark">
                  <PiggyBank className="h-4 w-4" />
                  <p className="text-xs font-semibold uppercase tracking-wide">Ahorro Estimado</p>
                </div>
                <p className="mt-2 text-2xl font-bold text-primary-dark md:text-3xl">
                  {formatCurrency(projected)}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">Aportado: {formatCurrency(totalContributed)}</p>
              </div>
              <div className="rounded-xl border border-success/30 bg-success/10 p-4">
                <div className="flex items-center gap-2 text-success">
                  <Target className="h-4 w-4" />
                  <p className="text-xs font-semibold uppercase tracking-wide">Suma Asegurada</p>
                </div>
                <p className="mt-2 text-2xl font-bold text-foreground md:text-3xl">
                  {formatCurrency(insured)}
                </p>
                <p className="mt-1 flex items-center gap-1 text-xs text-success">
                  <TrendingUp className="h-3 w-3" /> Protección proyectada
                </p>
              </div>
            </div>

            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="gProj" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity={0.4} />
                      <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="gContrib" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="hsl(var(--muted-foreground))" stopOpacity={0.25} />
                      <stop offset="100%" stopColor="hsl(var(--muted-foreground))" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                  <XAxis dataKey="year" stroke="hsl(var(--muted-foreground))" fontSize={11} tickLine={false} axisLine={false} />
                  <YAxis
                    stroke="hsl(var(--muted-foreground))"
                    fontSize={11}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
                  />
                  <Tooltip
                    formatter={(v: number) => formatCurrency(v)}
                    contentStyle={{
                      borderRadius: 12,
                      border: "1px solid hsl(var(--border))",
                      background: "hsl(var(--background))",
                      fontSize: 12,
                    }}
                  />
                  <Area type="monotone" dataKey="Aportado" stroke="hsl(var(--muted-foreground))" strokeWidth={2} fill="url(#gContrib)" />
                  <Area type="monotone" dataKey="Proyectado" stroke="hsl(var(--primary))" strokeWidth={3} fill="url(#gProj)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            <div className="mt-6 space-y-4 rounded-xl border border-border bg-muted/20 p-4 md:p-5">
              <h4 className="text-sm font-bold tracking-tight text-foreground md:text-base">
                Rendimiento a largo plazo
              </h4>
              <p className="text-sm text-muted-foreground">
                Si dejas crecer tu dinero sin más aportaciones después del año 10:
              </p>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-lg border border-border bg-background p-4 shadow-sm">
                  <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Año 15</p>
                  <p className="mt-1 text-xl font-bold text-primary md:text-2xl">
                    {formatCurrency(longTerm.year15.ahorro)}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">Valor en efectivo ilustrativo</p>
                </div>
                <div className="rounded-lg border border-border bg-background p-4 shadow-sm">
                  <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Año 20</p>
                  <p className="mt-1 text-xl font-bold text-primary md:text-2xl">
                    {formatCurrency(longTerm.year20.ahorro)}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">Valor en efectivo ilustrativo</p>
                </div>
              </div>
              <p className="text-xs leading-relaxed text-muted-foreground">
                Tu protección sigue creciendo y tu ahorro genera rendimientos garantizados aunque ya no realices más
                aportaciones.
              </p>
            </div>

            <Button
              asChild
              size="lg"
              className="mt-6 w-full bg-whatsapp text-whatsapp-foreground hover:bg-whatsapp/90 shadow-soft"
            >
              <a href={waLink} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="h-5 w-5" />
                Obtener mi plan por WhatsApp
              </a>
            </Button>

            <p className="mt-4 flex items-start gap-2 text-xs text-muted-foreground">
              <ShieldCheck className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-primary" />
              Proyección ilustrativa basada en un modelo tipo vida permanente (pesos crecientes, pago en 10 años y
              primas alineadas al cotizador). Los montos mostrados se derivan de tu aportación y plazo; la cotización
              oficial solo la emite <MetLifeInlineLogo className="h-3.5 max-w-[4.5rem]" /> con el cotizador
              autorizado.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
