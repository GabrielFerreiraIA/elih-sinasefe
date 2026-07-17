import { brand } from "../config/brand";

/** Número oficial de atendimento (DDI 55 + DDD + número). */
export const WHATSAPP_NUMBER =
  import.meta.env.VITE_WHATSAPP_NUMBER ?? brand.whatsapp;

export interface QuoteContext {
  planoNome?: string;
  nome?: string;
  cidade?: string;
  paraQuem?: string;
  faixaEtaria?: string;
}

/** Monta o link wa.me com uma mensagem pré-preenchida e contextual. */
export function buildWhatsappLink(ctx: QuoteContext = {}): string {
  const linhas: string[] = [];
  linhas.push(
    ctx.planoNome
      ? `Olá! Sou ${brand.union.associadoLabel} e tenho interesse no *${ctx.planoNome}*.`
      : `Olá! Sou ${brand.union.associadoLabel} e gostaria de uma cotação dos benefícios.`
  );
  if (ctx.nome) linhas.push(`Meu nome é ${ctx.nome}.`);
  if (ctx.cidade) linhas.push(`Cidade: ${ctx.cidade}.`);
  if (ctx.paraQuem) linhas.push(`Para: ${ctx.paraQuem}.`);
  if (ctx.faixaEtaria) linhas.push(`Faixa etária: ${ctx.faixaEtaria}.`);
  linhas.push("Pode me enviar a condição especial?");

  const texto = encodeURIComponent(linhas.join("\n"));
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${texto}`;
}
