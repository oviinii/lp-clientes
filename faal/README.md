# Faal — Faculdade de Administração e Artes de Limeira

Site a partir do redesign (UX Pilot) com as cores, imagens e páginas reais do
site antigo (faal.com.br).

## Paleta (site antigo)

- Azul-marinho `#002B4A` — títulos, rodapé, botões principais
- Azul royal `#222F95` — links de menu, destaques, rótulos
- Amarelo `#FBCB05` — botão de inscrição (Vestibular 2027), chamadas
- Azul `#009BDB` — botão de formulário
- Verde `#0DC152` — WhatsApp
- Fundo branco / `#F3F3F3` nas seções alternadas

## Rotas (hash routing)

Institucionais: `#/` · `#/a-faculdade` (história completa, Portaria MEC
1.688/2001, missão/visão/valores, objetivos I–XI, corpo dirigente e ouvidoria
com formulário + regulamento em PDF) · `#/cpa` · `#/politica-de-privacidade` ·
`#/consulta-de-diploma` (links para os sistemas antigos de diplomas digitais/
físicos) · `#/vestibular` · `#/contato` (mapa embed)

Listagens: `#/graduacao` · `#/pos-graduacao` · `#/extensao`
(filtro por área na Graduação; cards com as imagens reais de cada curso)

Detalhes dos cursos (textos, atos legais, grade/conteúdo programático e vídeos
extraídos das páginas antigas — ver `src/data/courses.ts`):

- `#/cursos/<slug>` — 8 graduações (caixa período/duração/tipo/ato legal,
  botão Grade Curricular, vídeo do YouTube, Sobre/Objetivos/Metodologia/
  Mercado/Estágio conforme a página antiga)
- `#/pos-graduacao/<slug>` — Marketing Digital, MBA Empresarial,
  Psicologia Organizacional
- `#/extensao/<slug>` — Auriculoterapia, Reiki, Atendimento que Vende,
  Vendas de Alta Performance, Excel Básico, Excel Avançado, Libras, SketchUp
  (flyer, Sobre, Para quem é, certificado, conteúdo programático por encontro
  e formulário de interesse)

Cards das listagens e da home linkam para as páginas individuais.
Formulários (contato, interesse, vestibular, ouvidoria e rodapé) abrem o
WhatsApp de matrículas `(19) 97422-8124` com a mensagem pronta.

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

## Observações de conteúdo

- As imagens são servidas direto de `faal.com.br/wp-content/uploads/…`
  (URLs exatas do site antigo). Os flyers de Excel Básico/Avançado, Libras e
  SketchUp — sem link na relação enviada — são os arquivos originais das
  próprias páginas antigas desses cursos.
- A página antiga `/cpa/` exibia o conteúdo de “A Faculdade” (com shortcodes
  vazando na tela e lorem ipsum nos cards de equipe). A página `#/cpa`
  reproduz os textos institucionais reais publicados ali (história/missão/
  visão/valores/corpo dirigente), **sem inventar** composição da CPA,
  documentos ou fotos.
- Ouvidoria: a página antiga `/a-faculdade/` assina a Profª. Kênia Sousa
  Silva Lyra; a cópia antiga de `/cpa/` assina a Profª. Gilmara Ragazzo.
  Exibimos a Profª. Gilmara Ragazzo, conforme instrução do cliente.
- Design de Moda: a página antiga indica **2,5 anos, Tecnólogo, Portaria
  SeRES nº 36/2017** (o resumo enviado dizia 4 anos/Bacharelado/Portaria
  267/2017, que são os dados do Design Gráfico). Prevaleceu a página antiga.
