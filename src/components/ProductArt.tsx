import {
  HeartPulse,
  Smile,
  ShieldCheck,
  Plane,
  Check,
  type LucideIcon,
} from "lucide-react";
import { cn } from "../lib/cn";
import { brand } from "../config/brand";
import { accentTheme } from "../config/accents";
import type { Plan, Categoria } from "../data/plans";

const CATEGORY_ICON: Record<Categoria, LucideIcon> = {
  saude: HeartPulse,
  odonto: Smile,
  vida: ShieldCheck,
  viagem: Plane,
};

/** Lockup compacto de co-marca desenhado dentro da arte (sobre fundo navy). */
function ArtCoBrand() {
  return (
    <span className="flex items-center gap-1.5 text-white/90">
      <span className="font-display text-[11px] font-extrabold tracking-tight leading-none">
        {brand.union.short}
      </span>
      <span className="text-white/30 text-xs leading-none">×</span>
      <img
        src="/logos/elih-seguros-wordmark-navy.png"
        alt="Elih Seguros"
        className="h-3 w-auto object-contain brightness-0 invert opacity-90"
      />
    </span>
  );
}

interface Props {
  plan: Plan;
  variant: "flyer" | "banner";
  className?: string;
  priority?: boolean;
}

/**
 * Arte de produto renderizada no cliente — dispensa flyers externos, mantém
 * o projeto independente e co-marca cada produto com o sindicato + Elih.
 * Se `plan.flyerImg` / `plan.bannerImg` forem definidos, usa a imagem real no lugar.
 */
export function ProductArt({ plan, variant, className, priority }: Props) {
  const override = variant === "flyer" ? plan.flyerImg : plan.bannerImg;
  if (override) {
    return (
      <img
        src={override}
        alt={`${plan.nome} — ${brand.union.short} × Elih`}
        loading={priority ? "eager" : "lazy"}
        className={cn("block h-full w-full object-contain bg-white", className)}
      />
    );
  }

  const t = accentTheme(plan.accent ?? "sky");
  const Icon = CATEGORY_ICON[plan.categoria];
  const isFlyer = variant === "flyer";
  const destaques = plan.destaques.slice(0, isFlyer ? 3 : 2);

  return (
    <div
      className={cn("relative h-full w-full overflow-hidden text-white", className)}
      style={{ background: `linear-gradient(150deg, ${t.gradFrom} 0%, ${t.gradTo} 140%)` }}
      role="img"
      aria-label={`${plan.nome} — condição exclusiva ${brand.union.short} × Elih Seguros`}
    >
      {/* Glows e textura de fundo */}
      <div
        className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full blur-3xl"
        style={{ background: t.glow }}
      />
      <div className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, #ffffff 1px, transparent 0)",
          backgroundSize: "22px 22px",
        }}
      />
      {/* Ícone marca d'água */}
      <Icon
        className="pointer-events-none absolute -bottom-8 -right-6 h-52 w-52 text-white/[0.06]"
        strokeWidth={1.25}
        aria-hidden
      />

      <div className={cn("relative flex h-full flex-col", isFlyer ? "p-6" : "p-6 sm:p-8")}>
        {/* Topo: co-marca + categoria */}
        <div className="flex items-center justify-between gap-3">
          <ArtCoBrand />
          <span
            className="rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white"
            style={{ background: "rgba(255,255,255,0.12)" }}
          >
            {plan.categoriaLabel}
          </span>
        </div>

        <div className={cn("flex flex-1 flex-col", isFlyer ? "mt-6" : "mt-5 sm:mt-7")}>
          {/* Operadora / slogan */}
          {(plan.operadora || plan.slogan) && (
            <span className="font-display text-[11px] font-semibold uppercase tracking-[0.16em]" style={{ color: t.solid }}>
              {plan.slogan ? `${plan.operadora} · ${plan.slogan}` : plan.operadora}
            </span>
          )}

          {/* Nome do produto */}
          <h3
            className={cn(
              "mt-2 font-display font-extrabold leading-[1.05] tracking-tight text-balance",
              isFlyer ? "text-[1.7rem]" : "text-2xl sm:text-[2.1rem]"
            )}
          >
            {plan.nome}
          </h3>

          {/* Chamada */}
          <p className={cn("mt-2 text-white/70 leading-snug", isFlyer ? "text-[13px]" : "text-sm max-w-md")}>
            {plan.chamada}
          </p>

          {/* Destaques */}
          <ul className={cn("space-y-1.5", isFlyer ? "mt-4" : "mt-4")}>
            {destaques.map((d) => (
              <li key={d} className="flex items-start gap-2 text-[12.5px] text-white/85">
                <span
                  className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full"
                  style={{ background: t.solid }}
                >
                  <Check className="h-2.5 w-2.5 text-white" strokeWidth={3} />
                </span>
                {d}
              </li>
            ))}
          </ul>

          {/* Rodapé: preço */}
          <div className="mt-auto flex items-end justify-between gap-3 pt-5">
            <div className="min-w-0">
              <span className="block text-[10px] uppercase tracking-wider text-white/50">a partir de</span>
              <span className="font-display text-xl font-extrabold tabular-nums leading-tight">
                {plan.faixaPreco}
              </span>
              {plan.planoLabel && (
                <span className="mt-0.5 block truncate text-[10px] text-white/50">{plan.planoLabel}</span>
              )}
            </div>
            <span
              className="shrink-0 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider"
            >
              Exclusivo associado
            </span>
          </div>
        </div>
      </div>

      {/* Linha de acento no rodapé */}
      <div className="absolute inset-x-0 bottom-0 h-1" style={{ background: t.solid }} />
    </div>
  );
}
