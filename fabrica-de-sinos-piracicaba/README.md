# Fábrica de Sinos Piracicaba

Site recriado a partir de https://fabricadesinospiracicaba.com.br/ com redesign visual mantendo a paleta original (dourados `#AF832B / #CFAE53 / #ECCE79 / #FFE9AB`, grafite `#242424 / #161616` e branco) e todo o conteúdo do site original: as mesmas páginas, os mesmos textos e as mesmas imagens.

## Páginas

- `/` — Home (PT-BR): hero, produtos e serviços, projetos realizados, sobre nós, visita/contato, formulário
- `/es` — versão em espanhol da home (página original `/fabrica-de-sinos-piracicaba-es/`)
- `/blog` — listagem dos posts (página original da categoria)
- `/blog/<slug>` — os 6 posts do blog, com o texto integral

Navegação por hash (`#/`, `#/es`, `#/blog`, `#/blog/<slug>`) para manter o build estático de uma única página.

## Desenvolvimento local

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Deploy na Vercel

Novo projeto a partir de `lp-clientes`, Root Directory `fabrica-de-sinos-piracicaba`, Framework **Vite**.
