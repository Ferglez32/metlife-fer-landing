import { Shield } from "lucide-react";
import { MetLifeInlineLogo } from "@/components/landing/HeroBrandLogos";

export const Footer = () => {
  return (
    <footer className="border-t border-border bg-muted/30 py-10">
      <div className="container mx-auto flex flex-col items-center gap-4 px-4 text-center">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-hero">
            <Shield className="h-4 w-4 text-primary-foreground" />
          </div>
          <span className="inline-flex flex-wrap items-center justify-center gap-x-1.5 text-sm font-bold text-primary">
            <MetLifeInlineLogo className="h-5 max-w-[5rem] sm:h-6" />
            <span>México · Agente Autorizado</span>
          </span>
        </div>
        <p className="max-w-2xl text-xs text-muted-foreground">
          Este sitio es operado por un agente autorizado de <MetLifeInlineLogo className="h-3.5 max-w-[4.25rem]" />{" "}
          México. Las proyecciones aquí mostradas son ilustrativas y no representan una cotización oficial. Para una
          cotización formal, se utiliza el cotizador oficial de{" "}
          <MetLifeInlineLogo className="h-3.5 max-w-[4.25rem]" decorative />.
        </p>
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
};
