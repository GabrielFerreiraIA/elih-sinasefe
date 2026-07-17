import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ShieldCheck, Headset, Zap } from "lucide-react";
import { buttonClasses } from "./ui/Button";
import { elihEase } from "../lib/motion";
import { brand } from "../config/brand";

const selos = [
  { icon: ShieldCheck, label: "Condições especiais" },
  { icon: Headset, label: "Atendimento consultivo" },
  { icon: Zap, label: "Cotação rápida" },
];

function scrollTo(hash: string, smooth: boolean) {
  document.querySelector(hash)?.scrollIntoView({ behavior: smooth ? "smooth" : "auto" });
}

function HeroCarousel() {
  return (
    <div className="relative w-full aspect-[4/3] rounded-frame overflow-hidden border border-neutral-200 shadow-lg bg-navy-900">
      <img
        src="https://res.cloudinary.com/dfwjwo2mz/image/upload/v1784294584/Sinasefe_Banner_Principal_r7wdyv.png"
        alt="Portal de Benefícios Sinasefe-SP × Elih Seguros"
        className="block h-full w-full object-cover"
      />
    </div>
  );
}

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-white pt-28 pb-16 sm:pt-32 sm:pb-20">
      <div
        className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 h-[420px] w-[680px] rounded-full opacity-40 blur-3xl"
        style={{ background: "radial-gradient(closest-side, rgba(17,66,212,0.06), transparent)" }}
        aria-hidden
      />

      <div className="relative mx-auto max-w-6xl px-5">
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          {/* Coluna de texto */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: elihEase }}
          >
            <div className="block lg:hidden mb-6">
              <HeroCarousel />
            </div>

            <span className="inline-flex items-center gap-2 rounded-full border border-navy-100 bg-navy-50 px-3.5 py-1.5 text-xs font-semibold text-navy-700 tracking-wide">
              {brand.hero.eyebrow}
            </span>

            <h1 className="mt-5 text-balance font-display font-bold tracking-tight leading-[1.1] text-navy-950 text-[2rem] sm:text-[2.4rem] lg:text-[2.8rem]">
              {brand.hero.title}
            </h1>

            <p className="mt-4 max-w-xl text-balance text-base sm:text-lg leading-relaxed text-neutral-600">
              {brand.hero.subtitle}
            </p>

            <div className="mt-7 flex flex-col sm:flex-row gap-3">
              <button onClick={() => scrollTo("#planos", !reduce)} className={buttonClasses("primary", "light")}>
                Encontrar meu plano
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.75} />
              </button>
              <button onClick={() => scrollTo("#ofertas", !reduce)} className={buttonClasses("secondary", "light")}>
                Ver ofertas especiais
              </button>
            </div>

            <ul className="hidden sm:flex mt-8 flex-wrap gap-2.5">
              {selos.map((s) => (
                <li
                  key={s.label}
                  className="inline-flex items-center gap-2 rounded-full bg-navy-50 border border-navy-100 px-3.5 py-2 text-xs font-semibold text-navy-800"
                >
                  <s.icon className="h-3.5 w-3.5 text-navy-700" strokeWidth={1.75} />
                  {s.label}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Coluna visual no Desktop */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: elihEase, delay: 0.1 }}
            className="hidden lg:block relative mx-auto w-full max-w-md lg:max-w-none"
          >
            <motion.div
              animate={reduce ? undefined : { y: [0, -8, 0] }}
              transition={{ duration: 6, ease: "easeInOut", repeat: Infinity }}
            >
              <HeroCarousel />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
