import { motion } from "framer-motion";
import { Shield, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { MetLifeInlineLogo } from "@/components/landing/HeroBrandLogos";

export const Header = () => {
  const link = buildWhatsAppLink(
    "Hola, vi tu sitio web y me gustaría más información sobre los planes de MetLife México."
  );
  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="sticky top-0 z-50 w-full border-b border-border/50 bg-background/85 backdrop-blur-lg"
    >
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <a href="#" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-hero shadow-soft">
            <Shield className="h-5 w-5 text-primary-foreground" />
          </div>
          <div className="leading-tight">
            <div className="flex items-center">
              <MetLifeInlineLogo className="h-6 max-w-[5.25rem] object-left sm:h-7 sm:max-w-[6rem]" />
            </div>
            <p className="text-[10px] font-medium text-muted-foreground">Agente Autorizado MX</p>
          </div>
        </a>
        <nav className="hidden items-center gap-8 md:flex">
          <a href="#simulador" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">
            Simulador
          </a>
          <a href="#productos" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">
            Productos
          </a>
          <a href="#beneficios" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">
            Beneficios
          </a>
        </nav>
        <Button asChild size="sm" className="bg-whatsapp hover:bg-whatsapp/90 text-whatsapp-foreground shadow-soft">
          <a href={link} target="_blank" rel="noopener noreferrer">
            <MessageCircle className="h-4 w-4" />
            <span className="hidden sm:inline">WhatsApp</span>
          </a>
        </Button>
      </div>
    </motion.header>
  );
};
