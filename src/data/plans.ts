/**
 * Fonte da verdade dos planos — parceria Sinasefe-SP × Elih Seguros.
 * Operadoras reais parceiras da Elih; copy adaptada para servidores federais
 * da educação. As artes de cada produto são renderizadas na tela (ProductArt);
 * para usar uma arte real, basta preencher `flyerImg` / `bannerImg`.
 */

import type { Accent } from "../config/brand";

export type Categoria = "saude" | "odonto" | "vida" | "viagem";
export type ParaQuem = "eu" | "eu-dependentes" | "familia";
export type Regiao = "capital" | "grande-sp" | "litoral" | "interior";
export type Prioridade = "preco" | "cobertura" | "rede" | "simples";

export interface Cobertura {
  consultas?: boolean;
  exames?: boolean;
  internacao?: boolean;
  urgencia?: boolean;
  odonto?: boolean;
  reembolso?: boolean;
  rede?: string;
}

export interface Plan {
  slug: string;
  nome: string;
  operadora?: string;
  slogan?: string;
  categoria: Categoria;
  categoriaLabel: string;
  chamada: string;
  resumo: string;
  faixaPreco: string;
  precoDetalhe: string;
  planoLabel?: string;
  pagamento?: string;
  paraQuem: ParaQuem[];
  regioes: Regiao[];
  prioridades: Prioridade[];
  destaques: string[];
  cobertura: Cobertura;
  categorias?: string[];
  coberturas?: string[];
  /** Condição especial da parceria com o sindicato. */
  condicaoParceria: string;
  obs?: string;
  /** Cor de destaque da arte renderizada. */
  accent?: Accent;
  /** Override opcional da arte vertical (3:4). Se vazio, renderiza ProductArt. */
  flyerImg?: string;
  /** Override opcional da arte horizontal. Se vazio, renderiza ProductArt. */
  bannerImg?: string;
  tags: string[];
}

export const CATEGORIA_LABEL: Record<Categoria, string> = {
  saude: "Plano de Saúde",
  odonto: "Odontológico",
  vida: "Seguro de Vida",
  viagem: "Assistência Viagem",
};

export const PARA_QUEM_LABEL: Record<ParaQuem, string> = {
  eu: "Só para mim",
  "eu-dependentes": "Eu + dependentes",
  familia: "Família",
};

export const REGIAO_LABEL: Record<Regiao, string> = {
  capital: "Capital",
  "grande-sp": "Grande SP",
  litoral: "Litoral",
  interior: "Interior",
};

export const PRIORIDADE_LABEL: Record<Prioridade, string> = {
  preco: "Menor preço",
  cobertura: "Melhor cobertura",
  rede: "Melhor rede",
  simples: "Contratação simples",
};

export const plans: Plan[] = [
  {
    slug: "saude-ameplan",
    nome: "Ameplan Saúde",
    operadora: "Ameplan",
    slogan: "Parceria e confiança",
    categoria: "saude",
    categoriaLabel: CATEGORIA_LABEL.saude,
    chamada: "Cuidar da saúde é investir em quem faz a educação acontecer.",
    resumo: "Plano de saúde com condição especial para servidores associados ao Sinasefe-SP.",
    faixaPreco: "R$ 109,14/mês",
    precoDetalhe: "Planos a partir de R$ 109,14 por mês.",
    paraQuem: ["eu", "eu-dependentes", "familia"],
    regioes: ["capital", "grande-sp"],
    prioridades: ["preco", "simples"],
    destaques: ["Rede de qualidade", "Atendimento humanizado", "Cuidado que acompanha você"],
    cobertura: { consultas: true, exames: true, urgencia: true, rede: "Rede referenciada Ameplan" },
    condicaoParceria:
      "Condição exclusiva para associados do Sinasefe-SP, com consultoria especializada da Elih Seguros. Ameplan + Elih: proteção que acompanha o servidor dentro e fora do campus.",
    obs: "Valores e coberturas sujeitos a análise de perfil.",
    accent: "sky",
    flyerImg: "https://res.cloudinary.com/dfwjwo2mz/image/upload/v1784293773/Sinasefe_Vertical_Ameplan_vx9xf0.png",
    bannerImg: "https://res.cloudinary.com/dfwjwo2mz/image/upload/v1784282350/Sinasefe_Ameplan_xjik05.png",
    tags: ["Mais econômico", "Indicado para começar"],
  },
  {
    slug: "saude-sao-cristovao",
    nome: "São Cristóvão Saúde",
    operadora: "São Cristóvão Saúde",
    categoria: "saude",
    categoriaLabel: CATEGORIA_LABEL.saude,
    chamada: "Um plano completo para cuidar de quem você ama.",
    resumo: "Quatro categorias — Essencial, Conforto, Bem-estar e Select — com rede própria e credenciada.",
    faixaPreco: "R$ 232,81/mês",
    precoDetalhe: "Planos a partir de R$ 232,81/mês (categoria Essencial, adesão).",
    planoLabel: "Categoria Essencial (adesão)",
    paraQuem: ["eu-dependentes", "familia"],
    regioes: ["capital", "grande-sp", "interior"],
    prioridades: ["cobertura", "rede"],
    destaques: ["Rede própria e credenciada", "Referência em saúde e bem-estar", "Tradição e humanização"],
    cobertura: { consultas: true, exames: true, internacao: true, urgencia: true, rede: "Rede própria e credenciada — varia por categoria" },
    categorias: ["Essencial", "Conforto", "Bem-estar", "Select"],
    condicaoParceria:
      "Condição exclusiva para associados Sinasefe-SP, com consultoria Elih Seguros. Categorias: Essencial, Conforto, Bem-estar e Select. Valor inicial referente à categoria Essencial (adesão).",
    obs: "Valores e coberturas sujeitos a análise.",
    accent: "indigo",
    flyerImg: "https://res.cloudinary.com/dfwjwo2mz/image/upload/v1784293773/Sinasefe_Vertical_S%C3%A3o_Cristov%C3%A3o_bhvogo.png",
    bannerImg: "https://res.cloudinary.com/dfwjwo2mz/image/upload/v1784282351/Sinasefe_S%C3%A3o_Cristov%C3%A3o_x6h1bq.png",
    tags: ["Mais escolhido", "Para a família toda"],
  },
  {
    slug: "saude-hapvida",
    nome: "Hapvida Saúde",
    operadora: "Hapvida",
    categoria: "saude",
    categoriaLabel: CATEGORIA_LABEL.saude,
    chamada: "Mais prevenção e segurança para você e sua família.",
    resumo: "Mais prevenção e segurança para você e sua família todos os dias.",
    faixaPreco: "R$ 280,26/mês",
    precoDetalhe: "Plano Smart 200 SP a partir de R$ 280,26/mês.",
    planoLabel: "Smart 200 SP",
    paraQuem: ["eu", "eu-dependentes", "familia"],
    regioes: ["capital", "grande-sp"],
    prioridades: ["cobertura", "rede"],
    destaques: [
      "Plano familiar: cuidado para todos",
      "Mais prevenção e acompanhamento",
      "Mais segurança hoje e no amanhã",
    ],
    cobertura: { consultas: true, exames: true, internacao: true, urgencia: true, rede: "Rede Hapvida — São Paulo" },
    condicaoParceria:
      "Condição exclusiva para associados Sinasefe-SP, com consultoria Elih Seguros — curadoria premium.",
    obs: "Plano Smart 200 SP. Valores e coberturas sujeitos a análise.",
    accent: "teal",
    flyerImg: "https://res.cloudinary.com/dfwjwo2mz/image/upload/v1784293777/Sinasefe_Vertical_Hapvida_aqsuyo.png",
    bannerImg: "https://res.cloudinary.com/dfwjwo2mz/image/upload/v1784282351/Sinasefe_Hapvida_p4zz2e.png",
    tags: ["Cobertura reforçada", "Curadoria premium"],
  },
  {
    slug: "saude-bluemed",
    nome: "Blue Med Saúde",
    operadora: "Blue Med",
    slogan: "Saúde Consciente",
    categoria: "saude",
    categoriaLabel: CATEGORIA_LABEL.saude,
    chamada: "Vai viajar nas férias? Sua saúde vai junto.",
    resumo: "Cobertura na Capital e no Litoral — tranquilidade em casa e nas viagens.",
    faixaPreco: "R$ 183,18/mês",
    precoDetalhe: "A partir de R$ 183,18 por mês.",
    paraQuem: ["eu", "eu-dependentes", "familia"],
    regioes: ["capital", "litoral"],
    prioridades: ["cobertura", "simples"],
    destaques: ["Cobertura na Capital e no Litoral", "Atendimento humanizado", "Mais acesso, menos fila"],
    cobertura: { consultas: true, urgencia: true, rede: "Blue Med — Capital e Litoral" },
    condicaoParceria:
      "Condição exclusiva para associados Sinasefe-SP, com consultoria Elih Seguros. Com a Blue Med você conta com cobertura na Capital e no Litoral, para ter tranquilidade em casa e durante suas viagens.",
    accent: "sky",
    flyerImg: "https://res.cloudinary.com/dfwjwo2mz/image/upload/v1784293775/Sinasefe_Vertical_BlueMed_2_jb4vna.png",
    bannerImg: "https://res.cloudinary.com/dfwjwo2mz/image/upload/v1784282351/Sinasefe_BlueMed_yk6ej3.png",
    tags: ["Cobre litoral e capital", "Ideal para quem viaja"],
  },
  {
    slug: "odonto-dentalpar",
    nome: "DentalPar Master I",
    operadora: "DentalPar",
    slogan: "Sorrindo com você",
    categoria: "odonto",
    categoriaLabel: CATEGORIA_LABEL.odonto,
    chamada: "Sorrindo com você, da prevenção à ortodontia.",
    resumo: "Plano odontológico Master I completo: emergência 24h, ortodontia, endodontia e muito mais.",
    faixaPreco: "3× R$ 140 no cartão",
    precoDetalhe: "Por apenas 3× de R$ 140,00 no cartão or 3× de R$ 150,00 no boleto.",
    planoLabel: "Plano Odontológico Master I",
    pagamento: "3× de R$ 140,00 no cartão ou 3× de R$ 150,00 no boleto",
    paraQuem: ["eu", "eu-dependentes", "familia"],
    regioes: ["capital", "grande-sp", "litoral", "interior"],
    prioridades: ["cobertura", "simples"],
    destaques: ["Emergência e Urgências 24h", "Ortodontia e Endodontia inclusas", "9 frentes de cobertura"],
    cobertura: { consultas: true, urgencia: true, odonto: true, rede: "Rede odontológica credenciada" },
    coberturas: [
      "Emergência 24h",
      "Urgências 24h",
      "Consultas",
      "Radiografias",
      "Odontopediatria",
      "Periodontia",
      "Cirurgias",
      "Endodontia",
      "Ortodontia",
    ],
    condicaoParceria:
      "Condição exclusiva para associados Sinasefe-SP, com consultoria Elih Seguros. Plano Odontológico Master I.",
    accent: "teal",
    flyerImg: "https://res.cloudinary.com/dfwjwo2mz/image/upload/v1784294009/Sinasefe_Vertical_Dental_Par_kpbiwn.png",
    bannerImg: "https://res.cloudinary.com/dfwjwo2mz/image/upload/v1784282351/Sinasefe_DentalPar_fzwn9j.png",
    tags: ["Inclui ortodontia", "Cobertura completa"],
  },
  {
    slug: "vida-mag",
    nome: "MAG Seguro de Vida",
    operadora: "MAG Seguros",
    categoria: "vida",
    categoriaLabel: CATEGORIA_LABEL.vida,
    chamada: "Proteção para o futuro de quem você ama.",
    resumo: "Seguro de vida MAG em parceria com o Sinasefe-SP e consultoria Elih Seguros.",
    faixaPreco: "R$ 60/mês",
    precoDetalhe: "Seguro de vida MAG a partir de R$ 60,00 mensais.",
    planoLabel: "Planos a partir de R$ 60,00 mensais.",
    paraQuem: ["eu", "familia"],
    regioes: ["capital", "grande-sp", "litoral", "interior"],
    prioridades: ["preco", "simples"],
    destaques: [
      "Proteção para o que mais importa",
      "Tranquilidade para viver o presente",
      "Segurança para o futuro da família",
    ],
    cobertura: { rede: "Cobertura nacional" },
    condicaoParceria:
      "Condição exclusiva para associados do Sinasefe-SP, com consultoria Elih Seguros. Em parceria com o Sindicato dos servidores federais da educação de São Paulo.",
    obs: "Valores referentes ao plano Essencial 60. Condições e coberturas sujeitas a análise.",
    accent: "indigo",
    flyerImg: "https://res.cloudinary.com/dfwjwo2mz/image/upload/v1784293772/Sinasefe_Vertical_Mag_p4jxgl.png",
    bannerImg: "https://res.cloudinary.com/dfwjwo2mz/image/upload/v1784282351/Sinasefe_Mag_sz1wzz.png",
    tags: ["Mais acessível", "Tranquilidade para a família"],
  },
];

export function getPlan(slug: string): Plan | undefined {
  return plans.find((p) => p.slug === slug);
}
