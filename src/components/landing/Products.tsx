import { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";
import {
  Landmark,
  Sparkles,
  HeartPulse,
  Check,
  MessageCircle,
  ChevronLeft,
  ChevronRight,
  ChevronsLeftRight,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { buildWhatsAppLink, productMessage } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";
import { MetLifeInlineLogo } from "@/components/landing/HeroBrandLogos";

type Product = {
  name: string;
  icon: LucideIcon;
  tagline: string;
  description: string;
  features: string[];
  featured: boolean;
};

const products: Product[] = [
  {
    name: "Total Life",
    icon: Landmark,
    tagline: "Patrimonio que trasciende",
    description: "Ahorro de largo plazo enfocado en construir un legado sólido para tu familia.",
    features: [
      "Protección de por vida",
      "Crecimiento garantizado",
      "Herencia libre de impuestos",
      "Valor de rescate creciente",
    ],
    featured: false,
  },
  {
    name: "MetaLife",
    icon: Sparkles,
    tagline: "Ahorro flexible + beneficios",
    description: "Combina ahorro flexible con asistencia médica y beneficios desde el día uno.",
    features: [
      "Aportaciones flexibles",
      "Asistencia médica incluida",
      "Liquidez anticipada",
      "Beneficios inmediatos",
    ],
    featured: true,
  },
  {
    name: "SGMM",
    icon: HeartPulse,
    tagline: "Gastos Médicos Mayores",
    description: "Protección integral contra hospitalización, cirugías y tratamientos costosos.",
    features: [
      "Cobertura nacional e internacional",
      "Red de hospitales premium",
      "Sin tope en suma asegurada",
      "Atención 24/7",
    ],
    featured: false,
  },
];

function ProductCard({ product: p, className }: { product: Product; className?: string }) {
  const Icon = p.icon;
  const link = buildWhatsAppLink(productMessage(p.name));

  return (
    <div
      className={cn(
        "relative flex h-full flex-col rounded-2xl border p-7 shadow-sm transition-all md:hover:-translate-y-1 md:hover:shadow-elegant",
        p.featured
          ? "border-primary bg-gradient-hero text-primary-foreground shadow-elegant"
          : "border-border bg-background",
        className
      )}
    >
      {p.featured && (
        <div className="-mt-0.5 mb-4 flex shrink-0 justify-center sm:mb-5">
          <span className="rounded-full bg-foreground px-3 py-1.5 text-center text-[10px] font-bold uppercase leading-tight tracking-wider text-background shadow-sm ring-1 ring-black/10">
            Más popular
          </span>
        </div>
      )}
      <div
        className={cn(
          "mb-5 flex h-12 w-12 items-center justify-center rounded-xl",
          p.featured ? "bg-primary-foreground/15" : "bg-primary-light"
        )}
      >
        <Icon className={cn("h-6 w-6", p.featured ? "text-primary-foreground" : "text-primary")} />
      </div>
      <h3 className="text-2xl font-bold">{p.name}</h3>
      <p className={cn("mt-1 text-sm font-medium", p.featured ? "text-primary-foreground/80" : "text-primary")}>
        {p.tagline}
      </p>
      <p className={cn("mt-3 text-sm", p.featured ? "text-primary-foreground/90" : "text-muted-foreground")}>
        {p.description}
      </p>

      <ul className="mt-6 flex-1 space-y-2.5">
        {p.features.map((f) => (
          <li key={f} className="flex items-start gap-2 text-sm">
            <Check
              className={cn("mt-0.5 h-4 w-4 flex-shrink-0", p.featured ? "text-primary-foreground" : "text-success")}
            />
            <span className={p.featured ? "text-primary-foreground/95" : "text-foreground"}>{f}</span>
          </li>
        ))}
      </ul>

      <Button
        asChild
        className={cn(
          "mt-7 w-full",
          p.featured
            ? "bg-background text-primary hover:bg-background/90"
            : "bg-primary text-primary-foreground hover:bg-primary-dark"
        )}
      >
        <a href={link} target="_blank" rel="noopener noreferrer">
          <MessageCircle className="h-4 w-4" />
          Solicitar información
        </a>
      </Button>
    </div>
  );
}

function ProductsCarouselMobile() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "center",
    loop: true,
    skipSnaps: false,
    dragFree: false,
  });
  const [selected, setSelected] = useState(0);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelected(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi, onSelect]);

  const scrollTo = (i: number) => emblaApi?.scrollTo(i);
  const scrollPrev = () => emblaApi?.scrollPrev();
  const scrollNext = () => emblaApi?.scrollNext();

  return (
    <div className="md:hidden">
      <p className="mb-3 flex items-center justify-center gap-2 px-2 text-center text-xs font-medium leading-snug text-muted-foreground">
        <ChevronsLeftRight className="h-4 w-4 shrink-0 text-primary" aria-hidden />
        <span>
          Hay <strong className="text-foreground">3 planes</strong>. Desliza el dedo o usa las flechas para ver
          cada uno.
        </span>
      </p>

      <div className="-mx-4 overflow-hidden px-1" ref={emblaRef}>
        <div className="flex touch-pan-x items-stretch pl-2">
          {products.map((p) => (
            <div
              key={p.name}
              className="min-w-0 shrink-0 grow-0 pl-3"
              style={{ flex: "0 0 min(88vw, 22.5rem)" }}
            >
              <ProductCard product={p} />
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4 flex items-center gap-2 px-1 sm:gap-3">
        <button
          type="button"
          onClick={scrollPrev}
          aria-label="Ver plan anterior"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border bg-background text-primary shadow-sm transition-colors hover:border-primary/40 hover:bg-primary/5 active:scale-95"
        >
          <ChevronLeft className="h-5 w-5" strokeWidth={2.25} />
        </button>

        <div className="flex min-w-0 flex-1 justify-center gap-2" role="tablist" aria-label="Planes">
          {products.map((p, i) => (
            <button
              key={p.name}
              type="button"
              role="tab"
              aria-selected={selected === i}
              aria-label={`Ir al plan ${p.name}`}
              onClick={() => scrollTo(i)}
              className={cn(
                "h-2 rounded-full transition-all duration-300",
                selected === i ? "w-8 bg-primary" : "w-2 bg-border hover:bg-primary/40"
              )}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={scrollNext}
          aria-label="Ver siguiente plan"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border bg-background text-primary shadow-sm transition-colors hover:border-primary/40 hover:bg-primary/5 active:scale-95"
        >
          <ChevronRight className="h-5 w-5" strokeWidth={2.25} />
        </button>
      </div>
    </div>
  );
}

export const Products = () => {
  return (
    <section id="productos" className="bg-muted/40 py-16 md:py-28">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto mb-10 max-w-2xl text-center md:mb-14"
        >
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-5xl">Soluciones diseñadas para ti</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Tres planes con el respaldo de <MetLifeInlineLogo className="h-[1em] max-h-6" /> México para cada etapa de tu
            vida.
          </p>
        </motion.div>

        <ProductsCarouselMobile />

        <div className="hidden gap-6 md:grid md:grid-cols-3">
          {products.map((p, i) => {
            return (
              <motion.div
                key={p.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <ProductCard product={p} />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
