import { motion } from "framer-motion";
import { MetLifeInlineLogo } from "@/components/landing/HeroBrandLogos";
import { Ambulance, Stethoscope, Pill, Phone, Eye, Plane } from "lucide-react";

const benefits = [
  { icon: Ambulance, title: "Ambulancia 24/7", desc: "Traslado de emergencia sin costo a cualquier hora." },
  { icon: Stethoscope, title: "Asistencia Dental", desc: "Limpiezas, consultas y tratamientos preferenciales." },
  { icon: Pill, title: "Descuentos en Farmacia", desc: "Hasta 25% de descuento en farmacias afiliadas." },
  { icon: Phone, title: "Orientación Médica", desc: "Línea telefónica con médicos certificados 24/7." },
  { icon: Eye, title: "Asistencia Visual", desc: "Exámenes y descuentos en lentes y armazones." },
  { icon: Plane, title: "Cobertura Internacional", desc: "Asistencia en viajes dentro y fuera de México." },
];

export const Benefits = () => {
  return (
    <section id="beneficios" className="bg-background py-20 md:py-28">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto mb-14 max-w-2xl text-center"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary-light px-4 py-1.5 text-xs font-semibold text-primary-dark">
            Beneficios incluidos
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-5xl">
            Más que un seguro, una red de bienestar
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Servicios complementarios sin costo adicional con tu plan <MetLifeInlineLogo className="h-[1em] max-h-6" />.
          </p>
        </motion.div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((b, i) => {
            const Icon = b.icon;
            return (
              <motion.div
                key={b.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="group flex gap-4 rounded-2xl border border-border bg-gradient-card p-5 transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-soft"
              >
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-primary-light transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <Icon className="h-6 w-6 text-primary transition-colors group-hover:text-primary-foreground" />
                </div>
                <div>
                  <h3 className="font-bold text-foreground">{b.title}</h3>
                  <p className="mt-0.5 text-sm text-muted-foreground">{b.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
