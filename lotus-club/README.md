# Lotus Club Jiu Jitsu Guaratinguetá — Site 3D Scroll

Site da unidade de Guaratinguetá da Lotus Club Jiu Jitsu, em versão imersiva com scroll 3D
(substituiu a LP anterior, que continua no histórico do git).

- **Túnel das faixas** (sticky 3D): anéis nas cores das faixas atravessam a câmera no scroll
- **Flor de lótus 3D** em Three.js que desabrocha conforme o scroll (`src/components/LotusCanvas.tsx`)
- **Hero com órbitas 3D**, tatame em perspectiva, cards com tilt e marquee de avaliações
- Paleta preta e branca (cores da equipe); as cores das faixas aparecem só na jornada

Stack: React 19 + Vite + Tailwind v4 + Motion + Lenis + Three.js (react-three-fiber).

## Rodar

```bash
npm install
npm run dev
```

Build: `npm run build` · Lint: `npm run lint`

## Estrutura

- `src/sections/` — Hero, BeltJourney (túnel das faixas), Manifesto (lótus 3D), Modalities,
  Professors, Reviews, Faq, Local, ContactCTA
- `src/components/` — Navbar, Footer, Marquee, TiltCard, LotusMark, LotusCanvas
- `src/data/content.ts` — textos, modalidades, professores, avaliações, FAQ, endereço,
  horários e links de WhatsApp
- `src/lib/useLenis.ts` — scroll suave

## Antes de publicar

Conteúdos que dependem de confirmação com a academia (ver briefing):

- Grade completa de horários por turma
- Valores de mensalidade e planos
- Nome completo e graduação dos professores (Diego, Ana Júlia e Mestre Simões)
- Fotos oficiais da unidade (as atuais são imagens de banco Pexels/Unsplash)
- Logo oficial da filial
- Endereço do Centro (R. Comendador João Galvão, 99) — hoje o principal exibido é Beira Rio I

Os links de WhatsApp usam `(12) 98806-1233` e mensagens pré-preenchidas por assunto.

## Deploy (Vercel)

Projeto existente da Lotus Club: Root Directory `lotus-club`, Framework **Vite**.
