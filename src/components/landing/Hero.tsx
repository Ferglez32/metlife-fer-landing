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

/** Sello tipo moneda/medalla: borde dorado en relieve, cara clara, lectura sobre panel frost. */
function HeroPromotorSeal() {
  return (
    <div
      className="relative aspect-square w-[6.85rem] md:w-[7.45rem]"
      style={{
        filter:
          "drop-shadow(0 16px 28px rgba(15, 23, 42, 0.16)) drop-shadow(0 4px 10px rgba(180, 130, 40, 0.22))",
      }}
    >
      <div
        className="absolute inset-0 rounded-full p-[4px]"
        style={{
          background:
            "conic-gradient(from 210deg, #6b5418 0%, #e8d48a 12%, #fff9e6 22%, #d4af37 38%, #8a6d1f 52%, #f2e6b8 66%, #b8942f 82%, #5c4712 100%)",
          boxShadow:
            "inset 0 2px 4px rgba(255,255,255,0.55), inset 0 -4px 8px rgba(60,45,10,0.35), 0 0 0 1px rgba(90,70,20,0.15)",
        }}
      >
        <div
          className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-full px-2 py-2.5 text-center md:px-2.5 md:py-3"
          style={{
            background:
              "radial-gradient(ellipse 115% 110% at 50% 28%, #fffef5 0%, #f8efd2 38%, #e8d49a 72%, #d4bc6e 100%)",
            boxShadow:
              "inset 0 4px 12px rgba(255,255,255,0.75), inset 0 -8px 16px rgba(140,110,40,0.18), inset 0 1px 0 rgba(255,255,255,0.95)",
          }}
        >
          <span className="relative z-[1] max-w-[9.5rem] text-[0.5rem] font-extrabold uppercase leading-tight tracking-[0.1em] text-[#152a45] md:text-[0.54rem]">
            Promotoría #1 en México
          </span>
          <span className="relative z-[1] mt-1 max-w-[9rem] text-[0.47rem] font-semibold leading-snug text-[#2c3f5c] md:text-[0.51rem]">
            9 años consecutivos
          </span>
        </div>
      </div>
    </div>
  );
}

export const Hero = () => {
  const waLink = buildWhatsAppLink(
    "Hola, me gustaría agendar una asesoría sobre los planes de MetLife México."
  );

  return (
    <section className="relative overflow-x-hidden overflow-y-visible bg-gradient-subtle pt-20 pb-28 font-sans md:pt-24 md:pb-32 lg:pt-28 lg:pb-36">
      <div className="pointer-events-none absolute -top-28 -right-28 h-[28rem] w-[28rem] rounded-full bg-primary/[0.07] blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -left-32 h-[26rem] w-[26rem] rounded-full bg-primary/[0.05] blur-3xl" />

      <div className="container relative mx-auto flex min-w-0 max-w-full flex-col gap-14 px-4 sm:px-6 lg:grid lg:grid-cols-2 lg:grid-rows-[auto_1fr] lg:items-start lg:gap-x-20 lg:gap-y-10 xl:gap-x-24">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="order-1 lg:col-start-1 lg:row-start-1"
        >
          <div className="inline-flex max-w-full flex-wrap items-center gap-2.5 rounded-full border border-primary/[0.12] bg-white/75 px-4 py-2.5 text-[0.7rem] font-semibold tracking-wide text-primary-dark shadow-[0_1px_0_rgba(255,255,255,0.8)_inset,0_8px_28px_-12px_hsl(200_100%_43%_/_0.12)] backdrop-blur-md sm:px-5 sm:text-xs">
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
          className="order-2 flex w-full min-w-0 max-w-full flex-col items-stretch sm:max-w-xl lg:order-none lg:col-start-1 lg:row-start-2 lg:max-w-none lg:items-start lg:pr-6"
        >
          <h1 className="hero-h1 w-full max-w-full text-[1.875rem] leading-[1.12] sm:text-4xl sm:leading-[1.08] md:max-w-none md:text-5xl lg:text-[3.35rem] xl:text-[3.5rem]">
            Tu patrimonio, respaldado por un gigante global y la promotoría líder en México.
          </h1>

          <p className="mt-8 w-full min-w-0 max-w-full text-pretty text-lg leading-[1.65] text-muted-foreground [overflow-wrap:anywhere] md:mt-10 md:max-w-xl md:text-xl md:leading-relaxed">
            Planes de ahorro y protección con el prestigio de +150 años de{" "}
            <MetLifeInlineLogo className="h-[1em] max-h-6 md:max-h-7" /> y la asesoría de élite de Grupo de la O.
          </p>

          <div className="mt-12 flex w-full min-w-0 max-w-full flex-col gap-4 sm:mt-14 sm:max-w-md sm:flex-row sm:items-stretch md:mt-16 md:max-w-none">
            <a
              href="#simulador"
              className={cn(
                "hero-cta-primary hero-cta-shimmer relative flex h-12 min-h-[3rem] w-full min-w-0 flex-1 items-center justify-center gap-2 rounded-xl px-4 text-base font-semibold text-primary-foreground no-underline sm:px-8",
                "transition-transform duration-300 hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/45 focus-visible:ring-offset-2 md:h-12"
              )}
            >
              Calcula tu plan
              <ArrowDown className="h-4 w-4 shrink-0" />
            </a>
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "hero-cta-wa flex h-12 min-h-[3rem] w-full min-w-0 flex-1 items-center justify-center gap-2 rounded-xl px-4 text-base font-medium no-underline sm:px-8 md:h-12",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(142_50%_38%)]/50 focus-visible:ring-offset-2"
              )}
            >
              <MessageCircle className="h-4 w-4 shrink-0" strokeWidth={1.75} />
              Hablar por WhatsApp
            </a>
          </div>

          <div className="mt-16 w-full border-t border-border/50 pt-12 md:mt-20 md:pt-14">
            <motion.div
              className="grid min-w-0 gap-7 sm:grid-cols-2 sm:gap-8 lg:grid-cols-3 lg:gap-10"
              variants={trustContainer}
              initial="hidden"
              animate="visible"
            >
              <motion.div
                variants={trustItem}
                className="flex min-w-0 gap-4 rounded-2xl border border-border/35 bg-white/50 p-5 shadow-sm backdrop-blur-sm sm:flex-col sm:p-6"
              >
                <Shield className="h-6 w-6 shrink-0 text-primary" strokeWidth={1.35} aria-hidden />
                <p className="min-w-0 text-sm font-medium leading-relaxed text-foreground/90 md:text-[0.95rem]">
                  +150 Años de Historia. Solidez financiera que supera cualquier crisis.
                </p>
              </motion.div>
              <motion.div
                variants={trustItem}
                className="flex min-w-0 gap-4 rounded-2xl border border-border/35 bg-white/50 p-5 shadow-sm backdrop-blur-sm sm:flex-col sm:p-6"
              >
                <Globe className="h-6 w-6 shrink-0 text-primary" strokeWidth={1.35} aria-hidden />
                <p className="min-w-0 text-sm font-medium leading-relaxed text-foreground/90 md:text-[0.95rem]">
                  90 Millones de Clientes. La red de protección más grande del mundo.
                </p>
              </motion.div>
              <motion.div
                variants={trustItem}
                className="flex min-w-0 gap-4 rounded-2xl border border-border/35 bg-white/50 p-5 shadow-sm backdrop-blur-sm sm:col-span-2 sm:flex-col sm:p-6 lg:col-span-1"
              >
                <Medal className="h-6 w-6 shrink-0 text-primary" strokeWidth={1.35} aria-hidden />
                <p className="min-w-0 text-sm font-medium leading-relaxed text-foreground/90 md:text-[0.95rem]">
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
          className="order-3 relative mx-auto w-full min-w-0 max-w-lg overflow-visible pt-6 lg:order-none lg:col-start-2 lg:row-start-2 lg:mx-0 lg:max-w-none lg:self-start lg:pt-8"
        >
          <div
            className={cn(
              "relative isolate overflow-visible rounded-[1.85rem] md:rounded-[2.05rem]",
              "hero-trust-frost"
            )}
          >
            <div className="pointer-events-none absolute right-2 top-0 z-20 max-sm:right-3 max-sm:translate-x-0 max-sm:-translate-y-[30%] sm:translate-x-[10%] sm:-translate-y-[32%] md:right-4 md:translate-x-[14%] md:-translate-y-[36%]">
              <motion.div
                animate={{ y: [0, -3, 0] }}
                transition={{ duration: 5, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
                className="pointer-events-auto"
              >
                <HeroPromotorSeal />
              </motion.div>
            </div>

            <div className="relative flex min-h-[20.5rem] flex-col items-center justify-center gap-9 px-8 pb-12 pt-14 md:min-h-[24rem] md:gap-10 md:px-11 md:pb-14 md:pt-16 lg:min-h-[26rem] lg:px-14">
              <div className="grid w-full min-w-0 max-w-md grid-cols-[1fr_auto_1fr] items-center gap-3 sm:gap-5 md:max-w-lg md:gap-7">
                <div className="flex min-h-[4.25rem] items-center justify-center md:min-h-[4.75rem]">
                  <MetLifeWordmark className="max-h-full max-w-full shrink-0" />
                </div>
                <div
                  className="h-[3.75rem] w-px shrink-0 self-center bg-[#E0E0E0] md:h-[4.35rem]"
                  aria-hidden
                />
                <div className="flex min-h-[4.25rem] items-center justify-center md:min-h-[4.75rem]">
                  <GrupoDeLaOWordmark className="max-h-full max-w-full shrink-0" />
                </div>
              </div>
              <p className="max-w-sm px-1 text-center text-[0.8125rem] font-medium leading-relaxed text-[#1a3654] md:text-sm md:leading-relaxed lg:text-[0.9375rem]">
                Confianza fundada en trayectoria global y en la promotoría reconocida en México.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
