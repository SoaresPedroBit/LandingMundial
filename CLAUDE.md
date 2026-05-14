# Mundial Peças — Landing Page

Landing page de página única para a Mundial Peças, loja de auto peças em Foz do Iguaçu (20 anos de mercado). Objetivo único: converter tráfego do Instagram em conversas no WhatsApp. Não é e-commerce — a loja real é o Mercado Livre, o site só direciona.

## Stack

- **Astro 5** + **TypeScript** (strict)
- **Tailwind CSS v4** via `@tailwindcss/vite`
- **`@tabler/icons-react`** para ícones (somente onde renderizar React)
- **Build target:** static (`output: 'static'`)
- **Deploy:** upload do `dist/` para `public_html` da Hostinger via FTP/SFTP
- **Package manager:** pnpm

## Comandos

- `pnpm dev` — dev server em `localhost:4321`
- `pnpm build` — gera site estático em `dist/`
- `pnpm preview` — preview do build de produção
- `pnpm check` — `astro check` para erros de TS/Astro

## Estrutura

```
src/
├── content/          # dados (team.ts, products.ts, posts.ts) — única fonte de verdade
├── components/
│   ├── sections/     # .astro — uma por seção da página
│   ├── ui/           # componentes reutilizáveis (Button, Card, Badge)
│   └── interactive/  # .tsx — só quando precisar de JS no cliente
├── layouts/
│   └── Layout.astro  # shell com <head>, meta tags, JSON-LD
├── styles/
│   └── global.css    # @import tailwindcss + @theme com tokens da marca
└── pages/
    └── index.astro   # única página
```

## Convenções

- **Nomenclatura:** kebab-case para arquivos `.astro`, PascalCase para componentes
- **Conteúdo:** sempre em `src/content/*.ts` — NUNCA hardcode arrays dentro de componentes
- **Copy:** português brasileiro, tom informal mas profissional (espelha o Instagram da loja)
- **Tailwind:** prefira valores arbitrários (`bg-[#0c2340]`) sobre extender o tema, exceto pelas cores da marca que estão tokenizadas
- **Ícones:** Tabler via React island só onde for inevitável; em `.astro` puro use SVG inline (mais leve)
- **WhatsApp:** sempre usar `https://wa.me/55459XXXXXXXX?text=` com mensagem URL-encoded; nunca colocar número direto no markup
- **Imagens:** usar `<Image />` do `astro:assets` com `loading="lazy"` exceto no hero

## Tokens de cor da marca (definidos em `src/styles/global.css` via `@theme`)

- `--color-brand-navy: #0c2340` — header, footer, texto primário
- `--color-brand-lime: #C0DD97` — selos, accents
- `--color-brand-lime-dark: #173404` — texto sobre lime
- `--color-whatsapp: #25D366` — exclusivo para CTAs de WhatsApp
- `--color-surface: #f7f6f1` — bg alternado de seção

## SEO (não negociável)

- `lang="pt-BR"` no `<html>`
- JSON-LD do tipo `LocalBusiness` no Layout com endereço, horário, telefone, geo
- Open Graph + Twitter Card com imagem do hero
- Sitemap via `@astrojs/sitemap`
- Meta description única por seção (no escopo de uma SPA: uma global bem feita)

## O que NÃO fazer

- Sem backend, sem API routes, sem SSR — tudo estático
- Sem formulário de contato — só links wa.me
- Sem CSS-in-JS — Tailwind only
- Sem `client:load` em componentes — usar `client:visible` ou `client:idle`
- Sem imagens >200KB — otimizar antes de adicionar
- Sem sombras (shadow-*) ou gradientes — design flat conforme identidade da marca. **Exceção:** gradient overlay sobre a foto do hero (escurecimento esquerda→direita para legibilidade do texto).
- Não criar componente novo sem antes verificar se `ui/` já tem
- Não auto-atualizar este arquivo — me consulte antes de adicionar regras

## Deploy

1. `pnpm build`
2. Upload do conteúdo de `dist/` pra `public_html` no painel da Hostinger (ou via SFTP)
3. SSL: ativar Let's Encrypt no painel da Hostinger (grátis)
4. Apontar domínio no painel
