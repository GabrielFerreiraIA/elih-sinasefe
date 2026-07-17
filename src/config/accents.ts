import type { Accent } from "./brand";

/**
 * Paletas de destaque harmonizadas com o azul-marinho da Elih.
 * O navy continua sendo a cor primária; o accent aparece só em pops pontuais
 * (badges, ícones, e nos gradientes das artes renderizadas de cada produto).
 */
export interface AccentTheme {
  /** Gradiente da arte (duotone sobre navy profundo). */
  gradFrom: string;
  gradTo: string;
  /** Cor sólida de destaque (glow, linhas, ícone). */
  solid: string;
  glow: string;
  /** Classes utilitárias para chips/badges sobre fundo claro. */
  chipBg: string;
  chipText: string;
  /** Classe de texto de destaque sobre fundo escuro. */
  onDarkText: string;
}

export const ACCENTS: Record<Accent, AccentTheme> = {
  sky: {
    gradFrom: "#011246",
    gradTo: "#0f5cc4",
    solid: "#2582f4",
    glow: "rgba(37,130,244,0.45)",
    chipBg: "bg-sky-100",
    chipText: "text-[#0f5cc4]",
    onDarkText: "text-[#7db4f7]",
  },
  emerald: {
    gradFrom: "#011246",
    gradTo: "#046b52",
    solid: "#10b981",
    glow: "rgba(16,185,129,0.42)",
    chipBg: "bg-emerald-50",
    chipText: "text-emerald-700",
    onDarkText: "text-emerald-300",
  },
  indigo: {
    gradFrom: "#011246",
    gradTo: "#3730a3",
    solid: "#6366f1",
    glow: "rgba(99,102,241,0.42)",
    chipBg: "bg-indigo-50",
    chipText: "text-indigo-700",
    onDarkText: "text-indigo-300",
  },
  teal: {
    gradFrom: "#011246",
    gradTo: "#0f766e",
    solid: "#14b8a6",
    glow: "rgba(20,184,166,0.42)",
    chipBg: "bg-teal-50",
    chipText: "text-teal-700",
    onDarkText: "text-teal-300",
  },
  amber: {
    gradFrom: "#011246",
    gradTo: "#a55a06",
    solid: "#f59e0b",
    glow: "rgba(245,158,11,0.42)",
    chipBg: "bg-amber-50",
    chipText: "text-amber-700",
    onDarkText: "text-amber-300",
  },
};

export function accentTheme(a: Accent = "sky"): AccentTheme {
  return ACCENTS[a] ?? ACCENTS.sky;
}
