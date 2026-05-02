import { cn } from "@/lib/utils";

/** Logo `ML.png` inline en párrafos y pills (sustituye la palabra “MetLife” en pantalla). */
export function MetLifeInlineLogo({
  className,
  decorative,
}: {
  className?: string;
  /** Si hay otro logo con alt en la misma frase, marca este como decorativo. */
  decorative?: boolean;
}) {
  return (
    <img
      src="/ML.png"
      alt={decorative ? "" : "MetLife"}
      {...(decorative ? ({ "aria-hidden": true } as const) : {})}
      className={cn(
        "inline-block w-auto object-contain object-left align-[-0.12em] [vertical-align:middle]",
        "h-[0.95em] max-h-8 translate-y-[0.05em]",
        className
      )}
    />
  );
}

/** Misma altura visual para MetLife y Grupo de la O (logo transparente proporcional). */
const heroPartnerLogo =
  "h-[3.35rem] w-auto max-w-[min(44vw,11.5rem)] object-contain object-center md:h-[4.1rem] md:max-w-[min(36vw,14rem)]";

export function MetLifeWordmark({ className }: { className?: string }) {
  return (
    <img
      src="/ML.png"
      alt="MetLife México"
      width={240}
      height={80}
      className={cn(heroPartnerLogo, className)}
      decoding="async"
    />
  );
}

export function GrupoDeLaOWordmark({ className }: { className?: string }) {
  return (
    <img
      src="/DLOSF.png"
      alt="Grupo de la O — Promotoría"
      width={240}
      height={120}
      className={cn(heroPartnerLogo, className)}
      decoding="async"
    />
  );
}
