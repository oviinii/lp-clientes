import {
  BookOpen,
  Briefcase,
  Brush,
  Hammer,
  Medal,
  Megaphone,
  Paintbrush,
  PenTool,
  Shirt,
  Sofa,
  TrendingUp,
  Users,
  Workflow,
  type LucideIcon,
} from 'lucide-react'

export const WHATSAPP_DISPLAY = '(19) 97422-8124'
export const WHATSAPP_NUMBER = '5519974228124'

export function whatsappLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

export type CourseArea = 'Gestão & Negócios' | 'Design & Artes'

export interface Course {
  name: string
  area: CourseArea
  description: string
  icon: LucideIcon
}

export const COURSES: Course[] = [
  {
    name: 'Administração',
    area: 'Gestão & Negócios',
    description: 'Formação para liderar organizações, finanças, pessoas e estratégia.',
    icon: TrendingUp,
  },
  {
    name: 'Marketing',
    area: 'Gestão & Negócios',
    description: 'Marcas, mercado, comunicação e estratégias digitais na prática.',
    icon: Megaphone,
  },
  {
    name: 'Processos Gerenciais',
    area: 'Gestão & Negócios',
    description: 'Otimização de rotinas, qualidade e eficiência operacional.',
    icon: Workflow,
  },
  {
    name: 'Recursos Humanos',
    area: 'Gestão & Negócios',
    description: 'Gestão de pessoas, cultura, recrutamento e desenvolvimento.',
    icon: Users,
  },
  {
    name: 'Design Gráfico',
    area: 'Design & Artes',
    description: 'Identidade visual, editorial, digital e comunicação criativa.',
    icon: PenTool,
  },
  {
    name: 'Design de Interiores',
    area: 'Design & Artes',
    description: 'Projeto de espaços, materiais, luz e experiência.',
    icon: Sofa,
  },
  {
    name: 'Design de Moda',
    area: 'Design & Artes',
    description: 'Criação, modelagem, tendências e coleções.',
    icon: Shirt,
  },
  {
    name: 'Artes Visuais',
    area: 'Design & Artes',
    description: 'Pesquisa, expressão artística e produção em diversas linguagens.',
    icon: Brush,
  },
]

export const STATS = [
  { value: '8', label: 'cursos de graduação' },
  { value: '100%', label: 'foco na prática' },
  { value: '3', label: 'níveis: grad., pós e extensão' },
  { value: '2027', label: 'vestibular aberto' },
]

export const METHOD = [
  {
    title: 'Aprenda',
    description: 'Base teórica sólida com professores experientes.',
    icon: BookOpen,
  },
  {
    title: 'Faça',
    description: 'Projetos, oficinas e casos reais em aula.',
    icon: Hammer,
  },
  {
    title: 'Atue',
    description: 'Preparo real para o mercado de trabalho.',
    icon: Briefcase,
  },
]

export const VALUES = [
  {
    title: 'Prática',
    description: 'Cada conceito vira projeto, oficina ou estudo de caso.',
    icon: Hammer,
  },
  {
    title: 'Diversidade de perfis',
    description: 'Metodologia que acolhe jeitos distintos de aprender.',
    icon: Users,
  },
  {
    title: 'Qualidade',
    description: 'Base pedagógica sólida em todos os cursos.',
    icon: Medal,
  },
]

export const POST_AREAS = [
  {
    title: 'Gestão e Negócios',
    description: 'Liderança, finanças, estratégia e projetos.',
    icon: Briefcase,
  },
  {
    title: 'Pessoas e Cultura',
    description: 'RH estratégico, clima e desenvolvimento.',
    icon: Users,
  },
  {
    title: 'Marketing e Comunicação',
    description: 'Marca, digital e experiência do cliente.',
    icon: Megaphone,
  },
  {
    title: 'Design',
    description: 'Gráfico, interiores e moda com visão de mercado.',
    icon: PenTool,
  },
  {
    title: 'Artes',
    description: 'Cultura visual, curadoria e processos criativos.',
    icon: Paintbrush,
  },
]

export const EXTENSION_COURSES = [
  {
    tag: 'Gestão',
    tone: 'coral' as const,
    title: 'Gestão Financeira Pessoal',
    description: 'Organize orçamento, metas e investimentos.',
  },
  {
    tag: 'Design',
    tone: 'sun' as const,
    title: 'Introdução ao Design Gráfico',
    description: 'Composição, cor e tipografia em projetos reais.',
  },
  {
    tag: 'Moda',
    tone: 'sun' as const,
    title: 'Oficina de Costura Criativa',
    description: 'Do molde à peça pronta, de forma prática.',
  },
  {
    tag: 'Marketing',
    tone: 'coral' as const,
    title: 'Marketing Digital para Pequenos Negócios',
    description: 'Redes sociais e vendas on-line sem complicação.',
  },
  {
    tag: 'Artes',
    tone: 'sun' as const,
    title: 'Desenho e Pintura',
    description: 'Técnicas básicas para expressar suas ideias.',
  },
  {
    tag: 'Interiores',
    tone: 'sun' as const,
    title: 'Decoração Sem Segredos',
    description: 'Transforme ambientes com planejamento simples.',
  },
]

export const VESTIBULAR_STEPS = [
  { number: '01', title: 'Inscreva-se', description: 'Preencha o formulário.' },
  { number: '02', title: 'Faça a prova', description: 'Agende o seu vestibular.' },
  { number: '03', title: 'Veja o resultado', description: 'Receba a aprovação.' },
  { number: '04', title: 'Matricule-se', description: 'Garanta sua vaga.' },
]

export const FAQ = [
  {
    question: 'Os cursos são presenciais?',
    answer: 'Sim, a graduação da Faal é presencial, em Limeira.',
  },
  {
    question: 'Como faço a matrícula?',
    answer: `Pelo WhatsApp ${WHATSAPP_DISPLAY} ou presencialmente na secretaria.`,
  },
  {
    question: 'Quais cursos posso escolher?',
    answer:
      'Administração, Marketing, Processos Gerenciais, RH, Design Gráfico, de Interiores, de Moda e Artes Visuais.',
  },
]
