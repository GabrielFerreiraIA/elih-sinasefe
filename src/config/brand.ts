/**
 * Configuração de marca — Portal Sinasefe-SP × Elih Seguros.
 * Toda diferença de identidade/copy entre os portais de associados vive aqui.
 * Trocar este arquivo (+ data/plans.ts) reconfigura o portal inteiro para outro sindicato.
 */

export type Accent = "sky" | "emerald" | "indigo" | "teal" | "amber";

export const brand = {
  /** Identificadores de origem do lead (n8n / Supabase). */
  source: "portal-sinasefe-sp",
  form: "cotacao-simplificada-sinasefe-sp",
  tag: "SINASEFE-SP",

  /** Sindicato parceiro. */
  union: {
    short: "Sinasefe-SP",
    display: "Sinasefe-SP",
    full: "Sindicato Nacional dos Servidores Federais da Educação Básica, Profissional e Tecnológica — Seção São Paulo",
    site: "sinasefesp.org.br",
    /** Substantivo da categoria. */
    memberNoun: "servidor",
    memberNounPlural: "servidores",
    memberDesc: "servidores federais da educação",
    associadoLabel: "associado(a) do Sinasefe-SP",
    /** Cor de destaque secundária do sindicato (usada com parcimônia, navy continua primária). */
    accent: "emerald" as Accent,
    wordmark: "/logos/sinasefe-wordmark.svg",
    initials: "SF",
  },

  /** Hero principal. */
  hero: {
    /** Glifo decorativo do banner (mapeado para um ícone em Hero.tsx). */
    glyph: "education" as "education" | "health" | "shield",
    eyebrow: "Sinasefe-SP × Elih Seguros",
    title: "Benefícios que cuidam de quem constrói a educação do país.",
    subtitle:
      "Planos de saúde, odontológico e proteção de vida com condições exclusivas para servidores do IFSP — negociados e geridos pela consultoria da Elih Seguros.",
    // Slides do banner renderizado (composição na tela, sem imagem externa).
    banners: [
      {
        badge: "Condição exclusiva de associado",
        title: "Saúde, odonto e vida com preço de sindicato.",
        subtitle: "Curadoria Elih para servidores federais da educação.",
        accent: "emerald" as Accent,
      },
      {
        badge: "Sem 0800 · Atendimento consultivo",
        title: "Você escolhe. A Elih cuida de toda a burocracia.",
        subtitle: "Carências, documentos e migração por nossa conta.",
        accent: "sky" as Accent,
      },
    ],
  },

  /** WhatsApp de atendimento (DDI 55 + DDD + número, só dígitos). */
  whatsapp: "5511988053269",
} as const;

export type Brand = typeof brand;
