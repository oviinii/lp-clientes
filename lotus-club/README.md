# Lotus Club Jiu Jitsu Guaratinguetá — Landing Page

LP institucional da unidade de Guaratinguetá da Lotus Club Jiu Jitsu.

## Rodar

```bash
npm install
npm run dev
```

Build: `npm run build` · Lint: `npm run lint`

## Estrutura

- `src/sections/` — seções da página (Hero, Modalidades, Benefícios, Diferenciais, Professores, Resultados, Depoimentos, Galeria, Local, FAQ, CTA final)
- `src/components/` — Navbar, Footer, WhatsApp flutuante e Reveal
- `src/data/content.ts` — todos os textos, links de WhatsApp, endereço, horários, fotos e FAQ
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
