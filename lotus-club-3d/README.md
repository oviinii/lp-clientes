# Lotus Club Jiu Jitsu Guaratinguetá — Site 3D Scroll

Versão imersiva da LP da Lotus Club (Guaratinguetá), com scroll 3D:

- **Túnel das faixas** (sticky 3D): anéis nas cores das faixas atravessam a câmera no scroll
- **Flor de lótus 3D** em Three.js que desabrocha conforme o scroll (`src/components/LotusCanvas.tsx`)
- **Hero com órbitas das faixas** em 3D e parallax
- Cards de modalidades e professores com tilt 3D, marquee de avaliações e tatame em perspectiva

A LP original em produção continua intacta em `../lotus-club/`.

Stack: React 19 + Vite + Tailwind v4 + Motion + Lenis + Three.js (react-three-fiber).

## Rodar

```bash
npm install
npm run dev
```

Build: `npm run build` · Lint: `npm run lint`

## Conteúdo

- `src/data/content.ts` — textos, modalidades, professores, avaliações, FAQ, endereço,
  horários e links de WhatsApp (copiados do projeto original)
- `src/sections/` — Hero, BeltJourney (túnel), Manifesto (lótus 3D), Modalities,
  Professors, Reviews, Faq, Local, ContactCTA

## Antes de publicar

Mantenha as pendências do projeto original (`../lotus-club/README.md`):
grade de horários por turma, valores de mensalidade, nome completo/graduação dos
professores, fotos oficiais, logo da filial e confirmação do endereço do Centro.

## Deploy (Vercel)

Novo projeto a partir da `main` do repo `lp-clientes`, Root Directory `lotus-club-3d`,
Framework **Vite**.
