export const WHATSAPP_NUMBER = '5512988061233'
export const WHATSAPP_DISPLAY = '(12) 98806-1233'

export const INSTAGRAM_URL = 'https://www.instagram.com/lotusclubjiujitsuguaratingueta/'

export const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Rua+Benedito+Matos+Chaves,+220,+Beira+Rio+I,+Guaratinguet%C3%A1'
export const MAPS_EMBED =
  'https://www.google.com/maps?q=Rua+Benedito+Matos+Chaves,+220,+Beira+Rio+I,+Guaratinguet%C3%A1&output=embed'

export const ADDRESS = {
  street: 'Rua Benedito Matos Chaves, 220 — Beira Rio I',
  city: 'Guaratinguetá — SP · CEP 12517-540',
  landmark: 'Próximo ao Supermercado Colinas',
  hours: 'Seg a Sex · 09h às 21h | Sáb · 09h às 11h',
}

export const HOURS = [
  { days: 'Segunda a Sexta', time: '09h às 21h' },
  { days: 'Sábado', time: '09h às 11h' },
  { days: 'Domingo', time: 'Fechado' },
]

export function waLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

export const WA = {
  geral: waLink('Olá! Vim pelo site e quero conhecer a Lotus Club Jiu Jitsu Guaratinguetá 🥋'),
  experimental: waLink(
    'Olá! Quero agendar minha aula experimental GRATUITA na Lotus Club Jiu Jitsu Guaratinguetá 🥋',
  ),
  kids: waLink('Olá! Quero informações sobre o Jiu-Jitsu Infantil (a partir de 2/4 anos) na Lotus Club 🙌'),
  feminino: waLink('Olá! Quero informações sobre a turma feminina da Lotus Club Guaratinguetá 💪'),
  adulto: waLink('Olá! Quero começar no Jiu-Jitsu adulto na Lotus Club Guaratinguetá 🥋'),
  muaythai: waLink('Olá! Quero saber mais sobre as aulas de Muay Thai da Lotus Club 🥊'),
  yoga: waLink('Olá! Quero saber mais sobre as aulas de Yoga da Lotus Club 🧘'),
  competicao: waLink('Olá! Quero saber sobre a equipe de competição da Lotus Club Guaratinguetá 🏆'),
  duvidas: waLink('Olá! Tenho algumas dúvidas e gostaria de mais informações 🌿'),
}

const px = (id: number, w = 900) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`

export const IMAGES = {
  hero: px(5485637, 1600),
  heroDetail: px(38732379, 900),
  kids: px(7988362, 900),
  feminino: px(8612524, 900),
  adulto: px(11740029, 900),
  muaythai: px(39779063, 900),
  yoga: 'https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?q=80&w=900&auto=format&fit=crop',
  beneficios: px(38732385, 1000),
  diferenciais: px(38732383, 1000),
  professores: px(8612465, 1600),
  competicao: px(15545735, 1200),
  competitionDark: px(38909642, 1000),
  belt: px(38718035, 900),
  respectful: px(38732380, 900),
}

export type Modality = {
  tag: string
  title: string
  age: string
  description: string
  items: string[]
  cta: string
  ctaHref: string
  image: string
}

export const MODALITIES: Modality[] = [
  {
    tag: 'Kids',
    title: 'Jiu-Jitsu Infantil',
    age: 'A partir de 2 ou 4 anos',
    description:
      'As crianças aprendem se movendo, brincando e ganhando confiança. Aqui o foco é disciplina com carinho, respeito e muita diversão no tatame.',
    items: ['Turmas por faixa etária', 'Coordenação e equilíbrio', 'Confiança e socialização', 'Kimono cedido nos primeiros treinos'],
    cta: 'Quero matricular meu filho',
    ctaHref: WA.kids,
    image: IMAGES.kids,
  },
  {
    tag: 'Feminino',
    title: 'Turma Feminina',
    age: 'A maior da região',
    description:
      'Um espaço seguro, acolhedor e sem julgamento para mulheres de todos os níveis. Treino de verdade, com respeito e uma equipe que cresce junto.',
    items: ['Iniciantes bem-vindas', 'Turma só de mulheres', 'Autodefesa e autoconfiança', 'Ambiente limpo e seguro'],
    cta: 'Quero conhecer a turma',
    ctaHref: WA.feminino,
    image: IMAGES.feminino,
  },
  {
    tag: 'Adulto',
    title: 'Jiu-Jitsu Adulto',
    age: 'Iniciante ao avançado',
    description:
      'Do primeiro dia à faixa preta: aula estruturada, professores atenciosos e treinos que cabem na sua rotina, de manhã ou à noite.',
    items: ['Masculino e misto', 'Todos os níveis', 'Treinos manhã e noite', 'Condicionamento e técnica'],
    cta: 'Começar agora',
    ctaHref: WA.adulto,
    image: IMAGES.adulto,
  },
  {
    tag: 'Muay Thai',
    title: 'Muay Thai',
    age: 'Com Mestre Simões',
    description:
      'A arte das oito armas com técnica, disciplina e respeito. Uma aula elogiada por quem treina e por quem acompanha de perto a evolução dos alunos.',
    items: ['Técnica e condicionamento', 'Iniciantes e avançados', 'Acompanhamento do Mestre Simões', 'Treino seguro e progressivo'],
    cta: 'Quero treinar Muay Thai',
    ctaHref: WA.muaythai,
    image: IMAGES.muaythai,
  },
  {
    tag: 'Bem-estar',
    title: 'Yoga',
    age: 'Corpo e mente',
    description:
      'Mobilidade, respiração e equilíbrio para complementar o treino — ou para começar ali mesmo, no seu ritmo.',
    items: ['Mobilidade e flexibilidade', 'Respiração e foco', 'Recuperação do corpo', 'Todos os níveis'],
    cta: 'Quero saber mais',
    ctaHref: WA.yoga,
    image: IMAGES.yoga,
  },
  {
    tag: 'Iniciantes',
    title: 'Primeiro Treino',
    age: 'Sem experiência? Perfeito.',
    description:
      'Você entra, é recebido pela equipe, recebe o kimono e acompanha a aula no seu ritmo. Ninguém é jogado no tatame sem cuidado.',
    items: ['Aula experimental gratuita', 'Kimono para os primeiros treinos', 'Turmas para todos os níveis', 'Sem pressão e sem ego'],
    cta: 'Agendar aula grátis',
    ctaHref: WA.experimental,
    image: IMAGES.beneficios,
  },
]

export const BENEFITS = [
  {
    title: 'Autoconfiança',
    text: 'Cada treino vencido vira segurança dentro e fora do tatame. É a mudança que aparece primeiro em casa, na escola e no trabalho.',
  },
  {
    title: 'Disciplina',
    text: 'Rotina, respeito e persistência. O Jiu-Jitsu ensina sem pregação: você aprende voltando na próxima aula.',
  },
  {
    title: 'Condicionamento',
    text: 'Corpo mais forte, mais leve e mais resistente. Treino de verdade, adaptado ao seu ritmo e à sua idade.',
  },
  {
    title: 'Foco e mente',
    text: 'Aqui você precisa pensar, respirar e agir. O resultado é concentração que acompanha o dia todo.',
  },
  {
    title: 'Caráter',
    text: 'Humildade para aprender e coragem para tentar de novo. Treinar junto é exercício de respeito e empatia.',
  },
  {
    title: 'Família',
    text: 'Pai, mãe, filhos e amigos evoluindo no mesmo lugar. Muito mais que uma academia: uma família em busca de evolução.',
  },
]

export const TEACHERS = [
  {
    initials: 'D',
    name: 'Professor Diego',
    role: 'Jiu-Jitsu · Adulto e Kids',
    text: 'Didático, paciente e presente. É o professor que transforma o primeiro treino em vontade de voltar na próxima semana.',
    tags: ['Atencioso', 'Didático', 'Com a turma'],
  },
  {
    initials: 'AJ',
    name: 'Ana Júlia',
    role: 'Jiu-Jitsu · Turma Feminina e Kids',
    text: 'Referência de acolhimento e técnica para as mulheres e crianças da academia. Conduz o treino com firmeza e cuidado.',
    tags: ['Acolhimento', 'Técnica', 'Turma feminina'],
  },
  {
    initials: 'S',
    name: 'Mestre Simões',
    role: 'Muay Thai',
    text: 'Muito elogiado pelos alunos, leva seriedade e respeito à arte do Muay Thai sem perder o ambiente leve da unidade.',
    tags: ['Muay Thai', 'Experiência', 'Respeito'],
  },
]

export const STATS = [
  { value: '5,0', label: 'no Google · 70+ avaliações' },
  { value: '5,0', label: 'no Wellhub · 31 avaliações' },
  { value: '1989', label: 'tradição da Lotus Club' },
  { value: 'Grátis', label: 'aula experimental' },
]

export const REVIEWS = [
  {
    quote: 'Ambiente extremamente acolhedor e familiar. Me senti em casa já no primeiro treino.',
    author: 'Avaliação no Google',
  },
  {
    quote: 'Professores Diego e Ana Júlia excelentes: atenciosos, didáticos e sempre de bom humor.',
    author: 'Avaliação no Google',
  },
  {
    quote: 'Melhor academia da região. Limpa, organizada e com aula de qualidade para todas as idades.',
    author: 'Avaliação no Google',
  },
  {
    quote: 'O Mestre Simões é sensacional. A aula de Muay Thai é uma das melhores que já fiz.',
    author: 'Avaliação de aluno',
  },
  {
    quote: 'Ideal para iniciantes e famílias. Meu filho ganhou confiança e disciplina em poucos meses.',
    author: 'Avaliação no Google',
  },
  {
    quote: 'Mais do que treino, é uma comunidade. Recomendo de olhos fechados.',
    author: 'Avaliação no Wellhub',
  },
]

export const GALLERY = [
  { src: IMAGES.kids, alt: 'Crianças treinando Jiu-Jitsu', label: 'Kids' },
  { src: IMAGES.feminino, alt: 'Mulheres treinando Jiu-Jitsu', label: 'Turma feminina' },
  { src: IMAGES.competicao, alt: 'Luta de Jiu-Jitsu em competição', label: 'Competições' },
  { src: IMAGES.adulto, alt: 'Aluno adulto ajustando o kimono', label: 'Adulto' },
  { src: IMAGES.muaythai, alt: 'Treino de Muay Thai', label: 'Muay Thai' },
  { src: IMAGES.respectful, alt: 'Alunas cumprimentando-se após o treino', label: 'Respeito' },
  { src: IMAGES.belt, alt: 'Detalhe do kimono e faixa de Jiu-Jitsu', label: 'Tradição' },
  { src: IMAGES.competitionDark, alt: 'Luta de Jiu-Jitsu em competição', label: 'Equipe' },
]

export const FAQ = [
  {
    q: 'A aula experimental é mesmo gratuita?',
    a: 'Sim. Você conhece a estrutura, entra no tatame e treina com a equipe sem compromisso. Chame no WhatsApp para escolher o melhor horário.',
  },
  {
    q: 'Preciso ter kimono para o primeiro treino?',
    a: 'Não. A Lotus Club cede o kimono para os primeiros treinos. Você fica livre para experimentar antes de decidir.',
  },
  {
    q: 'Aceita Gympass / Wellhub?',
    a: 'Sim, aceitamos Gympass e Wellhub. Fale com a equipe no WhatsApp para confirmar o plano e liberar seu acesso.',
  },
  {
    q: 'Quais os horários de treino?',
    a: 'De segunda a sexta, das 09h às 21h, e aos sábados das 09h às 11h. Temos treinos pela manhã e à noite para diferentes rotinas. A grade completa por turma é enviada no WhatsApp.',
  },
  {
    q: 'A academia fecha no fim do ano?',
    a: 'Não. A unidade não fecha no recesso de fim de ano e costuma ter treinos em feriados. Confirme a programação da semana no WhatsApp.',
  },
  {
    q: 'Crianças pequenas podem começar?',
    a: 'Podem. O infantil começa a partir de 2 ou 4 anos, com atividades adequadas para cada idade e muito cuidado dos professores.',
  },
  {
    q: 'Tenho que competir?',
    a: 'Não. Você pode treinar só pela saúde, pelo acolhimento ou pela transformação pessoal. Para quem quiser competir, a equipe tem resultados em GuaraFight e no Brasileiro da CBJJE.',
  },
]
