import { motion } from "framer-motion";
import { MessageCircle, Clock, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export const CTA = () => {
  const link = buildWhatsAppLink(
    "Hola, me gustaría agendar una asesoría personalizada sobre mis opciones de ahorro y protección con MetLife México."
  );
  return (
    <section className="bg-background py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl bg-gradient-hero p-10 text-center shadow-elegant md:p-16"
        >
          <div className="pointer-events-none absolute -top-20 -right-20 h-60 w-60 rounded-full bg-primary-foreground/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 -left-20 h-60 w-60 rounded-full bg-primary-foreground/10 blur-3xl" />

          <h2 className="relative text-3xl font-bold text-primary-foreground md:text-5xl">
            Habla con un asesor certificado
          </h2>
          <p className="relative mx-auto mt-4 max-w-2xl text-lg text-primary-foreground/90">
            Asesoría personalizada, sin compromiso y 100% por WhatsApp. Recibe tu cotización oficial en menos de 24 horas.
          </p>

          <Button
            asChild
            size="lg"
            className="relative mt-8 bg-background text-primary hover:bg-background/95 shadow-elegant"
          >
            <a href={link} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="h-5 w-5" />
              Empezar conversación
            </a>
          </Button>

          <div className="relative mt-8 flex flex-wrap items-center justify-center gap-6 text-sm text-primary-foreground/85">
            <span className="flex items-center gap-1.5"><Clock className="h-4 w-4" /> Respuesta en menos de 1 hora</span>
            <span className="flex items-center gap-1.5"><ShieldCheck className="h-4 w-4" /> 100% confidencial</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
