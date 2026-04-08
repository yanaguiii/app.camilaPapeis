# Camila Papeis

Site institucional da **Camila Comercio de Papeis**, distribuidora de papeis fundada em 1996, com mais de 25 anos de experiencia no mercado grafico.

## Stack

- **Nuxt 3** — Framework Vue com SSR/SSG
- **Tailwind CSS** — Estilizacao utilitaria
- **GSAP** — Animacoes (hero timeline)
- **Lenis** — Smooth scroll
- **@vueuse/motion** — Animacoes declarativas em Vue
- **@nuxt/image** — Otimizacao de imagens

## Paginas

| Rota | Descricao |
|---|---|
| `/` | Home — hero, cadastro, cards de destaque, CTA |
| `/sobre` | Sobre a Empresa — missao, visao, valores |
| `/produtos` | Catalogo de produtos com filtro por categoria |
| `/informacoes/fibra` | Sentido da fibra do papel |
| `/informacoes/formatos` | Tabela de formatos padronizados |
| `/informacoes/formatos-usados` | Formatos mais usados |
| `/informacoes/pesos` | Tabelas de peso dos papeis |
| `/informacoes/dicas` | Dicas de impressao e manuseio |
| `/orcamento` | Formulario de solicitacao de orcamento |

## Estrutura

```
app/
  components/
    AppHeader.vue        # Header fixo com glassmorphism no scroll
    AppFooter.vue        # Footer com contato e navegacao
    InfoLayout.vue       # Layout compartilhado das paginas de informacao
  composables/
    useScrollAnimation.ts # Helpers GSAP reutilizaveis
  layouts/
    default.vue          # Layout principal
  pages/                 # Rotas automaticas do Nuxt
  plugins/
    lenis.client.ts      # Smooth scroll + sync com GSAP ScrollTrigger
  assets/css/
    tailwind.css         # Estilos base, transicoes de pagina, reveal animations
public/
  images/                # Imagens dos produtos e do site
```

## Setup

```bash
npm install
```

## Desenvolvimento

```bash
npm run dev
```

O servidor inicia em `http://localhost:3000`.

## Build para producao

```bash
npm run build
npm run preview
```
