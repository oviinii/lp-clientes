export const HANDLE = '@yatrembjj'
export const INSTAGRAM_URL = 'https://www.instagram.com/yatrembjj'
export const KEISEI_URL = 'https://www.instagram.com/keiseico'

export const NAV = [
  { href: '#historia', label: 'História' },
  { href: '#titulos', label: 'Títulos' },
  { href: '#acao', label: 'Em ação' },
  { href: '#parceiros', label: 'Parceiros' },
] as const

export const STATS = [
  { value: '+100 kg', label: 'Pesadíssimo' },
  { value: '1997', label: 'Goiânia, GO' },
  { value: '2017', label: 'Faixa preta' },
  { value: 'Scissor', label: 'A quebra-nozes' },
] as const

export const MARQUEE = [
  'Seguimos',
  'Mais uma missão',
  'Trem na linha',
  'Nasci pra lutar',
  'Toda honra e glória a Deus',
] as const

export const STOPS = [
  {
    year: '4 anos',
    title: 'Capoeira',
    text: 'Primeiro tatame, com o pai mestre no assunto.',
  },
  {
    year: '8 anos',
    title: 'Jiu-Jitsu em casa',
    text: 'O pai começa a treinar e ensina o filho. A faixa azul nasce daí.',
  },
  {
    year: 'Goiânia',
    title: 'Boi Marques e judô',
    text: 'Troca a academia do pai pela de Fernando "Boi" Marques, a melhor da cidade na época. Judô até a faixa roxa.',
  },
  {
    year: 'São Paulo',
    title: 'Almeida JJ e NS Brotherhood',
    text: 'Temporadas na capital sem cortar o laço com Goiânia.',
  },
  {
    year: '2021',
    title: 'Dream Art / Fratres',
    text: 'Mandou mensagem, passou na triagem e entrou no projeto.',
  },
  {
    year: '2025',
    title: 'Escola Melqui Galvão',
    text: 'Mica Galvão, Baby Shark e os irmãos Sodré no mesmo tatame.',
  },
  {
    year: 'Hoje',
    title: 'Na linha',
    text: 'ACBJJ, BJJ Stars e o circuito que chama. Goiânia continua em casa.',
  },
] as const

export const FICHA = [
  ['Categoria', 'Pesadíssimo · +100,5 kg'],
  ['Faixa preta desde', '2017'],
  ['Promotores', 'Ubiratam dos Santos e Fernando "Boi" Marques'],
  ['Assinatura', 'Scissor choke (quebra-nozes)'],
  ['Base', 'Goiânia, GO'],
  ['Hoje', 'Escola Melqui Galvão'],
] as const

export const LINEAGE =
  'Mitsuyo Maeda → Carlos Gracie → Carlson Gracie → André Pederneiras → Fernando Marques → Paulo Henrique → Ubiratam dos Santos → Yatan Bueno'

type TitleEntry = { event: string; result: string }
type TitleGroup = { year: string; note?: string; entries: TitleEntry[] }

export const TITLE_GROUPS: TitleGroup[] = [
  {
    year: '2024',
    entries: [
      { event: 'Pan IBJJF', result: 'Ouro' },
      { event: 'Europeu IBJJF', result: 'Prata' },
    ],
  },
  {
    year: '2023',
    entries: [
      { event: 'AJP Grand Slam · Abu Dhabi', result: 'Ouro' },
      { event: 'AJP Grand Slam · Londres', result: 'Ouro' },
      { event: 'Pan IBJJF', result: 'Prata' },
    ],
  },
  {
    year: '2022',
    entries: [
      { event: 'AJP World Pro · Abu Dhabi', result: 'Ouro' },
      { event: 'AJP Grand Slam · Rio', result: 'Ouro' },
      { event: 'Europeu IBJJF', result: 'Prata e bronze' },
    ],
  },
  {
    year: 'ACBJJ',
    note: 'Circuito sem teste USADA',
    entries: [
      { event: 'Super Cup', result: 'Ouro' },
      { event: 'Melhores finalizações', result: 'Destaque' },
    ],
  },
  {
    year: 'Base',
    note: 'Faixas coloridas',
    entries: [
      { event: 'Mundial CBJJE (roxa)', result: 'Ouro' },
      { event: 'Brasileiro CBJJ (juvenil)', result: 'Ouro' },
    ],
  },
]

export const ORGS = ['IBJJF', 'AJP', 'ACBJJ', 'BJJ Stars'] as const

export const ACTION_CARDS = [
  {
    n: '01',
    word: 'Quebra nozes',
    title: 'A quebra-nozes',
    text: 'Scissor choke em competição.',
    theme: 'signal',
  },
  {
    n: '02',
    word: 'Pressão',
    title: 'Pressão de pesadíssimo',
    text: 'O peso que cansa antes da finalização.',
    theme: 'bone',
  },
  {
    n: '03',
    word: 'Pódio',
    title: 'Dia de pódio',
    text: 'O que ninguém vê antes do ouro.',
    theme: 'ink',
  },
] as const

export const VALUES = [
  {
    n: '01',
    title: 'Fé',
    text: 'Toda honra e glória a Deus. Na vitória, no treino e no dia em que nada dá certo.',
  },
  {
    n: '02',
    title: 'Família',
    text: 'Esposa, filhos, pai e mãe. O trem carrega o que é de casa.',
  },
  {
    n: '03',
    title: 'Processo',
    text: 'Lesão, cirurgia, retorno. Mais uma missão, nunca o último capítulo.',
  },
] as const

export const FAQ = [
  {
    q: 'Qual é a categoria dele?',
    a: 'Pesadíssimo, acima de 100,5 kg (+222 lb). Faixa preta desde o fim de 2017.',
  },
  {
    q: 'Onde ele treina hoje?',
    a: 'Na Escola Melqui Galvão, com Mica Galvão, Baby Shark e os irmãos Sodré.',
  },
  {
    q: 'Ele pode competir no IBJJF?',
    a: 'Hoje não. A suspensão da USADA termina em julho de 2027. Até lá, ele compete no ACBJJ, no BJJ Stars e em outros circuitos.',
  },
  {
    q: 'E o título mundial de 2024?',
    a: 'Foi cassado depois do teste positivo. O ouro ficou com Pedro "Bom Bom" Alex.',
  },
  {
    q: 'Como chamar pra um seminário ou patrocínio?',
    a: 'Direct no @yatrembjj é o caminho mais rápido.',
  },
] as const
