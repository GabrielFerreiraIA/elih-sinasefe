# Portal de Benefícios Sinasefe-SP × Elih Seguros

Portal **mobile-first + PWA** da parceria **Sinasefe-SP × Elih Seguros**: banner principal
renderizado → filtros inteligentes → vitrine de produtos → página de cada produto (com banner
e flyer próprios) → cotação via quiz + WhatsApp, com envio de leads para **n8n → Supabase**.

Público: servidores federais da educação (docentes e TAE do IFSP) associados ao Sinasefe-SP.

Estética do **Novo Design System Elih** (azul-marinho `#011246` + branco, tipografia
Plus Jakarta Sans · Nunito). **Sem vermelho, sem neon.** Projeto **independente** — pronto
para subir sozinho no GitHub e deployar na Vercel.

## Rodando

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # build de produção em /dist (gera PWA)
npm run preview    # serve o build localmente
```

Deploy: qualquer host estático (Vercel/Netlify). SPA — servir `index.html` em toda rota
(o `vercel.json` já faz o rewrite).

### Deploy na Vercel

O `.env` é **gitignored** (não vai para o GitHub). Configure no painel da Vercel as variáveis
em **Settings → Environment Variables**:

| Variável | Valor |
|---|---|
| `VITE_WHATSAPP_NUMBER` | `5511988053269` (DDI+DDD+número) |
| `VITE_LEAD_WEBHOOK_URL` | URL do webhook n8n (→ Supabase) |

Sem elas o build funciona, mas a cotação cai só no WhatsApp.

## O que muda em relação ao portal-base (SEESP)

Este portal compartilha o **DNA** do portal SEESP × Elih, com diferenças:

- **Marca / copy** centralizadas em [`src/config/brand.ts`](src/config/brand.ts) — nome do
  sindicato, categoria (servidores da educação), headlines do hero, tags de origem do lead.
- **Artes renderizadas** ([`src/components/ProductArt.tsx`](src/components/ProductArt.tsx)):
  banner principal e flyer de cada produto são desenhados na tela com o design system —
  **sem dependência de imagens externas**. Para usar uma arte real, preencha `flyerImg` /
  `bannerImg` no produto em [`src/data/plans.ts`](src/data/plans.ts).
- **Seção-assinatura**: `Depoimentos` (prova social) — diferencia visualmente do portal SINDACS.

## Conteúdo (fonte da verdade)

- **Produtos:** [`src/data/plans.ts`](src/data/plans.ts) — operadoras, preços, coberturas,
  cor de destaque (`accent`) e condição da parceria.
- **Marca e headlines:** [`src/config/brand.ts`](src/config/brand.ts).
- **Depoimentos:** [`src/components/Depoimentos.tsx`](src/components/Depoimentos.tsx)
  *(ilustrativos — substituir pelos reais).*

## Leads (`.env`)

```bash
VITE_WHATSAPP_NUMBER=5511988053269   # WhatsApp de cotação (DDI+DDD+número)
VITE_LEAD_WEBHOOK_URL=               # webhook n8n que persiste no Supabase
```

Sem `VITE_LEAD_WEBHOOK_URL`, a cotação funciona **só pelo WhatsApp**. Com a URL, o quiz faz
`POST` do payload canônico (`source: "portal-sinasefe-sp"`, `tag: "SINASEFE-SP"`). O n8n
recebe o payload completo e grava na tabela `leads` do Supabase — ver o mapeamento de campos
no portal-base (`docs/payload-padrao.md` / `docs/crm-campos.md`).

## Estrutura

```
src/
  config/    brand.ts (identidade) · accents.ts (paletas das artes)
  data/      plans.ts (produtos)
  lib/       cn · whatsapp · lead · leadPayload · cnpj · filter · motion
  components/ Navbar · Hero · FlyerCarousel · PlanGrid · WhyElih · Depoimentos ·
              CotacaoSection · QuoteBar · QuoteForm · Footer · CoBrand · ProductArt · ui/
  pages/     Home · PlanDetail (/plano/:slug)
```

Stack: Vite + React + TypeScript + Tailwind 3 + Framer Motion + vite-plugin-pwa.
