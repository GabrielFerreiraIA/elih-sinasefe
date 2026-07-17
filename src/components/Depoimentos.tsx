import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import { Overline } from "./ui/GlassPanel";
import { inViewSection, stagger, staggerItem } from "../lib/motion";

/**
 * Seção-assinatura do portal Sinasefe-SP — prova social.
 * ⚠️ Depoimentos ilustrativos: substituir pelos reais quando disponíveis.
 */
const depoimentos = [
  {
    texto:
      "Sou docente do IFSP há 12 anos e sempre achei que plano bom era caro. A Elih achou uma condição pela metade do que eu pagava — e cuidou de toda a migração.",
    nome: "Prof. Marcelo A.",
    cargo: "Docente · IFSP Campus São Paulo",
  },
  {
    texto:
      "O que mais me surpreendeu foi o atendimento. Falei direto com uma consultora no WhatsApp, sem 0800, sem robô. Resolveu a inclusão da minha filha no mesmo dia.",
    nome: "Fernanda R.",
    cargo: "Técnica-Administrativa em Educação",
  },
  {
    texto:
      "Coloquei minha família no plano odontológico com ortodontia inclusa. Pelo valor de associado, saiu muito mais em conta do que qualquer cotação que eu tinha feito.",
    nome: "Roberto S.",
    cargo: "Servidor · IFSP Campus Guarulhos",
  },
];

export function Depoimentos() {
  return (
    <motion.section
      id="depoimentos"
      {...inViewSection}
      className="relative bg-neutral-50 py-20 sm:py-24 scroll-mt-24 overflow-hidden"
    >
      <div className="relative mx-auto max-w-6xl px-5">
        <div className="text-center">
          <Overline>Quem já aproveita</Overline>
          <h2 className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-display font-bold tracking-tight text-navy-950 text-balance">
            Servidores que já cuidam da saúde com a parceria.
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm sm:text-base text-neutral-600">
            Histórias de associados do Sinasefe-SP que encontraram a melhor condição com a curadoria da Elih.
          </p>
        </div>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-20px" }}
          className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {depoimentos.map((d) => (
            <motion.figure
              key={d.nome}
              variants={staggerItem}
              className="relative flex h-full flex-col rounded-3xl bg-white border border-neutral-200 p-7 shadow-[0_15px_40px_-20px_rgba(1,18,70,0.12)]"
            >
              <Quote className="h-8 w-8 text-navy-100" strokeWidth={1.5} aria-hidden />
              <blockquote className="mt-3 flex-1 text-[15px] leading-relaxed text-neutral-700">
                "{d.texto}"
              </blockquote>
              <figcaption className="mt-6 border-t border-neutral-100 pt-4">
                <div className="flex items-center gap-0.5 text-amber-400">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-current" strokeWidth={0} />
                  ))}
                </div>
                <p className="mt-2 font-display font-bold text-sm text-navy-950">{d.nome}</p>
                <p className="text-xs text-neutral-500">{d.cargo}</p>
              </figcaption>
            </motion.figure>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
}
