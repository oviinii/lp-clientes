# Óticas Maçã Verde — LP 3D Scroll

Landing page da **Óticas Maçã Verde** (Lorena, Guaratinguetá e Cachoeira Paulista), com scroll
cinematográfico em 3D: túnel de lentes, óculos girando em 360° e cards com tilt.

Stack: React 19 + Vite + Tailwind v4 + Motion + Lenis + Three.js (react-three-fiber).

A seção "A armação" usa um **modelo 3D real** da armação (geometria Three.js: aro extrudado,
lentes com material de vidro iridescente, ponte, dobradiças e hastes), girando 360° conforme o
scroll. A ilustração CSS dos óculos serve de fallback enquanto o chunk 3D carrega.

## Desenvolvimento

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Deploy (Vercel)

Novo projeto a partir da `main` do repo `lp-clientes`, Root Directory `otica-maca-verde`,
Framework **Vite**.

## Dados do cliente

- **WhatsApp / unidades:** Lorena (12) 98111-7692 · Guaratinguetá (12) 98180-8028 ·
  Cachoeira Paulista (12) 93085-7173 (em `src/data/content.ts`)
- **Clube VIP:** canal do WhatsApp oficial
- **Instagram:** [@oticasmacaverde](https://www.instagram.com/oticasmacaverde/)
- **Site atual:** https://oticasmacaverde.com.br/

## Pendências antes de publicar

- [ ] Trocar os depoimentos por avaliações reais do Google (os atuais são placeholders)
- [ ] Confirmar horários e endereço da unidade Guaratinguetá
- [ ] Se o cliente tiver o modelo 3D (GLB) de uma armação real, trocar o modelo procedural em `src/components/GlassesCanvas.tsx`
- [ ] Configurar domínio (sugestão: `otica.oticasmacaverde.com.br` ou domínio próprio)
