# Faal — Faculdade de Administração e Artes de Limeira

Site institucional construído a partir do design compartilhado no UX Pilot
(https://uxpilot.ai/s/2df03c40781df3b01ee4993c2063eccc) — 8 telas:

- `#/` Início
- `#/a-faculdade` A Faculdade
- `#/graduacao` Graduação (filtro por área funcional)
- `#/pos-graduacao` Pós-Graduação
- `#/extensao` Extensão
- `#/vestibular` Vestibular 2027 (formulário → WhatsApp)
- `#/contato` Contato (formulário → WhatsApp)
- `#/consulta-de-diploma` Consulta de Diploma

Stack: Vite + React + TypeScript + Tailwind CSS v4. Navegação multi-página via
hash routing (`src/lib/router.ts`), sem dependência extra de router.

## Desenvolvimento

```bash
npm install
npm run dev
```

## Build / deploy

```bash
npm run build
```

Projeto Vercel próprio com **Root Directory = `faal/`** (Framework: Vite).

## Integrações pendentes

- **Consulta de Diploma:** hoje valida formato de CPF/registro e retorna
  “não localizado” (nenhum dado inventado no front). Ligar ao endpoint real da
  secretaria em `src/pages/Diploma.tsx` (marcado com `TODO`).
- **Formulários** de Vestibular e Contato montam a mensagem e abrem o WhatsApp
  de matrículas `(19) 97422-8124` (`src/data/content.ts` → `whatsappLink`).
  Para receber por e-mail/CRM, trocar o `window.open` dos handlers por uma
  chamada à API.
- Endereço completo, e-mail institucional e redes sociais ainda não constam
  no design — adicionar em `src/components/Layout.tsx` (footer) quando a
  Faal fornecer.
