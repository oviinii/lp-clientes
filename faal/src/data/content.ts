export const WHATSAPP_DISPLAY = '(19) 97422-8124'
export const WHATSAPP_NUMBER = '5519974228124'
export const PHONE_DISPLAY = '(19) 3444-3240'
export const EMAIL = 'contato.comercial@faalsp.edu.br'
export const ADDRESS = 'Av. Engenheiro Antonio Eugênio Lucatto, 2515, Vila Camargo, Limeira-SP'
export const ADDRESS_FULL = `${ADDRESS}, CEP 13486-085`

export const PORTAL_ALUNO_URL =
  'http://186.250.213.211:8080/unimestre2/projetos/nucleo/uteis/login.php'
export const DIPLOMA_DIGITAL_URL =
  'http://186.250.213.211:8080/gestao/public/consulta-publica/diploma'
export const DIPLOMA_FISICO_URL =
  'http://186.250.213.211:8080/gestao/public/consulta-publica/diploma/cpf'
export const FACEBOOK_URL = 'https://www.facebook.com/faallimeira'
export const INSTAGRAM_URL = 'https://www.instagram.com/faallimeira/'
export const MAPS_EMBED_URL =
  'https://maps.google.com/maps?q=Av.%20Engenheiro%20Antonio%20Eug%C3%AAnio%20Lucatto%2C%202515%2C%20Vila%20Camargo%2C%20Limeira%2C%20SP&t=m&z=16&output=embed'

export const LOGO_HEADER =
  'https://faal.com.br/wp-content/uploads/2020/09/logo-colorido-faal.png'
export const LOGO_FOOTER =
  'https://faal.com.br/wp-content/uploads/2025/05/logo2.png'
export const BANNER_PRINCIPAL =
  'https://faal.com.br/wp-content/uploads/2025/05/BANNER-site-principal.png'
export const SLIDER2_BG =
  'https://faal.com.br/wp-content/uploads/2026/10/BG.png'
export const SLIDER2_PESSOAS =
  'https://faal.com.br/wp-content/uploads/2026/10/PESSOAS.png'
export const FACHADA_URL =
  'https://faal.com.br/wp-content/uploads/2026/08/fachada-FAAL-1-scaled.png'
export const BANNER_VESTIBULAR_URL =
  'https://faal.com.br/wp-content/uploads/2026/10/BANNER-VESTIBULAR.png'
export const VIDEO_INSTITUCIONAL_ID = 'gqsjcvbGObw'

export function whatsappLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

export const STATS = [
  { value: '8', label: 'cursos de graduação' },
  { value: '100%', label: 'foco na prática' },
  { value: '3', label: 'níveis: grad., pós e extensão' },
  { value: '2027', label: 'vestibular aberto' },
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

/** Depoimentos publicados na página antiga de Vestibular (faal.com.br/vestibular/). */
export const DEPOIMENTOS = [
  {
    name: 'Rafaela de Souza',
    text: '“A Faal abriu minha mente e me deu esse suporte, e hoje tenho certeza que posso ir mais longe profissionalmente devido ao conteúdo aprendido, mais uma vez, sou grata aos anos que passei na FAAL.”',
  },
  {
    name: 'Paula Borges',
    text: '“Através da graduação consegui uma oportunidade de estágio, onde graças ao conteúdo adquirido na FAAL e a minha força de vontade, conquistei efetivação e reconhecimento.”',
  },
]
