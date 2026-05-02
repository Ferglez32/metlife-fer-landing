import { motion } from "framer-motion";
import { Shield, Globe, Medal, ArrowDown, MessageCircle } from "lucide-react";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { GrupoDeLaOWordmark, MetLifeInlineLogo, MetLifeWordmark } from "@/components/landing/HeroBrandLogos";
import { cn } from "@/lib/utils";

const trustContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.42 },
  },
};

const trustItem = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
  },
};

function HeroPromotorSeal() {
  return (
    <div
      className="relative flex aspect-square w-[7.5rem] flex-col items-center justify-center rounded-full p-[3px] shadow-[0_22px_56px_-14px_rgba(0,0,0,0.55),0_0_0_1px_rgba(255,255,255,0.06)_inset] md:w-[8.25rem]"
      style={{
        background:
          "conic-gradient(from 200deg, #5c4a14 0%, #c9a227 14%, #f0e4b8 24%, #d4af37 36%, #7a6520 52%, #e8d694 64%, #a8862a 78%, #4a3a10 92%, #5c4a14 100%)",
      }}
    >
      <div
        className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-full px-2.5 py-3 text-center md:px-3"
        style={{
          background:
            "radial-gradient(ellipse 130% 115% at 32% 8%, hsl(38 22% 28%) 0%, hsl(220 35% 8%) 38%, hsl(218 40% 5%) 100%)",
          boxShadow:
            "inset 0 2px 14px rgba(0,0,0,0.72), inset 0 -10px 28px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.1)",
        }}
      >
        <div
          className="pointer-events-none absolute -left-6 -top-10 h-24 w-24 rounded-full opacity-35 blur-2xl"
          style={{ background: "radial-gradient(circle, hsl(43 90% 72% / 0.5), transparent 65%)" }}
        />
        <div
          className="pointer-events-none absolute -bottom-8 -right-4 h-20 w-20 rounded-full opacity-25 blur-xl"
          style={{ background: "radial-gradient(circle, hsl(200 80% 40% / 0.35), transparent 70%)" }}
        />
        <span
          className="relative z-[1] text-[0.52rem] font-extrabold uppercase leading-tight tracking-[0.12em] md:text-[0.56rem]"
          style={{
            color: "#e8d694",
            textShadow:
              "0 0.5px 0 rgba(255,255,255,0.35), 0 1px 2px rgba(0,0,0,0.85), 0 0 12px rgba(212,175,55,0.25)",
          }}
        >
          Promotoría #1 en México
        </span>
        <span
          className="relative z-[1] mt-1.5 max-w-[9.25rem] text-[0.5rem] font-semibold leading-snug md:text-[0.54rem]"
          style={{
            color: "hsl(43 35% 78%)",
            textShadow: "0 1px 2px rgba(0,0,0,0.75)",
          }}
        >
          9 años consecutivos
        </span>
      </div>
    </div>
  );
}

export const Hero = () => {
  const waLink = buildWhatsAppLink(
    "Hola, me gustaría agendar una asesoría sobre los planes de MetLife México."
  );

  return (
    <section className="relative overflow-hidden bg-gradient-subtle pt-20 pb-28 font-sans md:pt-24 md:pb-32 lg:pt-28 lg:pb-36">
      <div className="pointer-events-none absolute -top-28 -right-28 h-[28rem] w-[28rem] rounded-full bg-primary/[0.07] blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -left-32 h-[26rem] w-[26rem] rounded-full bg-primary/[0.05] blur-3xl" />

      <div className="container relative mx-auto flex flex-col gap-14 px-4 sm:px-6 lg:grid lg:grid-cols-2 lg:grid-rows-[auto_1fr] lg:items-start lg:gap-x-20 lg:gap-y-10 xl:gap-x-24">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="order-1 lg:col-start-1 lg:row-start-1"
        >
          <div className="inline-flex items-center gap-2.5 rounded-full border border-primary/[0.12] bg-white/75 px-5 py-2.5 text-[0.7rem] font-semibold tracking-wide text-primary-dark shadow-[0_1px_0_rgba(255,255,255,0.8)_inset,0_8px_28px_-12px_hsl(200_100%_43%_/_0.12)] backdrop-blur-md sm:text-xs">
            <Shield className="h-3.5 w-3.5 shrink-0 text-primary" strokeWidth={1.75} />
            <span className="inline-flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
              <MetLifeInlineLogo className="h-[1.1em] max-h-5 sm:max-h-5" />
              <span>México · Promotoría Grupo de la O</span>
            </span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.05 }}
          className="order-2 flex max-w-xl flex-col items-start lg:order-none lg:col-start-1 lg:row-start-2 lg:max-w-none lg:pr-6"
        >
          <h1 className="hero-h1 max-w-[22ch] text-[2.125rem] sm:text-4xl md:max-w-none md:text-5xl lg:text-[3.35rem] xl:text-[3.5rem]">
            Tu patrimonio, respaldado por un gigante global y la promotoría líder en México.
          </h1>

          <p className="mt-8 max-w-xl text-lg leading-[1.65] text-muted-foreground md:mt-10 md:text-xl md:leading-relaxed">
            Planes de ahorro y protección con el prestigio de +150 años de{" "}
            <MetLifeInlineLogo className="h-[1em] max-h-6 md:max-h-7" /> y la asesoría de élite de Grupo de la O.
          </p>

          <div className="mt-12 flex w-full max-w-md flex-col gap-4 sm:mt-14 sm:flex-row sm:items-stretch md:mt-16 md:max-w-none">
            <a
              href="#simulador"
              className={cn(
                "hero-cta-primary hero-cta-shimmer relative inline-flex h-12 min-h-[3rem] flex-1 items-center justify-center gap-2 rounded-xl px-8 text-base font-semibold text-primary-foreground no-underline",
                "transition-transform duration-300 hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/45 focus-visible:ring-offset-2 md:h-12"
              )}
            >
              Calcula tu plan
              <ArrowDown className="h-4 w-4" />
            </a>
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "hero-cta-wa inline-flex h-12 min-h-[3rem] flex-1 items-center justify-center gap-2 rounded-xl px-8 text-base font-medium no-underline md:h-12",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(142_50%_38%)]/50 focus-visible:ring-offset-2"
              )}
            >
              <MessageCircle className="h-4 w-4" strokeWidth={1.75} />
              Hablar por WhatsApp
            </a>
          </div>

          <div className="mt-16 w-full border-t border-border/50 pt-12 md:mt-20 md:pt-14">
            <motion.div
              className="grid gap-7 sm:grid-cols-2 sm:gap-8 lg:grid-cols-3 lg:gap-10"
              variants={trustContainer}
              initial="hidden"
              animate="visible"
            >
              <motion.div
                variants={trustItem}
                className="flex gap-4 rounded-2xl border border-border/35 bg-white/50 p-5 shadow-sm backdrop-blur-sm sm:flex-col sm:p-6"
              >
                <Shield className="h-6 w-6 shrink-0 text-primary" strokeWidth={1.35} aria-hidden />
                <p className="text-sm font-medium leading-relaxed text-foreground/90 md:text-[0.95rem]">
                  +150 Años de Historia. Solidez financiera que supera cualquier crisis.
                </p>
              </motion.div>
              <motion.div
                variants={trustItem}
                className="flex gap-4 rounded-2xl border border-border/35 bg-white/50 p-5 shadow-sm backdrop-blur-sm sm:flex-col sm:p-6"
              >
                <Globe className="h-6 w-6 shrink-0 text-primary" strokeWidth={1.35} aria-hidden />
                <p className="text-sm font-medium leading-relaxed text-foreground/90 md:text-[0.95rem]">
                  90 Millones de Clientes. La red de protección más grande del mundo.
                </p>
              </motion.div>
              <motion.div
                variants={trustItem}
                className="flex gap-4 rounded-2xl border border-border/35 bg-white/50 p-5 shadow-sm backdrop-blur-sm sm:col-span-2 sm:flex-col sm:p-6 lg:col-span-1"
              >
                <Medal className="h-6 w-6 shrink-0 text-primary" strokeWidth={1.35} aria-hidden />
                <p className="text-sm font-medium leading-relaxed text-foreground/90 md:text-[0.95rem]">
                  Liderazgo #1. Formamos parte de Grupo de la O, la promotoría líder del país.
                </p>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.1 }}
          className="order-3 relative mx-auto w-full max-w-lg lg:order-none lg:col-start-2 lg:row-start-2 lg:mx-0 lg:max-w-none lg:self-start lg:pt-2"
        >
          <div
            className={cn(
              "relative isolate overflow-hidden rounded-[1.85rem] md:rounded-[2.05rem]",
              "hero-trust-glass"
            )}
          >
            <div className="hero-trust-mesh absolute inset-0 rounded-[inherit]" aria-hidden />
            <div
              className="pointer-events-none absolute inset-0 rounded-[inherit] bg-[radial-gradient(ellipse_95%_60%_at_15%_0%,hsl(0_0%_100%_/_0.18),transparent_52%)]"
              aria-hidden
            />
            <div
              className="pointer-events-none absolute inset-0 rounded-[inherit] bg-gradient-to-br from-white/[0.07] via-transparent to-black/[0.2]"
              aria-hidden
            />
            <div
              className="pointer-events-none absolute inset-0 rounded-[inherit] backdrop-blur-[2px]"
              aria-hidden
            />
            <div
              className="pointer-events-none absolute -right-24 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-[hsl(200_100%_52%_/_0.1)] blur-3xl"
              aria-hidden
            />

            <div className="relative flex min-h-[21rem] flex-col items-center justify-center gap-10 px-8 py-14 md:min-h-[25rem] md:gap-11 md:px-12 md:py-16 lg:min-h-[27rem] lg:px-14">
              <div className="flex w-full max-w-md flex-row items-center justify-center gap-8 md:gap-11">
                <MetLifeWordmark className="shrink-0" />
                <div
                  className="h-24 w-px shrink-0 bg-gradient-to-b from-transparent via-white/45 to-transparent md:h-[4.75rem]"
                  aria-hidden
                />
                <GrupoDeLaOWordmark className="shrink-0" />
              </div>
              <p className="max-w-sm text-center text-[0.8125rem] leading-relaxed text-white/58 md:text-sm md:text-white/52">
                Confianza fundada en trayectoria global y en la promotoría reconocida en México.
              </p>
            </div>
          </div>

          <motion.div
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 5, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
            className="absolute -right-1 top-5 z-10 md:right-1 md:top-7"
          >
            <HeroPromotorSeal />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
