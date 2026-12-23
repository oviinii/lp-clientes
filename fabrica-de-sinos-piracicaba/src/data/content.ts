export type Lang = 'pt' | 'es'

export type PostSection = { heading: string; paragraphs: string[] }

export type Post = {
  slug: string
  title: string
  excerpt: string
  sections: PostSection[]
}

export type Service = {
  id: string
  title: string
  description: string
  image: string
  gallery?: string[]
  table?: string
  featured?: boolean
}

export type Project = { title: string; image: string }

export type Social = { label: string; href: string; icon: 'instagram' | 'youtube' }

export type SiteContent = {
  lang: Lang
  switchLabel: string
  switchTo: string
  switchHref: string
  nav: { label: string; id: string }[]
  navCta: string
  hero: {
    eyebrow: string
    title: string
    text: string
    cta: string
    secondary: string
    image: string
    inset: string
  }
  services: {
    eyebrow: string
    heading: string
    cta: string
    items: Service[]
  }
  workshop: { caption: string; images: string[] }
  projects: {
    eyebrow: string
    heading: string
    items: Project[]
    cta?: string
    background: string
  }
  about: {
    eyebrow: string
    heading: string
    paragraphs: string[]
    cta: string
    image: string
  }
  visit: {
    heading: string
    address: string
    cta: string
    map: string
  }
  contact: {
    heading: string
    intro: string
    fields: { name: string; phone: string; email: string; message: string; submit: string }
    success: string
  }
  footer: {
    tagline: string
    cnpj: string
    location: string
    phone: string
    phoneHref: string
    whatsapp: string
    whatsappHref: string
    address: string
    socials: Social[]
    copyright: string
    developedBy: string
    developedByHref: string
    navTitle: string
    contactTitle: string
    blog: string
  }
}

export const WHATSAPP_NUMBER = '5519987072420'

export function waLink(message: string) {
  return `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(message)}`
}

const MAP_QUERY = 'R. Ataulfo Alves, 155 - Higienópolis, Piracicaba - SP, 13424-370'
export const MAP_SRC = `https://maps.google.com/maps?q=${encodeURIComponent(MAP_QUERY)}&t=m&z=16&output=embed&iwloc=near`

const ADDRESS = 'R. Ataulfo Alves, 155 - Higienópolis, Piracicaba - SP, 13424-370'

export const site: Record<Lang, SiteContent> = {
  pt: {
    lang: 'pt',
    switchLabel: 'Traduzir',
    switchTo: 'ES',
    switchHref: '#/es',
    nav: [
      { label: 'Produtos e Serviços', id: 'servicos' },
      { label: 'Projetos Realizados', id: 'projetos' },
      { label: 'Sobre Nós', id: 'sobre' },
      { label: 'Contato', id: 'contato' },
    ],
    navCta: 'Fale conosco',
    hero: {
      eyebrow: 'Fábrica de Sinos e Objetos Litúrgicos · Piracicaba – SP',
      title:
        'Sistema de fabricação artesanal que garante máxima qualidade, durabilidade e a melhor sonoridade musical com 30 anos de garantia.',
      text: 'Nossos sinos podem ser instalados em ambientes internos e externos. A fabricação do contrapeso, que faz o balanceio dos sinos, são feitos com estrutura metálica, pintura automotiva, rolamentos e mancais blindados.',
      cta: 'Fale conosco',
      secondary: 'Nossos produtos e serviços',
      image: '/images/WhatsApp-Image-2026-03-05-at-16.55.30.jpeg',
      inset: '/images/fabricacao.png',
    },
    services: {
      eyebrow: 'Fábrica de Sinos e Objetos Litúrgicos',
      heading: 'Nossos Produtos e Serviços',
      cta: 'Solicite um orçamento',
      items: [
        {
          id: 'sinos-de-bronze',
          title: 'Fabricação de Sinos de Bronze',
          description: 'Sinos de 22 à 3.100 kg, personalizados com sonoridade musical.',
          image: '/images/sinos-de-bronze.png',
          featured: true,
        },
        {
          id: 'automacao',
          title: 'Automação de Sinos',
          description:
            'Acionamento automático, programação para batida e hora cheia e meia hora, além de poder utilizar o acionamento manual em dia com eventos.',
          image: '/images/automacao.png',
        },
        {
          id: 'relogios',
          title: 'Relógios de Torre',
          description:
            'Relógios de torre em tamanhos personalizados com automatização completa e sincronização com as badaladas dos sinos. Unindo funcionalidade e um design moderno, nosso relógio de torre é a melhor escolha para transformar seu ambiente em um marco de precisão e sofisticação.',
          image: '/images/relogios.png',
        },
        {
          id: 'refundicao',
          title: 'Refundição de Sinos',
          description:
            'Recuperação de sinos rachados, mantendo todos os ornamentos e descrições existentes. O sino fica novo como de primeira mão e com garantia.',
          image: '/images/refundicao.png',
        },
        {
          id: 'reforma',
          title: 'Reforma e Manutenção de Sinos',
          description:
            'Reforma de sinos através da técnica exclusiva de soldagem de sinos rachados. A manutenção pode ser realizada nas instalações da Sinos Piracicaba ou na própria torre do sino. Outras reformas que também realizamos: manutenção dos badalos, troca de contrapeso, reforma de cavaletes e limpeza.',
          image: '/images/reforma.png',
        },
        {
          id: 'objetos',
          title: 'Objetos Litúrgicos',
          description:
            'Peças litúrgicas diversas fundidas em bronze, alumínio e latão. Também utilizamos o processo de cera perdida onde conseguimos maior detalhamento das imagens.',
          image: '/images/objetos.png',
          gallery: [
            '/images/quadros.png',
            '/images/Castical.png',
            '/images/Estante-leitura.png',
            '/images/Agrupar-3.png',
            '/images/Agrupar-22.png',
            '/images/Agrupar-11.png',
            '/images/KIT-SINO-CONTRA-SIST.png',
          ],
        },
      ],
    },
    workshop: {
      caption: '',
      images: ['/images/IMG_8640-scaled.jpg', '/images/fundicao-ferro-1024x597-1.webp', '/images/12fev.jpg.jpeg'],
    },
    projects: {
      eyebrow: 'Projetos Realizados',
      heading: 'Conheça alguns trabalhos realizados',
      background: '/images/WhatsApp-Image-2025-06-11-at-13.38.40-4.jpeg',
      items: [
        {
          title: 'Instalação dos Sinos na Paróquia Nossa Senhora do Carmo do Frei Gilson',
          image: '/images/frei-gilson.png',
        },
        {
          title: 'Santuário do Sagrado Coração Misericordioso – Içara SC',
          image: '/images/icara-sc.png',
        },
        {
          title: 'Paróquia Nossa Senhora da Conceição – Tatuapé, São Paulo/SP',
          image: '/images/tatuape.png',
        },
      ],
    },
    about: {
      eyebrow: 'Fábrica de Sinos Piracicaba',
      heading: 'Sobre Nós',
      paragraphs: [
        'Localizada na cidade de Piracicaba, a 180 km da capital paulista, a Fábrica de Sinos Piracicaba tem como essência a tradição familiar e a realização de um sonho.',
        'Fundada e administrada por Marcos e Marcelo, pai e filho, a empresa se destaca pela dedicação e qualidade em cada projeto.',
        'Mais do que fabricar sinos, buscamos diariamente desenvolver soluções inovadoras, práticas e diferenciadas para atender às necessidades das Igrejas Católicas, sempre com compromisso e respeito à tradição.',
      ],
      cta: 'Fale agora com nossa equipe!',
      image: '/images/quem_somos_03.jpg',
    },
    visit: {
      heading: 'Faça-nos uma visita',
      address: ADDRESS,
      cta: 'Agende sua visita',
      map: MAP_SRC,
    },
    contact: {
      heading: 'Fale Conosco',
      intro:
        'Atendemos Piracicaba e todo o Brasil. Preencha o formulário ou fale direto com nossa equipe pelo WhatsApp.',
      fields: {
        name: 'Nome',
        phone: 'Telefone',
        email: 'Email',
        message: 'Mensagem',
        submit: 'Enviar',
      },
      success: 'Sua mensagem foi preparada no WhatsApp. Até já!',
    },
    footer: {
      tagline: 'Fabrica de Sinos e Objetos Litúrgicos',
      cnpj: 'CNPJ: 15.183.465/0001-00',
      location: 'SINOS PIRACICABA | PIRACICABA – SP',
      phone: '019 2533-2420',
      phoneHref: 'tel:551925332420',
      whatsapp: '19 98707-2420',
      whatsappHref: waLink('Olá, vim do Google e gostaria de mais informações'),
      address: ADDRESS,
      socials: [
        { label: 'Instagram', href: 'https://www.instagram.com/sinospiracicaba', icon: 'instagram' },
        { label: 'YouTube', href: 'https://www.youtube.com/@fabricasinospiracicaba', icon: 'youtube' },
      ],
      copyright: 'Copyright © 2026 Fábrica de Sinos Piracicaba Ltda, Todos os Direitos Reservados',
      developedBy: 'Desenvolvido por',
      developedByHref: 'https://www.kbza.com.br/',
      navTitle: 'Navegação',
      contactTitle: 'Contato',
      blog: 'Blog',
    },
  },
  es: {
    lang: 'es',
    switchLabel: 'Traducir',
    switchTo: 'PT',
    switchHref: '#/',
    nav: [
      { label: 'Productos y Servicios', id: 'servicos' },
      { label: 'Proyectos Realizados', id: 'projetos' },
      { label: 'Sobre Nosotros', id: 'sobre' },
      { label: 'Contacto', id: 'contato' },
    ],
    navCta: 'Hable con nosotros',
    hero: {
      eyebrow: 'Fábrica de Campanas y Objetos Litúrgicos · Piracicaba – SP',
      title:
        'Sistema de fabricación artesanal que garantiza la máxima calidad y durabilidad, el mejor sonido musical y 30 años de garantía.',
      text: 'Nuestras campanas se pueden instalar en interiores y exteriores. La fabricación del contrapeso, que equilibra las campanas, se realiza con estructura metálica, pintura automotriz, cojinetes y cojinetes blindados.',
      cta: 'Hable con nosotros',
      secondary: 'Nuestros productos y servicios',
      image: '/images/WhatsApp-Image-2026-03-05-at-16.55.30.jpeg',
      inset: '/images/fabricacao.png',
    },
    services: {
      eyebrow: 'Fábrica de Campanas y Objetos Litúrgicos',
      heading: 'Nuestros productos y servicios',
      cta: 'Solicitar presupuesto',
      items: [
        {
          id: 'sinos-de-bronze',
          title: 'Fabricación de campanas de bronce',
          description: 'Campanas de 22 a 3.100 kg, personalizadas con un sonido musical.',
          image: '/images/sinos-de-bronze.png',
          table: '/images/tabela_sinos_03.jpg',
          featured: true,
        },
        {
          id: 'automacao',
          title: 'Automatización de campanas',
          description:
            'Activación automática, programación por tiempos y horas completas y medias, además de poder utilizar la activación manual durante los eventos.',
          image: '/images/automacao.png',
        },
        {
          id: 'refundicao',
          title: 'Refundición de campanas',
          description:
            'Recuperación de campanas fisuradas, manteniendo todos los adornos y descripciones existentes. El timbre está como nuevo de primera mano y viene con garantía.',
          image: '/images/refundicao.png',
        },
        {
          id: 'reforma',
          title: 'Reparación y mantenimiento de campanas',
          description:
            'Rehabilitación de campanas mediante la técnica exclusiva de soldadura de campanas fisuradas. El mantenimiento puede realizarse en las instalaciones de Sinos Piracicaba o en el propio campanario. Otras reformas que también realizamos: mantenimiento de badajos, cambio de contrapesos, renovación de caballetes y limpieza.',
          image: '/images/reforma.png',
        },
        {
          id: 'objetos',
          title: 'Objetos litúrgicos',
          description:
            'Diversas piezas litúrgicas fundidas en bronce, aluminio y latón. También utilizamos el proceso de cera perdida donde obtenemos mayor detalle en las imágenes.',
          image: '/images/objetos.png',
          gallery: [
            '/images/quadros.png',
            '/images/Castical.png',
            '/images/Estante-leitura.png',
            '/images/Agrupar-3.png',
            '/images/Agrupar-22.png',
            '/images/Agrupar-11.png',
            '/images/KIT-SINO-CONTRA-SIST.png',
          ],
        },
        {
          id: 'relogios',
          title: 'Relojes',
          description:
            'Relojes de torre en tamaños personalizados con total automatización y sincronización con los repiques de las campanas.',
          image: '/images/relogios.png',
        },
      ],
    },
    workshop: {
      caption: '',
      images: ['/images/IMG_8640-scaled.jpg', '/images/fundicao-ferro-1024x597-1.webp', '/images/12fev.jpg.jpeg'],
    },
    projects: {
      eyebrow: 'Proyectos Realizados',
      heading: 'Descubre algunos de los trabajos realizados',
      cta: 'Hable con nosotros',
      background: '/images/WhatsApp-Image-2025-06-11-at-13.38.40-4.jpeg',
      items: [
        {
          title: 'Instalación de las Campanas en la Parroquia de Nossa Senhora do Carmo do Frei Gilson',
          image: '/images/frei-gilson.png',
        },
        {
          title: 'Parroquia Nuestra Señora de la Concepción, Tatuapé, São Paulo/SP',
          image: '/images/tatuape.png',
        },
        {
          title: 'Santuario del Sagrado Corazón Misericordioso – Içara SC',
          image: '/images/icara-sc.png',
        },
      ],
    },
    about: {
      eyebrow: 'Fábrica de Sinos Piracicaba',
      heading: 'Sobre nosotros',
      paragraphs: [
        'Ubicado en la ciudad de Piracicaba, a 180 km de la capital de São Paulo.',
        'Nuestras características básicas son la estructura familiar, basada en un sueño, un ideal, sus fundadores los señores Marcos y Marcelo, Padre e Hijo, administran la fábrica de campanas.',
        'Diferenciarnos de otras empresas, buscando cada día soluciones innovadoras, prácticas y revolucionarias para el desarrollo de productos para las Iglesias Católicas.',
      ],
      cta: '¡Habla con nuestro equipo ahora!',
      image: '/images/quem_somos_03.jpg',
    },
    visit: {
      heading: 'Haznos una visita',
      address: ADDRESS,
      cta: 'Programe su visita',
      map: MAP_SRC,
    },
    contact: {
      heading: 'Hable con nosotros',
      intro:
        'Atendemos Piracicaba y todo Brasil. Completa el formulario o habla directamente con nuestro equipo por WhatsApp.',
      fields: {
        name: 'Nombre',
        phone: 'Teléfono',
        email: 'Correo Electrónico',
        message: 'Mensaje',
        submit: 'Enviar',
      },
      success: 'Tu mensaje fue preparado en WhatsApp. ¡Hasta pronto!',
    },
    footer: {
      tagline: 'Fabrica de Sinos e Objetos Litúrgicos',
      cnpj: 'CNPJ: 15.183.465/0001-00',
      location: 'SINOS PIRACICABA | PIRACICABA – SP',
      phone: '019 2533-2420',
      phoneHref: 'tel:551925332420',
      whatsapp: '19 98707-2420',
      whatsappHref: waLink('Hola, vengo de Google y quisiera más información.'),
      address: ADDRESS,
      socials: [
        { label: 'Instagram', href: 'https://www.instagram.com/sinospiracicaba', icon: 'instagram' },
        { label: 'YouTube', href: 'https://www.youtube.com/@fabricasinospiracicaba', icon: 'youtube' },
      ],
      copyright: 'Copyright © 2026 Fábrica de Sinos Piracicaba Ltda, Todos los derechos reservados',
      developedBy: 'Desarrollado por',
      developedByHref: 'https://www.kbza.com.br/',
      navTitle: 'Navegación',
      contactTitle: 'Contacto',
      blog: 'Blog',
    },
  },
}
