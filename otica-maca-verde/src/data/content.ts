const wa = (phone: string, message: string) =>
  `https://wa.me/${phone}?text=${encodeURIComponent(message)}`

const MENSAGEM = 'Olá! Vim pelo site da Óticas Maçã Verde e quero agendar um atendimento.'

export const links = {
  whatsappLorena: wa('5512981117692', MENSAGEM),
  whatsappGuaratingueta: wa('5512981808028', MENSAGEM),
  whatsappCachoeira: wa('5512930857173', MENSAGEM),
  whatsappParcerias: wa(
    '5511999464595',
    'Olá! Quero saber sobre convênios e parcerias corporativas com a Óticas Maçã Verde.',
  ),
  clubeVip: 'https://whatsapp.com/channel/0029Vb750Dj3bbV3FkKhpb0S',
  instagram: 'https://www.instagram.com/oticasmacaverde/',
  facebook: 'https://www.facebook.com/oticamacaverde',
  tiktok: 'https://www.tiktok.com/@oticasmacaverde',
  youtube: 'https://www.youtube.com/@oticasmacaverde',
  linktree: 'https://linktr.ee/oticasmacaverde',
}

export const nav = [
  { label: 'A Maçã', href: '#sobre' },
  { label: 'Experiência', href: '#experiencia' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Unidades', href: '#unidades' },
  { label: 'Contato', href: '#contato' },
]

const maps = (query: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`

export type Unit = {
  id: string
  name: string
  role: 'Matriz' | 'Filial'
  address: string
  phoneLabel: string
  hours: string
  whatsapp: string
}

export const units: Unit[] = [
  {
    id: 'lorena',
    name: 'Lorena',
    role: 'Matriz',
    address: 'R. Dr. Rodrigues de Azevedo, 12 · Centro',
    phoneLabel: '(12) 98111-7692',
    hours: 'Seg–Sex 9h–18h · Sáb 9h–13h',
    whatsapp: links.whatsappLorena,
  },
  {
    id: 'guaratingueta',
    name: 'Guaratinguetá',
    role: 'Filial',
    address: 'R. Com. João Galvão, 27/31 · Centro',
    phoneLabel: '(12) 98180-8028',
    hours: 'Seg–Sex 9h–18h · Sáb 9h–13h',
    whatsapp: links.whatsappGuaratingueta,
  },
  {
    id: 'cachoeira',
    name: 'Cachoeira Paulista',
    role: 'Filial',
    address: 'R. Bernardino de Campos, 200 · Centro',
    phoneLabel: '(12) 93085-7173',
    hours: 'Seg–Sex 9h–18h · Sáb 9h–13h',
    whatsapp: links.whatsappCachoeira,
  },
]

export const mapsLink = (unit: Unit) => maps(`Óticas Maçã Verde ${unit.name} SP`)

export type Service = {
  icon: 'glasses' | 'eye' | 'focus' | 'sun' | 'truck' | 'handshake'
  title: string
  text: string
}

export const services: Service[] = [
  {
    icon: 'glasses',
    title: 'Óculos de grau',
    text: 'Armações de marcas que você reconhece, ajustadas ao seu rosto de verdade — não ao manequim.',
  },
  {
    icon: 'eye',
    title: 'Lentes de contato',
    text: 'Especialistas em LC. Adaptação acompanhada de perto, do primeiro par ao uso de todo dia.',
  },
  {
    icon: 'focus',
    title: 'Multifocais personalizadas',
    text: 'Perto, longe e tudo que fica no meio. Uma lente desenhada para o seu jeito de viver.',
  },
  {
    icon: 'sun',
    title: 'Óculos de sol',
    text: 'Proteção UV de verdade, com o formato e o estilo que combinam com você.',
  },
  {
    icon: 'truck',
    title: 'Delivery',
    text: 'Escolheu pelo WhatsApp? A gente leva até a sua porta. Atende todo o Vale.',
  },
  {
    icon: 'handshake',
    title: 'Convênios',
    text: 'Benefícios para você e para a sua empresa. Chama e confere se o seu convênio atende.',
  },
]

export const stats = [
  { value: '25+', label: 'anos no ramo óptico' },
  { value: '3', label: 'unidades no Vale' },
  { value: '1.000+', label: 'avaliações no Google' },
]

export const testimonials = [
  {
    quote:
      'Atendimento nota mil! A moça que me atendeu foi super atenciosa e me ajudou a escolher a armação perfeita.',
    name: 'Renata S.',
    city: 'Lorena',
  },
  {
    quote:
      'Ótimo atendimento e entrega rápida. Meu óculos chegou antes do prazo e com ajuste perfeito.',
    name: 'João P.',
    city: 'Guaratinguetá',
  },
  {
    quote:
      'Encontrei minha multifocal aqui depois de errar em outra ótica. Me explicaram tudo com paciência.',
    name: 'Marta C.',
    city: 'Cachoeira Paulista',
  },
]
