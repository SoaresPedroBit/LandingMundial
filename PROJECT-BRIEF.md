# Mundial Peças — Project Brief

Documento de referência. Não vai pro Claude Code automaticamente — você consulta quando precisar e copia trechos pros prompts.

---

## 1. Resumo do projeto

Página única (landing) que converte tráfego do Instagram em conversa no WhatsApp dos vendedores. Não é loja — a loja é o Mercado Livre. Cada CTA aponta pra `wa.me/...` ou pro link da MLB.

**Público:** dono de carro em Foz do Iguaçu que precisa de peça e prefere falar com humano antes de comprar.

**Métrica de sucesso:** cliques em "Falar com vendedor" / visitas.

---

## 2. Design tokens

### Cores

| Token | Hex | Uso |
|---|---|---|
| `brand-navy` | `#0c2340` | Header, footer, texto primário, hero bg |
| `brand-navy-soft` | `#a8c4e8` | Texto secundário sobre navy |
| `brand-lime` | `#C0DD97` | Selos, ícones de seção, post bg |
| `brand-lime-dark` | `#173404` | Texto sobre lime |
| `brand-yellow` | `#FAC775` | Accents alternativos em posts |
| `whatsapp` | `#25D366` | Exclusivo CTAs WhatsApp |
| `surface` | `#f7f6f1` | Bg de seção alternada |
| `border-soft` | `#e8e6e0` | Borders de card |

### Tipografia

- **Font family:** Inter (Google Fonts) ou system-ui
- **Headings:** weight 500 (medium), nunca 700 (bold)
- **Body:** weight 400, line-height 1.6
- **Tamanhos:** seguir escala default do Tailwind (text-sm, text-base, text-lg, text-xl, text-2xl, text-3xl)

### Espaçamento

- Padding de seção: `py-12` mobile / `py-16` desktop
- Padding horizontal: `px-5` mobile / `px-8` desktop / `max-w-6xl mx-auto` no container

### Border radius

- Cards: `rounded-xl` (12px)
- Botões: `rounded-lg` (8px)
- Badges/pills: `rounded-full`

---

## 3. Conteúdo da página (copy em PT-BR)

### Header
- Logo: ícone globo + texto "Mundial Peças"
- Subtítulo do logo: "Auto Peças · Foz do Iguaçu"
- Nav: Início | Equipe | Sobre
- CTA: 🟢 "WhatsApp Vendedores" — scroll suave até a seção `#equipe` (usuário escolhe vendedor pela face/especialidade)

### Hero
- Badge: `20 anos no mercado`
- Headline: **Cuidamos do seu carro como se fosse o nosso**
- Subhead: Peças de qualidade, orientação especializada e atendimento direto com nossos vendedores em Foz do Iguaçu.
- CTA primário: 🟢 Falar com vendedor
- CTA secundário: 🛒 Loja Mercado Livre
- Trust badges: 🚚 Entrega grátis em Foz | 💳 Parcelamento | 🛡️ Peças com garantia

### Equipe (5 cards, fotos geradas por IA na pose de referência)

Os 5 são vendedores de balcão. O vendedor exclusivo do Mercado Livre tem número separado e não aparece na seção Equipe — é referenciado apenas pelos CTAs da loja ML.

```ts
// src/content/team.ts (placeholder — você ajusta com dados reais dos 5 vendedores de balcão)
export const team = [
  {
    nome: "João Carlos",
    especialidade: "Linha leve · 12 anos de casa",
    whatsapp: "5545999990001",
    mensagemPadrao: "Olá João, vim pelo site da Mundial Peças",
    foto: "/team/joao.webp",
  },
  {
    nome: "Ricardo Silva",
    especialidade: "Linha pesada · diesel",
    whatsapp: "5545999990002",
    mensagemPadrao: "Olá Ricardo, vim pelo site da Mundial Peças",
    foto: "/team/ricardo.webp",
  },
  {
    nome: "Marcos Andrade",
    especialidade: "Suspensão e freios",
    whatsapp: "5545999990003",
    mensagemPadrao: "Olá Marcos, vim pelo site da Mundial Peças",
    foto: "/team/marcos.webp",
  },
  {
    nome: "(definir)",
    especialidade: "(definir)",
    whatsapp: "5545999990004",
    mensagemPadrao: "Olá, vim pelo site da Mundial Peças",
    foto: "/team/vendor4.webp",
  },
  {
    nome: "(definir)",
    especialidade: "(definir)",
    whatsapp: "5545999990005",
    mensagemPadrao: "Olá, vim pelo site da Mundial Peças",
    foto: "/team/vendor5.webp",
  },
];

// Vendedor exclusivo do Mercado Livre — usado apenas pelos CTAs da loja ML.
export const vendorMercadoLivre = {
  whatsapp: "5545999990006",
  mensagemPadrao: "Olá, vi a loja Mundial Peças no Mercado Livre",
};
```

### Loja Mercado Livre (4 produtos featured)

```ts
// src/content/products.ts
export const featuredProducts = [
  { nome: "Filtro de óleo",   preco: "R$ 38,90",  icone: "engine",  url: "..." },
  { nome: "Pastilha de freio", preco: "R$ 89,00",  icone: "disc",    url: "..." },
  { nome: "Lâmpada farol",     preco: "R$ 24,50",  icone: "bulb",    url: "..." },
  { nome: "Bateria 60Ah",      preco: "R$ 459,00", icone: "battery", url: "..." },
];

export const storeUrl = "https://lista.mercadolivre.com.br/_CustId_XXXX";
```

### Sobre nós
- Eyebrow: SOBRE NÓS
- Título: **20 anos ajudando você a cuidar do seu carro**
- Corpo: A Mundial Peças nasceu em Foz do Iguaçu com a missão de oferecer peças de qualidade aliadas a uma orientação especializada. Aqui você não compra no escuro: nossa equipe te orienta antes, durante e depois.
- Stats: `20+ anos de mercado` | `800+ posts publicados` | `894 seguidores`
- Vídeo: placeholder (1:24) — gravar ou montar com reels do Instagram

### Instagram (6 posts mais recentes)
- Eyebrow: 📷 NO INSTAGRAM
- Título: Últimos posts @mundial.pecas.foz
- CTA: Seguir
- Pode ser hardcoded inicialmente; futuramente integrar com API do Instagram

### Footer
- Coluna esquerda: logo + tagline + 4 ícones de rede social (Instagram, Facebook, WhatsApp, TikTok)
- Coluna direita (2 sub-colunas):
  - **Contato:** WhatsApp principal (sorteia entre os 5 vendedores de balcão a cada clique — opção A acordada), telefone fixo, email
  - **Localização:** endereço, horário Seg-Sex 8h-18h, Sábado 8h-12h
  - maps com a localização
- Copyright: © 2026 Mundial Peças

### Botão flutuante WhatsApp
- Fixo no canto inferior direito, todas as resoluções
- Aparece a partir de 200px de scroll (não competir com hero)
- Aciona um vendedor de balcão aleatório a cada clique (mesma lógica do WhatsApp principal do footer)

---

## 4. Fases de implementação

### Fase 1 — Scaffold (1 sessão)
Bootstrap do projeto, configurar Tailwind v4 com tokens, layout vazio, primeiro deploy estático funcionando.

**Critério de pronto:** `pnpm dev` abre uma página em branco no estilo da marca (bg `brand-navy`, texto branco "Em breve"), build gera `dist/`.

### Fase 2 — Estrutura visual (1-2 sessões)
Header + Hero + Footer + sistema de seções (bg alternando entre branco e `surface`), responsivo mobile-first.

**Critério de pronto:** mobile e desktop com header, hero completo, footer, espaçamentos batendo com o mockup.

### Fase 3 — Seções de conteúdo (1-2 sessões)
Equipe → Loja Mercado Livre → Sobre → Instagram. Dados puxando de `src/content/`. Fotos placeholder enquanto a IA não fica pronta.

**Critério de pronto:** todas as seções renderizam, todos os CTAs apontam pra URLs reais (ou placeholder claro), zero hardcode de dados em componente.

### Fase 4 — Polimento (1 sessão)
- JSON-LD LocalBusiness no Layout
- Sitemap + robots.txt
- Open Graph image
- WhatsApp float button com aparição via scroll
- Animações sutis de entrada de seção (`prefers-reduced-motion` respeitado)
- Lighthouse audit → mira em 95+ em todas as métricas

### Fase 5 — Deploy
- `pnpm build`
- Upload `dist/` via SFTP pro `public_html`
- Ativar Let's Encrypt na Hostinger
- Apontar domínio
- Testar em mobile real

---

## 5. Primeiro prompt pro Claude Code (Fase 1)

Cole isso no Claude Code quando estiver na pasta vazia do projeto. Antes, salve `CLAUDE.md` e `PROJECT-BRIEF.md` na raiz.

```
Leia CLAUDE.md e PROJECT-BRIEF.md antes de começar.

Tarefa: bootstrap do projeto seguindo a Fase 1 do PROJECT-BRIEF.md.

1. Inicializar projeto Astro 5 com TypeScript strict usando pnpm
2. Adicionar Tailwind CSS v4 via @tailwindcss/vite (não usar o plugin antigo @astrojs/tailwind)
3. Adicionar @astrojs/sitemap
4. Criar src/styles/global.css com @import "tailwindcss" e um @theme com os tokens da marca de CLAUDE.md
5. Criar src/layouts/Layout.astro com <html lang="pt-BR">, meta tags básicas (description, OG), e slot pra conteúdo
6. Criar src/pages/index.astro usando Layout, mostrando uma página em branco com bg brand-navy e texto branco "Mundial Peças — em construção" centralizado
7. Criar src/content/ com arquivos vazios team.ts, products.ts, posts.ts (só placeholder de tipo)
8. Configurar astro.config.mjs com site URL placeholder e o plugin do sitemap
9. Adicionar .gitignore padrão Astro + dist/ + .vscode/
10. Rodar pnpm dev e confirmar que abre

NÃO crie nenhuma seção ainda (sem Header, sem Hero, etc.). Só a fundação. Mostre o file tree quando terminar.
```

---

## 6. Segundo prompt (Fase 2)

```
Vamos pra Fase 2 do PROJECT-BRIEF.md: estrutura visual.

Construa em ordem, parando pra eu revisar entre cada um:
1. Header (src/components/sections/Header.astro) seguindo o copy do brief
2. Footer (src/components/sections/Footer.astro)
3. Hero (src/components/sections/Hero.astro) com gradient overlay esquerda→direita conforme descrito

Use Tailwind, mobile-first, sem JS no cliente. Para os ícones, use SVG inline do Tabler Icons (https://tabler.io/icons) — não importe biblioteca React ainda.

Importe os componentes em src/pages/index.astro nessa ordem: Header → Hero → Footer.

Pare depois do Hero e me mostre antes de continuar.
```

---

## 7. TODO antes de codar (você precisa ter em mãos)

- [ ] Domínio configurado/comprado na Hostinger
- [ ] Acesso SFTP da Hostinger (host, user, senha, porta)
- [ ] Números reais de WhatsApp dos 5 vendedores de balcão + 1 do Mercado Livre (com DDD e código do país: `55459XXXXXXXX`)
- [ ] URL real da loja Mundial Peças no Mercado Livre
- [ ] CNPJ + endereço completo + telefone fixo (pro JSON-LD e footer)
- [ ] 5 fotos dos vendedores de balcão (geradas por IA ou fotos reais)
- [ ] Logo da Mundial Peças em SVG ou PNG transparente (alta resolução)
- [ ] Foto da loja (fachada e/ou interior) pro hero
- [ ] Print/IDs dos 6 últimos posts do Instagram que devem aparecer

---

## 8. Decisões já tomadas (não revisitar a menos que mude algo)

- Stack: Astro 5 + TS + Tailwind v4 (não Next.js, não Vite)
- Hospedagem: Hostinger shared, static files via SFTP
- Contato: exclusivamente links wa.me, sem formulário
- Página: SPA estática, navegação por âncora
- Idioma: pt-BR somente nesta versão (versões EN/ES podem vir depois)

---

## 9. Backlog de melhorias (pós-MVP)

- Integração real com API do Instagram (Graph API ou serviço tipo Behold)
- A/B test do headline do hero
- Tracking: GA4 + Meta Pixel pra rastrear cliques nos WhatsApps
- Versões EN/ES (Foz tem turismo)
- Página `/peças/[categoria]` se virar SEO de cauda longa
- Schema de FAQ se aparecer dúvidas recorrentes
