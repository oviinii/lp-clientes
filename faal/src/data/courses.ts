// Dados reais extraídos das páginas públicas antigas da FAAL (faal.com.br) em dez/2026.
// Graduação: /cursos/<slug>/ · Pós: /cursos/<slug>/ · Extensão: páginas individuais de curso.
// Grades e conteúdos programáticos vêm dos modais "Grade Curricular" / "Conteúdo Programático" do site antigo.

export interface TextSection {
  title: string
  paragraphs: string[]
}

export interface Semester {
  title: string
  rows: { name: string; hours: string }[]
  total?: string | null
}

export interface GradCourse {
  slug: string
  name: string
  area: 'Gestão & Negócios' | 'Design & Artes'
  image: string
  period: string
  duration: string
  type: string
  legalAct: string
  notice?: string | null
  youtubeId: string
  sections: TextSection[]
  gradeTitle: string
  grade: Semester[]
}

export interface PostCourse {
  slug: string
  name: string
  image: string
  subtitle: string
  sections: TextSection[]
}

export interface ExtensionSession {
  title: string
  date: string
  items: string[]
}

export interface ExtensionCourse {
  slug: string
  name: string
  image: string
  duration?: string | null
  teacher: string
  teacherBio: string
  investment?: string | null
  slogan: string
  about: string[]
  certificate?: string | null
  audience: string[]
  sessions: ExtensionSession[]
}

export const GRAD_COURSES: GradCourse[] = [
  {
    "slug": "administracao",
    "name": "Administração",
    "area": "Gestão & Negócios",
    "image": "https://faal.com.br/wp-content/uploads/2026/12/administracao.png",
    "period": "Noturno",
    "duration": "4 anos",
    "type": "Bacharelado",
    "legalAct": "Reconhecimento Renovado pela Portaria SeRES nº 267 de 3 de abril de 2017, publicada no D.O.U. de 04/04/2017.",
    "notice": null,
    "youtubeId": "5R7_dTDDQUE",
    "sections": [
      {
        "title": "Sobre o curso",
        "paragraphs": [
          "O curso possui disciplinas de Administração Estratégica; Administração Financeira; Administração Mercadológica; Administração Orçamentária e Controladoria; Administração da Produção e Materiais; Administração de Recursos Humanos; Administração do Sistema de Informações; Administração de Serviços; Direito; Economia; Logística e Matemática Financeira. Com essa característica, as possibilidades de emprego são ampliadas, permitindo aos profissionais formados pela FAAL atuarem em diversos segmentos do mercado de trabalho. O Curso Superior de Administração da Faculdade de Administração e Artes de Limeira visa formar pessoas com perfil flexível, sem medo de enfrentar desafios e mudanças, buscando formar o profissional íntegro, ético, líder e profundo questionador do status quo vigente."
        ]
      },
      {
        "title": "Mercado de Trabalho",
        "paragraphs": [
          "O campo de trabalho do administrador é um dos mais amplos do mercado, permite que ele tenha formação geral e ou especializada sem comprometer o espaço de atuação. O administrador é o profissional responsável pelo planejamento das estratégias e pelo gerenciamento do dia a dia de uma empresa. Ele ajuda a definir, a analisar e a cumprir as metas da organização.",
          "Trabalha em praticamente todos os departamentos, nos quais gere recursos financeiros, materiais, humanos e mercadológicos. Conduz as relações entre a empresa e os empregados, participando dos processos de seleção, admissão e demissão de funcionários, e do relacionamento com os sindicatos de cada categoria. Implementa planos de carreira e programas de benefícios. Coordena, ainda, os recursos materiais da companhia, controlando a compra e a estocagem de matérias-primas e produtos finais.",
          "No setor financeiro, cuida de orçamentos e fluxo de caixa. Também se envolve com a publicidade e o marketing, na promoção de vendas dos produtos ou serviços. Pode também o Administrador abrir negócio próprio, como empreendedor, ou trabalhar em empresas de consultoria e auditoria são outras possibilidades. Sul e Sudeste têm as melhores oportunidades, mas há trabalho em todo o país. A maioria das empresas contrata o profissional ainda durante a graduação como trainee; muitos são efetivados depois de formados."
        ]
      },
      {
        "title": "Atividades Complementares",
        "paragraphs": [
          "Contando com Resolução do Conselho Superior – CONSUP para regulamentar a temática, as atividades complementares correspondem às atividades extracurriculares que possibilitam ao aluno adquirir conhecimentos de interesse para sua formação pessoal e profissional, reconhecidos por meio de avaliação e que constituem um meio de ampliação de seu currículo, com experiências e vivências acadêmicas internas e/ou externas ao curso. A realização da carga horária mínima de 120 horas é um dos requisitos para que o graduando em Administração cole grau.",
          "As Atividades Complementares têm a finalidade de enriquecer o processo ensino-aprendizagem, privilegiando:",
          "a) A complementação da formação social e profissional;",
          "b) As atividades de disseminação de conhecimentos e prestação de serviços;",
          "c) As atividades de assistência acadêmica e de iniciação científica e tecnológica;",
          "d) As atividades desenvolvidas no âmbito de programas de difusão cultural.",
          "As Atividades Complementares compreendem três categorias: Atividades de Ensino, Atividades de Pesquisa e Atividades de Extensão."
        ]
      },
      {
        "title": "Estágio Curricular",
        "paragraphs": [
          "O Estágio Curricular é regulamentado pela Lei nº 11.788/2008 e tem por objetivo colocar o estudante em contato com o ambiente real de trabalho, através da prática de atividades técnicas, pré-profissionais.",
          "O Estágio Curricular do Curso Superior de Administração possui regulamento próprio, e é um dos requisitos para a colação de grau no curso, devendo ser realizado a partir da segunda metade do curso, ou seja, a partir 5º período, caracterizando que o aluno já possui conhecimentos básicos na área Administrativa. A carga horária mínima exigida é de 340 horas.",
          "O Estágio Curricular deve proporcionar a complementação do ensino e da aprendizagem, e planejado, executado, acompanhado e avaliado em conformidade com os currículos, programas e calendário escolar. Dessa forma, o estágio deve se constituir em instrumento de integração, de aperfeiçoamento técnico-científico e de relacionamento humano.",
          "A oportunidade de conhecer e experimentar situações reais dentro das organizações através do estágio possibilita um ganho extraordinário quanto ao aprendizado, avaliação do mercado do trabalho, ampliação da visão do universo de sua profissão, estabelecimento de relacionamentos profissionais e até mesmo, a possibilidade de uma contratação pela empresa.",
          "Atendendo à Legislação vigente e ao Projeto Pedagógico Institucional da Faculdade, seu acompanhamento sistemático é obrigatório através da orientação de um professor selecionado para integrar a escola e o aluno à empresa."
        ]
      }
    ],
    "gradeTitle": "Matriz Curricular do Curso de Bacharelado em Administração",
    "grade": [
      {
        "title": "1º Semestre",
        "rows": [
          {
            "name": "Comportamento Organizacional",
            "hours": "60"
          },
          {
            "name": "Comunicação Empresarial",
            "hours": "60"
          },
          {
            "name": "Introdução ao Direito",
            "hours": "30"
          },
          {
            "name": "Metodologia Científica",
            "hours": "60"
          },
          {
            "name": "Psicologia Aplicada a Administração",
            "hours": "30"
          },
          {
            "name": "Administração e Organização",
            "hours": "60"
          },
          {
            "name": "Comunicação e Informação",
            "hours": "80"
          }
        ],
        "total": null
      },
      {
        "title": "2º Semestre",
        "rows": [
          {
            "name": "Estatística I",
            "hours": "60"
          },
          {
            "name": "Matemática I",
            "hours": "60"
          },
          {
            "name": "Teoria Geral da Administração",
            "hours": "60"
          },
          {
            "name": "Consumo, Estética e Cultura Midiática",
            "hours": "80"
          },
          {
            "name": "Direito Aplicado à Administração",
            "hours": "30"
          },
          {
            "name": "Psicologia Organizacional",
            "hours": "30"
          }
        ],
        "total": null
      },
      {
        "title": "3º Semestre",
        "rows": [
          {
            "name": "Administração da Produção e Recursos Materiais",
            "hours": "60"
          },
          {
            "name": "Contabilidade Geral",
            "hours": "60"
          },
          {
            "name": "Estatística II",
            "hours": "60"
          },
          {
            "name": "Matemática II",
            "hours": "60"
          },
          {
            "name": "Cultura, Contextos e Identidade Brasileira",
            "hours": "80"
          }
        ],
        "total": null
      },
      {
        "title": "4º Semestre",
        "rows": [
          {
            "name": "Administração de Sistema de Informação",
            "hours": "60"
          },
          {
            "name": "Administração Mercadológica I",
            "hours": "60"
          },
          {
            "name": "Contabilidade Gerencial",
            "hours": "60"
          },
          {
            "name": "Microeconomia",
            "hours": "60"
          },
          {
            "name": "Inovação, Tecnologia e Sociedade",
            "hours": "80"
          }
        ],
        "total": null
      },
      {
        "title": "5º Semestre",
        "rows": [
          {
            "name": "Administração Mercadológica II",
            "hours": "60"
          },
          {
            "name": "Macroeconomia",
            "hours": "60"
          },
          {
            "name": "Matemática Financeira",
            "hours": "60"
          },
          {
            "name": "Tecnologia da Informação",
            "hours": "60"
          },
          {
            "name": "Sociedade Contemporânea e Desenvolvimento Sustentável",
            "hours": "80"
          }
        ],
        "total": null
      },
      {
        "title": "6º Semestre",
        "rows": [
          {
            "name": "Administração de Recursos Humanos I",
            "hours": "60"
          },
          {
            "name": "Administração de Serviços",
            "hours": "60"
          },
          {
            "name": "Administração Financeira I",
            "hours": "60"
          },
          {
            "name": "Estágio Supervisionado I",
            "hours": "120"
          },
          {
            "name": "Introdução às Ciências Políticas",
            "hours": "60"
          },
          {
            "name": "Ética, Cidadania e Responsabilidade Social",
            "hours": "80"
          }
        ],
        "total": null
      },
      {
        "title": "7º Semestre",
        "rows": [
          {
            "name": "Administração de Recursos Humanos II",
            "hours": "60"
          },
          {
            "name": "Administração Financeira II",
            "hours": "60"
          },
          {
            "name": "Administração Orçamentária e Controladoria",
            "hours": "60"
          },
          {
            "name": "Atividades Complementares I",
            "hours": "60"
          },
          {
            "name": "Estágio Supervisionado II",
            "hours": "120"
          },
          {
            "name": "Economia Criativa",
            "hours": "80"
          },
          {
            "name": "TCC 1",
            "hours": "60"
          }
        ],
        "total": null
      },
      {
        "title": "8º Semestre",
        "rows": [
          {
            "name": "Administração Estratégica",
            "hours": "60"
          },
          {
            "name": "Atividades Complementares II",
            "hours": "60"
          },
          {
            "name": "Estágio Supervisionado III",
            "hours": "120"
          },
          {
            "name": "Logística",
            "hours": "60"
          },
          {
            "name": "Métodos Quantitativos",
            "hours": "60"
          },
          {
            "name": "E-Commerce e Negócios Digitais",
            "hours": "80"
          },
          {
            "name": "TCC 2",
            "hours": "60"
          }
        ],
        "total": null
      }
    ]
  },
  {
    "slug": "artes-visuais",
    "name": "Artes Visuais",
    "area": "Design & Artes",
    "image": "https://faal.com.br/wp-content/uploads/2026/12/artes-visuais.png",
    "period": "Noturno",
    "duration": "4 anos",
    "type": "Licenciatura Plena",
    "legalAct": "Reconhecimento Renovado pela Portaria SeRES nº 1092 de 24 de dezembro de 2015, publicada no D.O.U. de 30/12/2015.",
    "notice": "Aumento da carga horária para licenciaturas conforme RESOLUÇÃO Nº 2, DE 1º DE JULHO DE 2015",
    "youtubeId": "trATbnXjKNU",
    "sections": [
      {
        "title": "Sobre o curso",
        "paragraphs": [
          "O curso é de nível superior com quatro anos de duração, cuja matriz curricular se destaca dentre as demais licenciaturas em Artes Visuais da região, por contemplar, além das linguagens artísticas tradicionais (desenho, pintura, escultura), também a gravura, a fotografia, a computação gráfica e a performance."
        ]
      },
      {
        "title": "Objetivos do curso",
        "paragraphs": [
          "Formar um profissional versátil, crítico, com conhecimentos artísticos práticos e teóricos, com domínio das novas tecnologias, alinhado às necessidades do mercado atual. Objetiva formar arte-educadores aptos para atuar no ensino fundamental e médio e nas empresas e instituições como produtores culturais, artistas gráficos, ilustradores."
        ]
      },
      {
        "title": "Metodologia",
        "paragraphs": [
          "As aulas práticas abrangem diversas técnicas de produção visual e projetos interdisciplinares, orientados por professores artistas e pesquisadores, especialistas em suas áreas. O estágio nas escolas e espaços culturais propicia uma proximidade com o cotidiano da sala de aula, onde se pode refletir e aplicar os conhecimentos desenvolvidos nas disciplinas. Teoria e prática andam lado a lado, possibilitando a aquisição de competências para o auto desenvolvimento e para a formação das habilidades exigidas pelo mercado de trabalho, como responsabilidade, comunicação, flexibilidade, abertura para mudança e inovação, aprendizagem contínua e facilidade para o trabalho em equipe."
        ]
      },
      {
        "title": "Mercado de Trabalho",
        "paragraphs": [
          "Escolas públicas e privadas de ensino fundamental e médio; instituições culturais (museus, galerias, coleções, centros culturais, fundações); ONGs; departamentos de RH (treinamentos e projetos educativos. O Ensino de Artes é obrigatório em todos os níveis da Educação Básica desde de 2011, conforme a Lei 12. 287, de 13 de julho de 2010, que alterou o segundo parágrafo do artigo 26 da LEI 9.394, de 20 de dezembro de 1996."
        ]
      },
      {
        "title": "Flexibilidade",
        "paragraphs": [
          "Ao concluir o curso de Licenciatura Plena de Artes Visuais, o aluno pode aproveitar parte das disciplinas realizadas para cursar o Bacharelado em Design Gráfico. Nesse caso, com cerca de mais dois anos, é possível obter o Bacharelado em Design Gráfico."
        ]
      }
    ],
    "gradeTitle": "Grade Curricular",
    "grade": [
      {
        "title": "1º Semestre",
        "rows": [
          {
            "name": "Computação Gráfica",
            "hours": "60"
          },
          {
            "name": "Libras",
            "hours": "60"
          },
          {
            "name": "Linguagens Sonoras e Corporais",
            "hours": "60"
          },
          {
            "name": "Disciplina Geral 1",
            "hours": "80"
          },
          {
            "name": "Observação, Expressão e Linguagem",
            "hours": "60"
          }
        ],
        "total": null
      },
      {
        "title": "2º Semestre",
        "rows": [
          {
            "name": "Desenho Artístico",
            "hours": "60"
          },
          {
            "name": "Psicologia da Educação",
            "hours": "60"
          },
          {
            "name": "Disciplina Geral 2",
            "hours": "80"
          },
          {
            "name": "Linguagem e Teoria das Cores",
            "hours": "60"
          },
          {
            "name": "Metodologia e Produção Textual",
            "hours": "60"
          }
        ],
        "total": null
      },
      {
        "title": "3º Semestre",
        "rows": [
          {
            "name": "Didática Geral",
            "hours": "60"
          },
          {
            "name": "História da Arte I",
            "hours": "60"
          },
          {
            "name": "Núcleo Interdisciplinar I – Laboratório Bidimensional",
            "hours": "60"
          },
          {
            "name": "Disciplina Geral 3",
            "hours": "60"
          },
          {
            "name": "Pintura I",
            "hours": "80"
          }
        ],
        "total": null
      },
      {
        "title": "4º Semestre",
        "rows": [
          {
            "name": "História da Arte II",
            "hours": "60"
          },
          {
            "name": "Prática de Ensino I – Tópicos sobre Arte-Educação",
            "hours": "60"
          },
          {
            "name": "Disciplina Geral 4",
            "hours": "80"
          },
          {
            "name": "Laboratório de Gravura",
            "hours": "60"
          },
          {
            "name": "Pintura II",
            "hours": "60"
          }
        ],
        "total": null
      },
      {
        "title": "5º Semestre",
        "rows": [
          {
            "name": "Desenho Expandido",
            "hours": "60"
          },
          {
            "name": "Estágio Supervisionado – Fundamental I",
            "hours": "100"
          },
          {
            "name": "Núcleo Interdisciplinar II – Laboratório Tridimensional",
            "hours": "60"
          },
          {
            "name": "Prática de Ensino II – Fundamental I (Anos Iniciais)",
            "hours": "60"
          },
          {
            "name": "Disciplina Geral 5",
            "hours": "80"
          },
          {
            "name": "Performance",
            "hours": "60"
          }
        ],
        "total": null
      },
      {
        "title": "6º Semestre",
        "rows": [
          {
            "name": "Estágio Supervisionado – Fundamental II",
            "hours": "100"
          },
          {
            "name": "Fotografia",
            "hours": "60"
          },
          {
            "name": "Metodologia da Pesquisa em Artes",
            "hours": "60"
          },
          {
            "name": "Prática de Ensino III – Fundamental II (Anos Finais)",
            "hours": "60"
          },
          {
            "name": "Disciplina Geral 6",
            "hours": "80"
          },
          {
            "name": "Escultura",
            "hours": "60"
          }
        ],
        "total": null
      },
      {
        "title": "7º Semestre",
        "rows": [
          {
            "name": "Estágio Supervisionado – Ensino Médio",
            "hours": "100"
          },
          {
            "name": "Prática de Ensino IV – Ensino Médio",
            "hours": "60"
          },
          {
            "name": "Arte Brasileira",
            "hours": "60"
          },
          {
            "name": "Atividades Orientadas 1",
            "hours": "60"
          },
          {
            "name": "Disciplina Geral 7",
            "hours": "80"
          },
          {
            "name": "TCC I",
            "hours": "80"
          }
        ],
        "total": null
      },
      {
        "title": "8º Semestre",
        "rows": [
          {
            "name": "Atividades Complementares",
            "hours": "200"
          },
          {
            "name": "Estágio Supervisionado – Educação Não-Formal",
            "hours": "100"
          },
          {
            "name": "Estrutura e Funcionamento do Ensino",
            "hours": "60"
          },
          {
            "name": "Atividades Orientadas 2",
            "hours": "60"
          },
          {
            "name": "Disciplina Geral 8",
            "hours": "80"
          },
          {
            "name": "Prática de Ensino V – Educação Não-Formal",
            "hours": "60"
          },
          {
            "name": "TCC II",
            "hours": "80"
          }
        ],
        "total": null
      }
    ]
  },
  {
    "slug": "design-grafico",
    "name": "Design Gráfico",
    "area": "Design & Artes",
    "image": "https://faal.com.br/wp-content/uploads/2026/12/design-grafico.png",
    "period": "Noturno",
    "duration": "3,5 anos",
    "type": "Bacharelado",
    "legalAct": "Reconhecimento Renovado pela Portaria SeRES nº 267 de 3 de abril de 2017, publicada no D.O.U. de 04/04/2017.",
    "notice": null,
    "youtubeId": "0DuxuQAuMNo",
    "sections": [
      {
        "title": "Sobre o curso",
        "paragraphs": [
          "O curso é uma graduação (nível superior), com três anos e meio de duração, cuja matriz curricular inclui conhecimentos de desenho industrial, artes, marketing e comunicação (propaganda e publicidade). O curso prepara o profissional para atuar nos diversos campos do design gráfico, tais como web design, comunicação para internet em geral, vídeos para cinema, tv e internet, games, ilustração digital, fotografia, quadrinhos, livros, embalagens, produção cultural, peças publicitárias para jornal, tv, outdoor e revistas, além de produção gráfica (diagramação) para a indústria gráfica em geral. Para criar uma marca ou um produto capaz de permanecer por anos na mente do consumidor é necessário mais do que o domínio de softwares de computação gráfica, mas também o conhecimento das etapas que compõem um projeto de design e a articulação de informações tecnológicas, teóricas e históricas para o desenvolvimento deste projeto, por isso o Bacharel em Design/habilitação Design Gráfico não pode ser confundido com profissionais que realizam cursos de curta duração. As competências e habilidades do Bacharel são diferentes e muito mais amplas. Um designer deve ser capaz de identificar as necessidades presentes na sociedade e criar projetos que as solucionem de modo econômico, rápido e eficiente."
        ]
      },
      {
        "title": "Objetivos do curso",
        "paragraphs": [
          "Formar profissionais altamente qualificados para desenvolver projetos e implantar ações de design gráfico (comunicação visual) que sejam capazes de promover mudança na imagem corporativa para alavancar vendas e a liderança no mercado."
        ]
      },
      {
        "title": "Metodologia",
        "paragraphs": [
          "Aprendizagem vivencial nos laboratórios de prática profissionais da FAAL; as aulas são oferecidas por meio de projetos integrados e metodologia da problematização; aulas práticas e estágio orientados para aquisição de experiência real."
        ]
      },
      {
        "title": "Mercado de Trabalho",
        "paragraphs": [
          "No mercado contemporâneo imagem é tudo, por isso o campo de trabalho é muito amplo para o designer gráfico. Toda e qualquer as empresa precisa se comunicar com o seu público e fazer isso de modo claro e eficiente. Como exemplo práticos da atuação do designer gráfico podemos citar desde a comunicação da fachada do prédio de uma empresa até os documentos internos da mesma. Do website até o vídeo institucional. É responsabilidade do designer gráfico criar a logomarca, a sinalização interna, a embalagem dos produtos, as peças publicitárias tais como outdoor, os comerciais para tv, jornais e revistas. Além disso, o campo de trabalho inclui também a diagramação de revistas, jornais e livros, a criação de games e ilustração em geral."
        ]
      },
      {
        "title": "Público Alvo",
        "paragraphs": [
          "Interessados em design gráfico, comunicação visual, web design, publicidade e propaganda, design de embalagens, ilustração digital, artes, comportamento de consumo, produção gráfica, usabilidade e acessibilidade, vídeo e games."
        ]
      },
      {
        "title": "O que estuda",
        "paragraphs": [
          "História do Design, Arte, estética, antropologia, ergonomia, marketing, softwares de computação gráfica, metodologias do projeto, tecnologias sócio-culturais e outras para concepção e desenvolvimento de conceitos destinados ao design gráfico."
        ]
      }
    ],
    "gradeTitle": "Grade Curricular",
    "grade": [
      {
        "title": "1º Semestre",
        "rows": [
          {
            "name": "Computação Gráfica Bitmap",
            "hours": "60"
          },
          {
            "name": "Design Geométrico",
            "hours": "60"
          },
          {
            "name": "Disciplina Geral 1 EAD/Optativa",
            "hours": "80"
          },
          {
            "name": "Estética e História da Arte",
            "hours": "60"
          },
          {
            "name": "Linguagem e Teoria das Cores",
            "hours": "60"
          }
        ],
        "total": "Carga Horária do Semestre: 320"
      },
      {
        "title": "2º Semestre",
        "rows": [
          {
            "name": "Computação Gráfica Vetorial",
            "hours": "60"
          },
          {
            "name": "Design de Embalagem",
            "hours": "30"
          },
          {
            "name": "Design Sustentável",
            "hours": "60"
          },
          {
            "name": "Direito Aplicado ao Design",
            "hours": "30"
          },
          {
            "name": "Disciplina Geral 2 EAD/Optativa",
            "hours": "80"
          },
          {
            "name": "Fundamentos do Design",
            "hours": "60"
          }
        ],
        "total": "Carga Horária do Semestre: 320"
      },
      {
        "title": "3º Semestre",
        "rows": [
          {
            "name": "Design da Informação",
            "hours": "60"
          },
          {
            "name": "Disciplina Geral 3 EAD/Optativa",
            "hours": "80"
          },
          {
            "name": "Fotografia",
            "hours": "60"
          },
          {
            "name": "História da Arte e do Design",
            "hours": "60"
          },
          {
            "name": "Observação, Expressão e Linguagem",
            "hours": "60"
          }
        ],
        "total": "Carga Horária do Semestre: 320"
      },
      {
        "title": "4º Semestre",
        "rows": [
          {
            "name": "Design de Web I",
            "hours": "60"
          },
          {
            "name": "Design Tipográfico",
            "hours": "60"
          },
          {
            "name": "Disciplina Geral 4 EAD/Optativa",
            "hours": "80"
          },
          {
            "name": "Identidade Visual",
            "hours": "60"
          },
          {
            "name": "Produção Gráfica I",
            "hours": "60"
          }
        ],
        "total": "Carga Horária do Semestre: 320"
      },
      {
        "title": "5º Semestre",
        "rows": [
          {
            "name": "Atividades Práticas I",
            "hours": "60"
          },
          {
            "name": "Design de Web II",
            "hours": "60"
          },
          {
            "name": "Disciplina Geral 5 EAD/Optativa",
            "hours": "60"
          },
          {
            "name": "Metodologia Científica",
            "hours": "60"
          },
          {
            "name": "Produção Gráfica II",
            "hours": "80"
          }
        ],
        "total": "Carga Horária do Semestre: 320"
      },
      {
        "title": "6º Semestre",
        "rows": [
          {
            "name": "Atividades Práticas II",
            "hours": "60"
          },
          {
            "name": "Design Editorial",
            "hours": "60"
          },
          {
            "name": "Disciplina Geral 6 EAD/Optativa",
            "hours": "80"
          },
          {
            "name": "Produção Audio Visual I",
            "hours": "60"
          },
          {
            "name": "Trabalho de Graduação Interdisciplinar I",
            "hours": "60"
          }
        ],
        "total": "Carga Horária do Semestre: 320"
      },
      {
        "title": "7º Semestre",
        "rows": [
          {
            "name": "Atividades Complementares",
            "hours": "120"
          },
          {
            "name": "Design da Sinalização",
            "hours": "60"
          },
          {
            "name": "Design de Superfícies",
            "hours": "60"
          },
          {
            "name": "Estágio",
            "hours": "120"
          },
          {
            "name": "Marketing e Empreendedorismo",
            "hours": "60"
          },
          {
            "name": "Produção Audio Visual II",
            "hours": "60"
          },
          {
            "name": "Trabalho de Graduação Interdisciplinar II",
            "hours": "60"
          },
          {
            "name": "Disciplina Geral 7 EAD/Optativa",
            "hours": "80"
          }
        ],
        "total": "Carga Horária do Semestre: 620"
      }
    ]
  },
  {
    "slug": "design-de-interiores",
    "name": "Design de Interiores",
    "area": "Design & Artes",
    "image": "https://faal.com.br/wp-content/uploads/2026/12/design-interiores.png",
    "period": "Noturno",
    "duration": "2,5 anos",
    "type": "Técnologo",
    "legalAct": "Portaria MEC – SERES Nº 444, DE 1º DE NOVEMBRO DE 2011 Publicado no Diário Oficial da União nº 211, de 03 de novembro de 2011 (quinta-feira) – Seção 1 – Pág. 39/40 – Superior de Tecnologia em Design de Interiores",
    "notice": null,
    "youtubeId": "PQFc8BOsvpU",
    "sections": [
      {
        "title": "Sobre o curso",
        "paragraphs": [
          "Graduação tecnológica de nível superior, com 2,5 anos de duração, cuja matriz curricular inclui conhecimentos de áreas como Arquitetura, Paisagismo, Design Gráfico e de Produto, Artes Visuais, Decoração e Publicidade e Propaganda. O aluno do Curso Superior de Tecnologia em Design de Interiores da FAAL – Faculdade de Administração e Artes de Limeira, será capaz de projetar ambientes de forma criativa e inovadora considerando as tendências contemporâneas. O aluno aprenderá técnicas da Arquitetura e do Design, bem como os procedimentos de execução de projetos de Design de Interiores, considerando questões de beleza, qualidade, segurança e economia."
        ]
      },
      {
        "title": "Objetivos do curso",
        "paragraphs": [
          "Formar profissionais altamente qualificados para desenvolver projetos de Design de Interiores, que saibam representar graficamente suas idéias e apresentar com qualidade a seus clientes atuando com profissionalismo, liderança e ética no mercado. O profissional formado deve ter segurança para escolher os materiais mais adequados à execução de seu projeto bem como das tecnologias e dos procedimentos construtivos. E ainda:",
          "Proporcionar competências (saber), habilidades (fazer) e atitudes profissionais para o exercício profissional do designer de interiores; Internalizar conceitos teóricos que orientem a execução das atividades inerentes à profissão por meio de aprendizado contínuo e auto-desenvolvimento; Proporcionar qualificação técnica e experiência para a prática profissional; Internalizar valores éticos, sociais, humanistas e ambientais condizentes com o exercício profissional."
        ]
      },
      {
        "title": "Metodologia",
        "paragraphs": [
          "Aprendizagem a partir de projetos interdisciplinares, com projetos que integram todas as disciplinas, com o objetivo de uma prática vivencial, realizando trabalhos práticos desde o primeiro semestre do curso, com experiências de clientes reais, tendo como apoio os laboratórios de práticas da FAAL."
        ]
      },
      {
        "title": "Mercado de Trabalho",
        "paragraphs": [
          "Noventa por cento de nossas vidas se passam no interior de ambientes construídos — os espaços nos quais comemos, dormimos, trabalhamos e nos divertimos. O foco central da atuação de um Designer de Interiores é o aspecto humano desses ambientes: planejamento do espaço, padrões de circulação, assim como as cores, a iluminação, as superfícies e mobiliário que tornam o ambiente confortável para viver, trabalhar e se divertir. Os cursos de Design de Interiores devem preparar o aluno para o mercado, combinando aspectos práticos e teóricos. O campo de atuação do Designer de Interiores, de maneira mais ampla, engloba a atuação em Escritórios de Arquitetura, Engenharia e Design, ou como consultor independente. Esse profissional está habilitado a trabalhar em prefeituras, construtoras, empreiteiras, museus, galerias de arte, fábricas de luminárias, de móveis e de cerâmica; lojas de decoração, material de iluminação; podendo atuar como Designer de Interiores em empresas, comércio e residências particulares em geral. Especificamente nas pequenas e médias empresas, comerciais e industriais, que são a maioria no nosso país e na região, esses recursos humanos nos ajudariam a melhorar o seu desempenho mercadológico, aumentando ainda a qualidade de vida e de trabalho, através de projetos de Design de Interiores condizentes com necessidades e perspectivas específicas."
        ]
      },
      {
        "title": "O que estuda",
        "paragraphs": [
          "Desenho Arquitetônico, Desenho auxiliado por computador (CAD), Arte, História e Teoria da Arquitetura, do Design e da Arte, Tecnologia dos Materiais, Instalações Prediais, Materiais de Acabamento, Cores e Tendências, Iluminação, Paisagismo, Fotografia, Sustentabilidade Ambiental, Tecnologias Computacionais, Marketing e Prática Profissional, com a prática estruturada nas disciplinas de Projeto presentes em todos os semestres do curso."
        ]
      }
    ],
    "gradeTitle": "Matriz Curricular do Curso de Tecnologia em Design de Interiores",
    "grade": [
      {
        "title": "1º Semestre",
        "rows": [
          {
            "name": "Cor e Tendências em Decoração de Interiores",
            "hours": "30"
          },
          {
            "name": "Desenho Arquitetônico I",
            "hours": "60"
          },
          {
            "name": "Design de Ambientes Temporários",
            "hours": "60"
          },
          {
            "name": "Disciplina Geral 1",
            "hours": "80"
          },
          {
            "name": "Estética e História da Arte",
            "hours": "60"
          }
        ],
        "total": null
      },
      {
        "title": "2º Semestre",
        "rows": [
          {
            "name": "Desenho Arquitetônico II",
            "hours": "60"
          },
          {
            "name": "Ergonomia e Mobiliário",
            "hours": "60"
          },
          {
            "name": "Materiais de Acabamento",
            "hours": "30"
          },
          {
            "name": "Design de Ambientes Residenciais",
            "hours": "60"
          },
          {
            "name": "Disciplina Geral 2",
            "hours": "80"
          },
          {
            "name": "Fundamentos do Design",
            "hours": "60"
          }
        ],
        "total": null
      },
      {
        "title": "3º Semestre",
        "rows": [
          {
            "name": "Design e Sustentabilidade",
            "hours": "60"
          },
          {
            "name": "Disciplina Geral 3",
            "hours": "80"
          },
          {
            "name": "Fotografia",
            "hours": "60"
          },
          {
            "name": "Maquete e Prototipagem Rápida",
            "hours": "30"
          },
          {
            "name": "Marketing",
            "hours": "30"
          },
          {
            "name": "Observação, Expressão e Linguagem",
            "hours": "60"
          }
        ],
        "total": null
      },
      {
        "title": "4º Semestre",
        "rows": [
          {
            "name": "Instalações Prediais e Sistemas Construtivos",
            "hours": "30"
          },
          {
            "name": "Luminotécnica e Conforto Ambiental",
            "hours": "60"
          },
          {
            "name": "Representação Gráfica Digital I",
            "hours": "60"
          },
          {
            "name": "Design de Ambientes Corporativos",
            "hours": "60"
          },
          {
            "name": "Direito Aplicado ao Design",
            "hours": "30"
          },
          {
            "name": "Disciplina Geral 4",
            "hours": "80"
          },
          {
            "name": "Projeto Integrador",
            "hours": "80"
          }
        ],
        "total": null
      },
      {
        "title": "5º Semestre",
        "rows": [
          {
            "name": "Disciplina Geral 5",
            "hours": "80"
          },
          {
            "name": "Paisagismo",
            "hours": "60"
          },
          {
            "name": "Portfólio",
            "hours": "30"
          },
          {
            "name": "Prática Profissional",
            "hours": "30"
          },
          {
            "name": "Projeto Integrador",
            "hours": "80"
          },
          {
            "name": "Representação Gráfica Digital II",
            "hours": "60"
          },
          {
            "name": "Atividades Complementares",
            "hours": "100"
          }
        ],
        "total": null
      }
    ]
  },
  {
    "slug": "design-de-moda",
    "name": "Design de Moda",
    "area": "Design & Artes",
    "image": "https://faal.com.br/wp-content/uploads/2026/12/design-moda.png",
    "period": "Noturno",
    "duration": "2,5 anos",
    "type": "Técnologo",
    "legalAct": "Reconhecido pela Portaria SeRES nº 36 de 27 de janeiro de 2017, publicada no D.O.U. de 30/01/2017.",
    "notice": null,
    "youtubeId": "PA5N3wPXXY8",
    "sections": [
      {
        "title": "Sobre o curso",
        "paragraphs": [
          "O curso de Tecnologia em Design de Moda (tecnologia em nível superior) caracteriza-se como híbrido, ou seja, inclui conhecimentos de design de moda, artes, tecnologia têxtil e da confecção, marketing, produção de moda e tecnologias computacionais.",
          "O curso tem como ênfase o empreendedorismo e a criação e objetiva formar um profissional capaz de atuar desenvolvendo e gerenciando projetos para a indústria têxtil e da confecção do vestuário, realizando desde o desenvolvimento sistemático de produtos (pesquisas de tendências, comportamento, público-alvo e mercado, cores, formas, texturas e acabamentos), até o desenvolvimento técnico de produtos, por meio da elaboração de portfólios e dossiês de moda, criação e construção de protótipos, modelos e suas representações gráficas, do desenho fashion ao técnico.e responsabilidade social."
        ]
      },
      {
        "title": "Objetivos Geral",
        "paragraphs": [
          "Formar profissionais competentes para atuarem na área de desenvolvimento, criação e gestão de design de moda, elaborando e desenvolvendo coleções, estamparias, joalheria e acessórios de moda competitivos para diversos segmentos do mercado, contemplando processos industriais e tecnológicos, sustentabilidade e inovação. O curso educa e prepara jovens profissionais a partir de referências culturais, conceitos da moda contemporânea, estéticas e tendências, para atender aos anseios do mercado consumidor de moda e serem designers empreendedores, equacionando fatores ergonômicos, estéticos, socioculturais, econômicos e tecnológicos, desenvolvendo atitudes que caracterizem uma atuação profissional ética, respeitando os valores de cidadania e responsabilidade social."
        ]
      },
      {
        "title": "Mercado de Trabalho",
        "paragraphs": [
          "• Criação de modelos em lojas de tecidos e ateliês personalizados;",
          "• Escritórios de consultoria em moda, atuando como consultor, na área de criação de produtos e na criação de imagens para catálogos e revistas ou na assessoria de criação de imagem pessoal;",
          "• Departamentos de criação de agências de comunicação ou de publicidade, atuando com a criação e a ilustração de imagem de moda;",
          "• Editoras de jornais e revistas, atuando com criação e ilustração de imagens de moda e produtoras de vídeo e cinema, atuando com criação de imagens, que englobam a pesquisa e a construção de cenário e figurinos;",
          "• E também atuar no mercado como autônomo, podendo, inclusive, abrir comércio com sua própria marca."
        ]
      },
      {
        "title": "Metodologia",
        "paragraphs": [
          "Aprendizagem vivencial nos laboratórios e ateliês de prática profissionais da FAAL; as aulas são oferecidas por meio de projetos integrados e metodologia da problematização; aulas práticas e estágio orientados para aquisição de experiência real no cotidiano do desenvolvimento de produto de moda."
        ]
      }
    ],
    "gradeTitle": "Grade Curricular",
    "grade": [
      {
        "title": "1º Semestre",
        "rows": [
          {
            "name": "Corte e Costura",
            "hours": "60"
          },
          {
            "name": "Desenho de Moda I",
            "hours": "60"
          },
          {
            "name": "Disciplina Geral 1",
            "hours": "80"
          },
          {
            "name": "História da Arte",
            "hours": "60"
          },
          {
            "name": "Laboratório de Modelagem",
            "hours": "90"
          },
          {
            "name": "Tecnologia Têxtil",
            "hours": "30"
          }
        ],
        "total": null
      },
      {
        "title": "2º Semestre",
        "rows": [
          {
            "name": "Desenho de Moda II",
            "hours": "60"
          },
          {
            "name": "Disciplina Geral 2",
            "hours": "80"
          },
          {
            "name": "História da Moda I",
            "hours": "60"
          },
          {
            "name": "Laboratório de Design de Criação e Estilo",
            "hours": "60"
          },
          {
            "name": "Moulage",
            "hours": "60"
          }
        ],
        "total": null
      },
      {
        "title": "3º Semestre",
        "rows": [
          {
            "name": "Computação Aplicada à Moda",
            "hours": "60"
          },
          {
            "name": "Cor Aplicada ao Design de Superfícies",
            "hours": "60"
          },
          {
            "name": "Disciplina Geral 3",
            "hours": "80"
          },
          {
            "name": "Laboratório de Design Sustentável",
            "hours": "60"
          },
          {
            "name": "Observação, Expressão e Linguagem",
            "hours": "60"
          }
        ],
        "total": null
      },
      {
        "title": "4º Semestre",
        "rows": [
          {
            "name": "Computação Aplicada à Moda II",
            "hours": "60"
          },
          {
            "name": "Disciplina Geral 4",
            "hours": "80"
          },
          {
            "name": "Fotografia de Moda",
            "hours": "60"
          },
          {
            "name": "Laboratório de Pesquisa de Tendências e Planejamento de Coleção",
            "hours": "60"
          },
          {
            "name": "Projeto de Moda I",
            "hours": "60"
          },
          {
            "name": "Sociedade e Consumo de Moda",
            "hours": "60"
          }
        ],
        "total": null
      },
      {
        "title": "5º Semestre",
        "rows": [
          {
            "name": "Modelagem Informatizada",
            "hours": "60"
          },
          {
            "name": "Produção de Moda e Desfile",
            "hours": "60"
          },
          {
            "name": "Projeto de Moda II",
            "hours": "60"
          },
          {
            "name": "Atividades Complementares",
            "hours": "170"
          },
          {
            "name": "Direito Aplicado ao Design",
            "hours": "30"
          },
          {
            "name": "Disciplina Geral 5",
            "hours": "80"
          },
          {
            "name": "Vitrinismo",
            "hours": "30"
          }
        ],
        "total": null
      }
    ]
  },
  {
    "slug": "marketing",
    "name": "Marketing",
    "area": "Gestão & Negócios",
    "image": "https://faal.com.br/wp-content/uploads/2026/12/marketing.png",
    "period": "Noturno",
    "duration": "2 anos",
    "type": "Técnologo",
    "legalAct": "Reconhecimento Renovado pela Portaria SeRES nº 267 de 3 de abril de 2017, publicada no D.O.U. de 04/04/2017.",
    "notice": null,
    "youtubeId": "zrWQ-0TNq7c",
    "sections": [
      {
        "title": "Sobre o curso",
        "paragraphs": [
          "Curso de nível superior, com dois anos de duração, cuja matriz curricular inclui conhecimento de administração, de marketing e de vendas."
        ]
      },
      {
        "title": "Objetivos do Curso",
        "paragraphs": [
          "Formar profissionais de nível superior para supervisão, gerência e direção nas áreas de marketing e de vendas. O curso foca as questões comerciais ligadas à pesquisa, comportamento do consumidor, varejo e atacado, bem como as ferramentas de marketing para a elaboração de estratégias de vendas e fidelização de clientes."
        ]
      },
      {
        "title": "Público Alvo",
        "paragraphs": [
          "Interessados na carreira comercial; inclui também os supervisores, gerentes e diretores de marketing e de vendas interessados na atualização profissional."
        ]
      },
      {
        "title": "Mercado de Trabalho",
        "paragraphs": [
          "O Tecnólogo em Marketing é o profissional responsável pela elaboração de estratégias de vendas que atraiam e mantenham clientes. Por dois anos ele estuda o mercado e as ferramentas técnicas para inovar, promover, posicionar marcas, definir e implementar estratégias de marketing e vendas. Atento às constantes mudanças, esse profissional estará apto a comunicar e criar relacionamentos com consumidores, antecipar tendências, aproveitar oportunidades de mercado e analisar riscos e os aspectos da legislação que regulam as atividades de comercialização, consumo, contratos comerciais, normas de higiene e segurança dos produtos, questões tributárias e fiscais. Por isso o mercado de trabalho é tão promissor, pois as empresas (comércio, indústria e serviços, varejo ou atacado) necessitam de profissionais capazes de enfrentar a competitividade crescente. Na área de vendas esse profissional pode assumir as seguintes funções: Representante Comercial, Promotor de Vendas, Vendedor, Supervisor ou Gerente de Vendas, Assistente Administrativo de Vendas, Consultor Comercial, Estrategista de Negócios. Na área de marketing pode assumir as seguintes funções: Analista de Marketing, Assistente de Marketing, Assistente de Propaganda e Promoção, Consultor de Marketing, Estrategista de Marketing. O curso possibilita ainda aos formados a geração do próprio emprego, como consultor autônomo, representante comercial, pesquisador de mercado."
        ]
      }
    ],
    "gradeTitle": "Grade Curricular",
    "grade": [
      {
        "title": "1º Semestre",
        "rows": [
          {
            "name": "Administração de Recursos Humanos",
            "hours": "60"
          },
          {
            "name": "Comportamento do Consumidor",
            "hours": "60"
          },
          {
            "name": "Disciplina Geral 1",
            "hours": "80"
          },
          {
            "name": "Estratégia de Marketing e Vendas para Web",
            "hours": "60"
          },
          {
            "name": "Gestão Mercadológica I",
            "hours": "60"
          },
          {
            "name": "Projeto Integrador I",
            "hours": "80"
          }
        ],
        "total": null
      },
      {
        "title": "2º Semestre",
        "rows": [
          {
            "name": "Criação e Comunicação Publicitária",
            "hours": "60"
          },
          {
            "name": "Disciplina Geral 2",
            "hours": "80"
          },
          {
            "name": "Estratégia de Marketing e Vendas",
            "hours": "60"
          },
          {
            "name": "Marketing de Varejo",
            "hours": "60"
          },
          {
            "name": "Pesquisa de Marketing",
            "hours": "60"
          },
          {
            "name": "Projeto Integrador II",
            "hours": "80"
          }
        ],
        "total": null
      },
      {
        "title": "3º Semestre",
        "rows": [
          {
            "name": "Comunicação Empresarial",
            "hours": "30"
          },
          {
            "name": "Comunicação Integrada de Marketing e Mix Promocional",
            "hours": "60"
          },
          {
            "name": "Direito Comercial e do Consumidor",
            "hours": "30"
          },
          {
            "name": "Disciplina Geral 3",
            "hours": "80"
          },
          {
            "name": "Funções e Processos Administrativos",
            "hours": "60"
          },
          {
            "name": "Projeto Integrador III",
            "hours": "80"
          },
          {
            "name": "Psicologia Aplicada",
            "hours": "60"
          }
        ],
        "total": null
      },
      {
        "title": "4º Semestre",
        "rows": [
          {
            "name": "Administração de Vendas e Negociação",
            "hours": "60"
          },
          {
            "name": "Administração Estratégica",
            "hours": "60"
          },
          {
            "name": "Atividades Complementares",
            "hours": "60"
          },
          {
            "name": "Disciplina Geral 4",
            "hours": "80"
          },
          {
            "name": "Empreendedorismo e Plano de Negócios",
            "hours": "60"
          },
          {
            "name": "Marketing Digital",
            "hours": "60"
          },
          {
            "name": "Projeto Integrador IV",
            "hours": "80"
          }
        ],
        "total": null
      }
    ]
  },
  {
    "slug": "processos-gerenciais",
    "name": "Processos Gerenciais",
    "area": "Gestão & Negócios",
    "image": "https://faal.com.br/wp-content/uploads/2026/12/processos-gerenciais.png",
    "period": "Noturno",
    "duration": "2 anos",
    "type": "Técnologo",
    "legalAct": "Reconhecimento Renovado pela Portaria SeRES nº 267 de 3 de abril de 2017, publicada no D.O.U. de 04/04/2017.",
    "notice": null,
    "youtubeId": "ClgcFo-KE4E",
    "sections": [
      {
        "title": "Sobre o curso",
        "paragraphs": [
          "O curso é uma graduação de nível superior, com dois anos de duração, cuja matriz curricular inclui conhecimento de administração, marketing, economia, finanças, vendas e comércio exterior e produção. Diante da nova ordem mundial, da tecnologia, da informação e da constante mudança nos hábitos dos consumidores, um mundo de novas oportunidades de negócios se vislumbra para empresas e pessoas empreendedoras, mas os riscos para novos negócios e para lançamento de novos produtos também são grandes. É esse o foco do curso: formar, qualificar e/ou atualizar profissionais para avaliar as inúmeras possibilidades de novos negócios e de mercados. O Tecnólogo em Processos Gerenciais elabora e implementa planos de negócios, desenvolve estratégias de vendas, avalia riscos e oportunidades para lançamento de novos produtos, estabelece políticas e planos de qualidade e de recursos humanos, identifica o impacto financeiro de novos negócios, tal como o Administrador de Empresas faz."
        ]
      },
      {
        "title": "Objetivos do curso",
        "paragraphs": [
          "O curso caracteriza-se como um compacto do curso de administração de empresas e objetiva qualificar e atualizar profissionais para avaliar novos negócios e novos mercados. Desenvolve perfil empreendedor para abrir o próprio negócio, para o lançamento de novos produtos e para a gestão da qualidade. Prepara para a sucessão nos negócios da família. Possibilitar aos egressos do curso a realização de pós graduação em qualquer nível."
        ]
      },
      {
        "title": "Mercado de Trabalho",
        "paragraphs": [
          "O campo de trabalho é muito amplo, pois a formação em gestão é ampla e atende as necessidades de qualquer empresa quanto à competitividade e abertura de novas frentes de negócios; atende aqueles que necessitam estruturar empresas terceirizadas ou que queiram profissionalizar a gestão de micros, pequenas e médias empresas.",
          "O curso ainda possibilita ao egresso a geração do próprio emprego, como consultor autônomo, representante comercial, pesquisador de novos mercados, que são vantajosos espaços de atuação profissional."
        ]
      },
      {
        "title": "Público Alvo",
        "paragraphs": [
          "Destina-se a interessados na profissionalização para a área de novos negócios e/ou que almejem conquistar cargos gerenciais. Destina-se àqueles empreendedores que necessitam se profissionalizar para enfrentar os desafios do mundo dos negócios; para quem deseja abrir o próprio negócio."
        ]
      }
    ],
    "gradeTitle": "Grade Curricular",
    "grade": [
      {
        "title": "1º Semestre",
        "rows": [
          {
            "name": "Administração Financeira",
            "hours": "60"
          },
          {
            "name": "Comportamento Organizacional",
            "hours": "60"
          },
          {
            "name": "Fundamentos do Comércio Exterior",
            "hours": "30"
          },
          {
            "name": "Gestão Estratégica",
            "hours": "60"
          },
          {
            "name": "Processos Gerenciais e Tecnologia da Gestão",
            "hours": "30"
          },
          {
            "name": "Projeto Integrador I",
            "hours": "80"
          },
          {
            "name": "Disciplina Geral 1",
            "hours": "80"
          }
        ],
        "total": null
      },
      {
        "title": "2º Semestre",
        "rows": [
          {
            "name": "Contabilidade e Custos",
            "hours": "80"
          },
          {
            "name": "Empreendedorismo",
            "hours": "80"
          },
          {
            "name": "Logística Empresarial",
            "hours": "80"
          },
          {
            "name": "Projeto Integrador II",
            "hours": "80"
          },
          {
            "name": "Disciplina Geral 2",
            "hours": "80"
          },
          {
            "name": "Tecnologia da Informação",
            "hours": "80"
          }
        ],
        "total": null
      },
      {
        "title": "3º Semestre",
        "rows": [
          {
            "name": "Administração da Produção e Operações",
            "hours": "60"
          },
          {
            "name": "Estatística Aplicada",
            "hours": "60"
          },
          {
            "name": "Gestão da Qualidade",
            "hours": "60"
          },
          {
            "name": "Noções de Direito Empresarial, Tributário e Trabalhista",
            "hours": "30"
          },
          {
            "name": "Projeto III",
            "hours": "80"
          },
          {
            "name": "Seminários Avançados",
            "hours": "30"
          },
          {
            "name": "Disciplina Geral 3",
            "hours": "80"
          }
        ],
        "total": null
      },
      {
        "title": "4º Semestre",
        "rows": [
          {
            "name": "Gestão de Marketing",
            "hours": "60"
          },
          {
            "name": "Gestão de Pessoas",
            "hours": "60"
          },
          {
            "name": "Projeto Integrador IV",
            "hours": "80"
          },
          {
            "name": "Teorias da Administração",
            "hours": "60"
          },
          {
            "name": "Atividades Complementares",
            "hours": "60"
          },
          {
            "name": "Disciplina Geral 3",
            "hours": "80"
          },
          {
            "name": "Matemática Básica e Financeira",
            "hours": "60"
          }
        ],
        "total": null
      }
    ]
  },
  {
    "slug": "recursos-humanos",
    "name": "Recursos Humanos",
    "area": "Gestão & Negócios",
    "image": "https://faal.com.br/wp-content/uploads/2026/12/recursos-humanos.png",
    "period": "Noturno",
    "duration": "2 anos — Ênfase em Relacionamento Interpessoal no Trabalho",
    "type": "Técnologo",
    "legalAct": "Reconhecimento Renovado pela Portaria SeRES nº 267 de 3 de abril de 2017, publicada no D.O.U. de 04/04/2017.",
    "notice": null,
    "youtubeId": "OLZ0a07H4V0",
    "sections": [
      {
        "title": "Sobre o curso",
        "paragraphs": [
          "O curso é uma graduação de nível superior, com dois anos de duração, cuja matriz curricular inclui conhecimento de administração e de psicologia. O tecnólogo em Gestão de recursos Humanos desenvolve e gerencia planos de carreira nas empresas, analisa estratégias institucionais, elabora planos táticos e operacionais de recrutamento, seleção, avaliação e treinamento de pessoal. É sua função administrar as potencialidades de processos organizacionais e gerenciar pessoas, de forma a integrar os setores da companhia. Cabe ao profissional a avaliação da necessidade de novos colaboradores que garantam a viabilidade do processo produtivo da empresa, assim como é sua função realizar o manejo do quadro de funcionários. Para isso, o gestor em Recursos Humanos precisa dominar as técnicas de gerenciamento de pessoas.",
          "Este curso objetiva principalmente a formação de pessoas para cuidar do capital intelectual na empresa, sem o qual, o desenvolvimento empresarial fica comprometido. Ou seja, prepara lideranças com diferencial para promover a motivação, o comprometimento no trabalho e o desenvolvimento do potencial humano na empresas."
        ]
      },
      {
        "title": "Mercado de Trabalho",
        "paragraphs": [
          "A complexidade da legislação trabalhista leva as indústrias a contratar profissionais especializados em áreas como folha de pagamentos, cargos e salários e relacionamento com sindicatos. As empresas procuram profissionais que, além de Recursos Humanos, entendam do mundo dos negócios. Grandes empresas e escritórios de consultoria são os principais empregadores, mas micro, pequenas e médias empresas também recorrem ao profissional. O curso ainda possibilita ao egresso a geração do próprio emprego, como consultor de Recursos Humanos, prestador de serviços de departamento de pessoal, agenciador de profissionais para empresas, ou para trabalhar com treinamento motivacional, que são vantajosos espaços de atuação profissional."
        ]
      }
    ],
    "gradeTitle": "Grade Curricular",
    "grade": [
      {
        "title": "1º Semestre",
        "rows": [
          {
            "name": "Direito do Trabalho e Relações Trabalhistas",
            "hours": "60"
          },
          {
            "name": "Empreendedorismo e Plano de Negócio",
            "hours": "60"
          },
          {
            "name": "Negociação e Gestão de Conflitos",
            "hours": "60"
          },
          {
            "name": "Projeto Integrador I",
            "hours": "80"
          },
          {
            "name": "Psicologia Organizacional",
            "hours": "60"
          },
          {
            "name": "Disciplina Geral 1",
            "hours": "80"
          }
        ],
        "total": "Carga Horária Total do Semestre: 400"
      },
      {
        "title": "2º Semestre",
        "rows": [
          {
            "name": "Administração de Pessoal",
            "hours": "60"
          },
          {
            "name": "Funções e Processos Administrativos",
            "hours": "60"
          },
          {
            "name": "Gestão de Desempenho",
            "hours": "30"
          },
          {
            "name": "Gestão do Clima Organizacional",
            "hours": "30"
          },
          {
            "name": "Projeto Integrador II",
            "hours": "80"
          },
          {
            "name": "Remuneração e Recompensas",
            "hours": "60"
          },
          {
            "name": "Disciplina Geral 2",
            "hours": "80"
          }
        ],
        "total": "Carga Horária Total do Semestre: 400"
      },
      {
        "title": "3º Semestre",
        "rows": [
          {
            "name": "Administração Estratégica",
            "hours": "30"
          },
          {
            "name": "Jogos e Dinâmicas Vivenciais",
            "hours": "60"
          },
          {
            "name": "Liderança e Gestão de Equipes",
            "hours": "30"
          },
          {
            "name": "Projeto Integrador III",
            "hours": "80"
          },
          {
            "name": "Recrutamento e Seleção de Pessoas",
            "hours": "60"
          },
          {
            "name": "Saúde e Segurança do Trabalhador",
            "hours": "60"
          },
          {
            "name": "Disciplina Geral 3",
            "hours": "80"
          }
        ],
        "total": "Carga Horária Total do Semestre: 400"
      },
      {
        "title": "4º Semestre",
        "rows": [
          {
            "name": "Comportamento Organizacional",
            "hours": "60"
          },
          {
            "name": "Estatística Aplicada à Administração",
            "hours": "60"
          },
          {
            "name": "Projeto Integrador IV",
            "hours": "80"
          },
          {
            "name": "Relacionamento Interpessoal",
            "hours": "60"
          },
          {
            "name": "Treinamento e Desenvolvimento",
            "hours": "60"
          },
          {
            "name": "Disciplina Geral 4",
            "hours": "80"
          },
          {
            "name": "Atividades Complementares",
            "hours": "60"
          }
        ],
        "total": "Carga Horária Total do Semestre: 460"
      }
    ]
  }
]

export const POST_COURSES: PostCourse[] = [
  {
    "slug": "marketing-digital",
    "name": "Marketing Digital",
    "image": "https://faal.com.br/wp-content/uploads/2026/12/mkt-digital.png",
    "subtitle": "Pós graduação Lato sensu em Marketing Digital e Mídias Sociais",
    "sections": [
      {
        "title": "Objetivos",
        "paragraphs": [
          "Criar e gerenciar negócios inovadores, especificamente para internet;",
          "Apreender ferramentas de gestão empresarial e de relacionamento, tendo em vista a sustentabilidade do negócio;",
          "Compreender o funcionamento e o papel da internet nas relações entre ferramentas, tecnologias e tendências, de maneira a fornecer bases sólidas para a capacitação na gestão de modelos de negócios, sistemas, aplicações, produtos e serviços;",
          "Conhecer os mecanismos para assegurar a proteção do conhecimento e da tecnologia, de modo a transformar os resultados das ideias inovadoras em valor agregado."
        ]
      },
      {
        "title": "Público Alvo",
        "paragraphs": [
          "O curso destina-se ao profissional que busca capacitação para empreender ou já seja proprietário do seu próprio negócio, utilizando ferramentas de gestão voltadas para internet; Interessados em discutir e gerar inovações."
        ]
      }
    ]
  },
  {
    "slug": "mba-empresarial",
    "name": "MBA – Gestão Empresarial",
    "image": "https://faal.com.br/wp-content/uploads/2026/12/mba.png",
    "subtitle": "MBA em Gestão Empresarial",
    "sections": [
      {
        "title": "Objetivos",
        "paragraphs": [
          "Exercitar o gerenciamento estratégico com foco em processos e resultados organizacionais.",
          "Proporcionar troca de experiência executiva com visão abrangente, considerando o crescimento sustentável com ênfase na competitividade.",
          "Proporcionar o conhecimento de ferramentas e técnicas capazes de auxiliar o profissional na tomada de decisões relacionadas à gestão de recursos financeiros, investimentos e planejamento no ambiente empresarial.",
          "Identificar possíveis soluções e implicações, para tomada de decisões sólidas e fundamentadas.",
          "Desenvolver o pensamento analítico e aprimorar sua capacidade de resolução de problemas com foco em resultados."
        ]
      },
      {
        "title": "Público Alvo",
        "paragraphs": [
          "O curso destina-se a executivos graduados interessados em aprofundar conceitos e práticas de gestão nas principais áreas funcionais da empresa; Empreendedores; Profissionais que buscam capacitação em ambientes de tomada de decisão; Profissionais que buscam atualização sobre ferramentas de gestão. Profissionais que sentem necessidades de aperfeiçoamento ou que atingiram em suas carreiras posições que os obrigam a alcançar novos níveis de formação acadêmica."
        ]
      }
    ]
  },
  {
    "slug": "psicologia-organizacional",
    "name": "Psicologia Organizacional",
    "image": "https://faal.com.br/wp-content/uploads/2026/12/psicologia-organizacional.png",
    "subtitle": "Pós Graduação Lato Sensu em Psicologia Organizacional",
    "sections": [
      {
        "title": "Objetivos",
        "paragraphs": [
          "Exercitar o gerenciamento estratégico com foco em processos e resultados organizacionais.",
          "Capacitar líderes e empresários no desenvolvimento de pessoas;",
          "Desenvolver habilidades para treinamentos;",
          "Liderar equipes e administrar conflitos;",
          "Proporcionar o conhecimento de ferramentas e técnicas capazes de auxiliar o profissional na tomada de decisões relacionadas à gestão de pessoas, treinamento e planejamento de carreiras;",
          "Identificar possíveis soluções e implicações, para tomada de decisões sólidas e fundamentadas."
        ]
      },
      {
        "title": "Público Alvo",
        "paragraphs": [
          "O curso destina-se a executivos graduados interessados em aprofundar conceitos e práticas organizacionais de gestão de pessoas ; Profissionais que buscam capacitação em ambientes de tomada de decisão e administração de conflitos; Profissionais que sentem necessidades de aperfeiçoamento ou que atingiram em suas carreiras posições que os obrigam a alcançar novos níveis de formação acadêmica. Recursos Humanos, Psicologia, Administração, Processos Gerenciais e área afins."
        ]
      }
    ]
  }
]

export const EXTENSION_COURSES: ExtensionCourse[] = [
  {
    "slug": "auriculoterapia",
    "name": "Auriculoterapia",
    "image": "https://faal.com.br/wp-content/uploads/2026/08/Curso-de-Ariculoterapia.png",
    "duration": "18h",
    "teacher": "Profa. Renata Martins Prada",
    "teacherBio": "Fisioterapeuta, pós graduada em lesões musculoesqueléticas, acupunturista, terapeuta integrativa, docente de massoterapia e práticas integrativas.",
    "investment": null,
    "slogan": "Domine a Auriculoterapia e impulsione sua carreira!",
    "about": [
      "O Curso de Auriculoterapia foi desenvolvido para apresentar os fundamentos teóricos e práticos da técnica, proporcionando aos participantes conhecimentos sobre os princípios da auriculoterapia, localização dos pontos auriculares, técnicas de aplicação e cuidados necessários para uma prática segura e responsável.",
      "Durante os encontros, serão abordados conteúdos teóricos e atividades práticas, permitindo que o participante desenvolva familiaridade com a avaliação auricular e com os principais procedimentos utilizados na técnica."
    ],
    "certificate": "Certificado ao final do curso, conforme os critérios de participação e conclusão.",
    "audience": [
      "É destinado a profissionais da saúde, terapeutas holísticos e pessoas interessadas no aprendizado de práticas integrativas para bem-estar e controle da dor. Como é um curso livre, não requer pré-requisito básico."
    ],
    "sessions": [
      {
        "title": "ENCONTRO 1 Introdução à Auriculoterapia",
        "date": "24/09/2026",
        "items": [
          "História e origem da auriculoterapia",
          "Conceitos e fundamentos da técnica",
          "Princípios da Medicina Tradicional Chinesa relacionados à prática",
          "Anatomia e fisiologia básica da orelha",
          "Indicações e limitações da auriculoterapia"
        ]
      },
      {
        "title": "ENCONTRO 2 Avaliação Auricular",
        "date": "01/10/2026",
        "items": [
          "Princípios da avaliação auricular",
          "Identificação das regiões e pontos auriculares",
          "Mapa auricular",
          "Observação de alterações e sinais na orelha",
          "Preparação para o atendimento"
        ]
      },
      {
        "title": "ENCONTRO 3 Principais Pontos Auriculares",
        "date": "08/10/2026",
        "items": [
          "Localização dos principais pontos",
          "Pontos relacionados aos sistemas e órgãos",
          "Pontos utilizados para equilíbrio e bem-estar",
          "Estudo prático do mapa auricular",
          "Exercícios de localização dos pontos"
        ]
      },
      {
        "title": "ENCONTRO 4 Técnicas e Materiais",
        "date": "15/10/2026",
        "items": [
          "Principais materiais utilizados",
          "Sementes, esferas e outros recursos",
          "Técnicas de aplicação",
          "Higienização e cuidados",
          "Contraindicações e precauções"
        ]
      },
      {
        "title": "ENCONTRO 5 Prática de Auriculoterapia",
        "date": "22/10/2026",
        "items": [
          "Avaliação auricular",
          "Seleção dos pontos",
          "Montagem de protocolos",
          "Aplicação prática",
          "Simulação de atendimentos"
        ]
      },
      {
        "title": "ENCONTRO 6 Atendimento Prático e Integração",
        "date": "29/10/2026",
        "items": [
          "Revisão dos conteúdos",
          "Avaliação prática",
          "Elaboração de protocolos",
          "Prática supervisionada",
          "Orientações para aplicação dos conhecimentos"
        ]
      }
    ]
  },
  {
    "slug": "formacao-em-reiki",
    "name": "Formação em Reiki",
    "image": "https://faal.com.br/wp-content/uploads/2026/08/Formacao-em-Reiki.png",
    "duration": null,
    "teacher": "Profa. Renata Martins Prada",
    "teacherBio": "Fisioterapeuta, pós graduada em lesões musculoesqueléticas, acupunturista, terapeuta integrativa, docente de massoterapia e práticas integrativas.",
    "investment": null,
    "slogan": "Domine o Reiki e impulsione sua carreira!",
    "about": [
      "O Curso de Reiki – Níveis 1 e 2 foi desenvolvido para proporcionar aos participantes uma formação introdutória e prática nos fundamentos do Reiki, avançando posteriormente para técnicas e conhecimentos correspondentes ao Nível 2.",
      "Ao longo dos encontros, serão trabalhados conceitos, princípios, técnicas de aplicação, autoaplicação, utilização dos símbolos, práticas presenciais e técnicas de aplicação à distância, sempre com atividades práticas para consolidar o aprendizado."
    ],
    "certificate": "Certificado ao final do curso, conforme os critérios de participação e conclusão.",
    "audience": [
      "O curso de Reiki Nível 1 (conhecido como \"O Despertar\" ou Shoden) é destinado a qualquer pessoa, pois não exige nenhum conhecimento prévio, formação acadêmica ou \"dom especial\". O Reiki Nível 2 (conhecido como \"A Transformação\" ou Okuden) é destinado exclusivamente a quem já concluiu o Nível 1 e deseja expandir o alcance do tratamento para o campo mental, emocional e à distância."
    ],
    "sessions": [
      {
        "title": "ENCONTRO 1 Introdução ao Reiki",
        "date": "05/11/2026",
        "items": [
          "História e origem do Reiki",
          "Conceitos e fundamentos",
          "Princípios do Reiki",
          "Energia, equilíbrio e bem-estar",
          "Ética e responsabilidade na prática",
          "Preparação para a prática"
        ]
      },
      {
        "title": "ENCONTRO 2 Reiki Nível 1",
        "date": "12/11/2026",
        "items": [
          "Fundamentos do Reiki Nível 1",
          "Técnicas de aplicação",
          "Autoaplicação",
          "Aplicação em outras pessoas",
          "Posicionamento das mãos",
          "Preparação do ambiente",
          "Prática de Reiki"
        ]
      },
      {
        "title": "ENCONTRO 3 Prática do Reiki Nível 1",
        "date": "19/11/2026",
        "items": [
          "Revisão dos conteúdos",
          "Prática de autoaplicação",
          "Aplicação presencial",
          "Técnicas de harmonização",
          "Desenvolvimento da percepção durante a prática",
          "Exercícios supervisionados"
        ]
      },
      {
        "title": "ENCONTRO 4 Reiki Nível 2",
        "date": "26/11/2026",
        "items": [
          "Introdução aos fundamentos do Reiki Nível 2",
          "Aprofundamento da prática",
          "Apresentação dos símbolos do Reiki",
          "Significado e utilização dos símbolos",
          "Técnicas de aplicação",
          "Introdução à aplicação à distância",
          "Prática supervisionada"
        ]
      },
      {
        "title": "ENCONTRO 5 Técnicas do Reiki Nível 2",
        "date": "03/12/2026",
        "items": [
          "Aplicação do Reiki à distância",
          "Utilização prática dos símbolos",
          "Técnicas de harmonização",
          "Meditação e concentração",
          "Práticas de desenvolvimento energético",
          "Exercícios práticos"
        ]
      },
      {
        "title": "ENCONTRO 6 Prática e Integração",
        "date": "10/12/2026",
        "items": [
          "Revisão dos conteúdos dos Níveis 1 e 2",
          "Prática integrada",
          "Aplicação presencial",
          "Aplicação à distância",
          "Orientações para continuidade da prática",
          "Ética e responsabilidade",
          "Encerramento do curso"
        ]
      }
    ]
  },
  {
    "slug": "atendimento-que-vende",
    "name": "Atendimento que Vende",
    "image": "https://faal.com.br/wp-content/uploads/2026/08/Atendimento-em-Vendas.png",
    "duration": null,
    "teacher": "Prof. Me. Danilo Aparecido Travaioli",
    "teacherBio": "Mestre em Administração pela Must University (Flórida, EUA), Especialista em Logística Empresarial e Supply Chain pelo IBE FGV e Bacharel em Administração de Empresas pela FACECAP de Capivari.",
    "investment": null,
    "slogan": "Domine a prática do atendimento que vende e impulsione sua carreira!",
    "about": [
      "O curso Atendimento que Vende foi desenvolvido para profissionais que atuam diretamente com clientes e desejam transformar o atendimento em uma experiência capaz de gerar vendas, relacionamento e fidelização.",
      "Mais do que atender, o profissional precisa compreender as necessidades do cliente, estabelecer uma comunicação eficiente, apresentar soluções adequadas e criar oportunidades comerciais sem tornar o atendimento invasivo.",
      "Durante os encontros, serão trabalhadas técnicas práticas de atendimento, comunicação, empatia, identificação de necessidades, oferta de produtos e serviços, vendas complementares, tratamento de reclamações e fidelização.",
      "O curso contará com exercícios práticos, estudos de caso, dinâmicas e simulações de situações reais de atendimento e vendas.",
      "Ao final do curso, o participante estará preparado para:",
      "Realizar um atendimento mais profissional e humanizado; Desenvolver uma comunicação mais eficiente; Identificar diferentes perfis de consumidores; Utilizar a empatia no relacionamento com clientes; Identificar necessidades e oportunidades; Realizar abordagens comerciais adequadas; Fazer ofertas adicionais; Utilizar estratégias de cross-selling e up-selling; Aumentar o potencial de vendas durante o atendimento; Lidar com reclamações e situações de conflito; Recuperar clientes insatisfeitos; Criar estratégias de fidelização; Melhorar a experiência do cliente; Transformar atendimento em relacionamento e resultados.",
      "Curso com atividades práticas, exercícios, estudos de caso e simulações de situações reais de atendimento."
    ],
    "certificate": "Certificado ao final do curso, conforme os critérios de participação e conclusão.",
    "audience": [
      "Vendedores",
      "Atendentes e Recepcionistas",
      "Representantes comerciais",
      "Consultores de vendas",
      "Profissionais de atendimento",
      "Supervisores e gestores comerciais",
      "Empresários e empreendedores",
      "Profissionais que trabalham com vendas B2B ou B2C",
      "Profissionais que desejam ingressar na área comercial",
      "Autônomos e prestadores de serviços",
      "Profissionais que desejam melhorar sua capacidade de negociação e relacionamento com clientes"
    ],
    "sessions": [
      {
        "title": "ENCONTRO 1 O Atendimento como Diferencial Competitivo",
        "date": "28/10/2026",
        "items": [
          "O papel estratégico do atendimento",
          "Atendimento x experiência do cliente",
          "Atendimento humanizado",
          "A importância do primeiro contato",
          "Postura profissional",
          "Comunicação verbal e não verbal",
          "Construção de confiança",
          "Como transformar atendimento em oportunidade de negócio",
          "Atividade prática: análise de situações de atendimento"
        ]
      },
      {
        "title": "ENCONTRO 2 Comunicação, Empatia e Perfil do Consumidor",
        "date": "04/11/2026",
        "items": [
          "Comunicação eficiente com o cliente",
          "Escuta ativa",
          "Empatia no atendimento",
          "Inteligência emocional",
          "Diferentes perfis de consumidores",
          "Como adaptar a comunicação ao perfil do cliente",
          "Linguagem positiva",
          "Comunicação em situações difíceis",
          "Atividade prática: identificação de perfis de consumidores"
        ]
      },
      {
        "title": "ENCONTRO 3 Identificação de Necessidades e Abordagem",
        "date": "11/11/2026",
        "items": [
          "Como identificar as necessidades do cliente",
          "Perguntas estratégicas",
          "Técnicas de sondagem",
          "Necessidades explícitas e implícitas",
          "Abordagem sem pressão",
          "Apresentação de soluções",
          "Construção de valor",
          "Personalização do atendimento",
          "Atividade prática: simulação de atendimento"
        ]
      },
      {
        "title": "ENCONTRO 4 Transformando Atendimento em Venda",
        "date": "18/11/2026",
        "items": [
          "Como identificar oportunidades de venda",
          "Oferta adicional",
          "Venda complementar",
          "Cross-selling",
          "Up-selling",
          "Como aumentar o ticket médio",
          "Apresentação de produtos e serviços",
          "Argumentação comercial",
          "Momento adequado para realizar uma oferta",
          "Atividade prática: criação de estratégias de venda durante o atendimento"
        ]
      },
      {
        "title": "ENCONTRO 5 Reclamações, Conflitos e Recuperação do Cliente",
        "date": "25/11/2026",
        "items": [
          "Por que os clientes reclamam",
          "Reclamação como oportunidade de melhoria",
          "Técnicas para lidar com clientes insatisfeitos",
          "Comunicação em situações de conflito",
          "Controle emocional",
          "Como transformar uma experiência negativa em positiva",
          "Recuperação de clientes",
          "Solução de problemas",
          "Atividade prática: simulação de situações de conflito"
        ]
      },
      {
        "title": "ENCONTRO 6 Fidelização e Experiência do Cliente",
        "date": "02/12/2026",
        "items": [
          "O que faz um cliente voltar",
          "Fidelização e relacionamento",
          "Pós-venda",
          "Experiência do cliente",
          "Encantamento",
          "Construção de relacionamento de longo prazo",
          "Estratégias para estimular recompra",
          "Indicação de novos clientes",
          "Indicadores de atendimento",
          "Construção de um plano de ação",
          "Simulação final: do atendimento à fidelização"
        ]
      }
    ]
  },
  {
    "slug": "vendas-de-alta-performance",
    "name": "Vendas de Alta Performance",
    "image": "https://faal.com.br/wp-content/uploads/2026/08/Alta-Performance.png",
    "duration": null,
    "teacher": "Prof. Me. Danilo Aparecido Travaioli",
    "teacherBio": "Mestre em Administração pela Must University (Flórida, EUA), Especialista em Logística Empresarial e Supply Chain pelo IBE FGV e Bacharel em Administração de Empresas pela FACECAP de Capivari.",
    "investment": null,
    "slogan": "Domine as vendas e impulsione sua carreira!",
    "about": [
      "O Curso de Vendas de Alta Performance – Da Prospecção ao Fechamento foi desenvolvido para profissionais que desejam aprimorar suas competências comerciais, aumentar a conversão de oportunidades em vendas e construir relacionamentos mais sólidos com os clientes.",
      "Durante os encontros, serão trabalhadas técnicas práticas de prospecção, abordagem, comunicação, negociação, tratamento de objeções, fechamento e pós-venda, proporcionando ao participante ferramentas aplicáveis ao cotidiano profissional.",
      "O curso combina conhecimentos de comportamento do consumidor, técnicas de vendas, comunicação persuasiva e gestão do relacionamento com o cliente, com atividades práticas e simulações de situações reais de vendas.",
      "Ao final do curso, o participante estará preparado para:",
      "Prospectar novos clientes; Identificar oportunidades de vendas; Realizar abordagens comerciais mais eficientes; Utilizar técnicas de comunicação e escuta ativa; Identificar necessidades dos clientes; Apresentar produtos e serviços de forma estratégica; Superar objeções; Negociar com mais segurança; Utilizar técnicas de fechamento; Aumentar o ticket médio; Realizar follow-up; Fidelizar clientes; Acompanhar indicadores comerciais; Desenvolver um plano de ação para melhorar seus resultados em vendas.",
      "Curso com atividades práticas, exercícios e simulações de situações reais de vendas."
    ],
    "certificate": "Certificado ao final do curso, conforme os critérios de participação e conclusão.",
    "audience": [
      "Vendedores",
      "Atendentes e Recepcionistas",
      "Representantes comerciais",
      "Consultores de vendas",
      "Profissionais de atendimento",
      "Supervisores e gestores comerciais",
      "Empresários e empreendedores",
      "Profissionais que trabalham com vendas B2B ou B2C",
      "Profissionais que desejam ingressar na área comercial",
      "Autônomos e prestadores de serviços",
      "Profissionais que desejam melhorar sua capacidade de negociação e relacionamento com clientes"
    ],
    "sessions": [
      {
        "title": "ENCONTRO 1 O Profissional de Vendas de Alta Performance",
        "date": "16/09/2026",
        "items": [
          "O papel estratégico do profissional de vendas",
          "Perfil e competências do vendedor de alta performance",
          "Mentalidade comercial",
          "Comportamento do consumidor",
          "Jornada de compra",
          "Construção de confiança e credibilidade",
          "Comunicação verbal e não verbal",
          "Ética nas relações comerciais",
          "Atividade prática: identificação do perfil comercial"
        ]
      },
      {
        "title": "ENCONTRO 2 Prospecção e Captação de Clientes",
        "date": "23/09/2026",
        "items": [
          "O que é prospecção e sua importância",
          "Prospecção ativa e receptiva",
          "Identificação do cliente potencial",
          "Perfil de Cliente Ideal – ICP",
          "Fontes para geração de oportunidades",
          "Prospecção presencial, telefone, WhatsApp e redes sociais",
          "Abordagem inicial",
          "Construção de scripts comerciais",
          "Atividade prática: criação de uma abordagem de prospecção"
        ]
      },
      {
        "title": "ENCONTRO 3 Abordagem, Sondagem e Necessidades do Cliente",
        "date": "30/09/2026",
        "items": [
          "Técnicas de abordagem",
          "Como iniciar uma conversa comercial",
          "Escuta ativa",
          "Perguntas estratégicas",
          "Identificação das necessidades do cliente",
          "Necessidades explícitas e implícitas",
          "Construção de valor",
          "Personalização da proposta",
          "Atividade prática: simulação de atendimento e sondagem"
        ]
      },
      {
        "title": "ENCONTRO 4 Argumentação, Objeções e Negociação",
        "date": "07/10/2026",
        "items": [
          "Técnicas de argumentação",
          "Benefícios x características do produto ou serviço",
          "Como apresentar valor",
          "Principais objeções em vendas",
          "Como lidar com “está caro”, “vou pensar” e “vou pesquisar”",
          "Técnicas de negociação",
          "Concessões e contrapartidas",
          "Comunicação persuasiva",
          "Atividade prática: simulação de negociação"
        ]
      },
      {
        "title": "ENCONTRO 5 Fechamento e Conversão de Vendas",
        "date": "14/10/2026",
        "items": [
          "O momento do fechamento",
          "Identificação dos sinais de compra",
          "Técnicas de fechamento",
          "Redução de insegurança na decisão",
          "Cross-selling e up-selling",
          "Como aumentar o ticket médio",
          "Follow-up",
          "Recuperação de oportunidades perdidas",
          "Atividade prática: simulações de fechamento"
        ]
      },
      {
        "title": "ENCONTRO 6 Pós-venda, Fidelização e Gestão Comercial",
        "date": "21/10/2026",
        "items": [
          "A importância do pós-venda",
          "Fidelização e relacionamento com o cliente",
          "Experiência do cliente",
          "Indicação e geração de novas oportunidades",
          "Gestão da carteira de clientes",
          "Metas comerciais",
          "Principais indicadores de vendas",
          "Taxa de conversão",
          "Ticket médio",
          "Ciclo de vendas",
          "Construção de um plano de ação comercial",
          "Simulação final: da prospecção ao fechamento"
        ]
      }
    ]
  },
  {
    "slug": "excel-basico",
    "name": "Excel Básico",
    "image": "https://faal.com.br/wp-content/uploads/2026/09/1-1_.png",
    "duration": null,
    "teacher": "Prof. Daniel Carlos Ferreira",
    "teacherBio": "Profissional com mais de 20 anos de trajetória sólida nas áreas de TI e Docência em TI. Pós-Graduado em Gerenciamento de Projetos, possui ampla experiência em infraestrutura de redes, cabeamento estruturado, servidores e desenvolvimento web.",
    "investment": null,
    "slogan": "Vá do zero às primeiras planilhas profissionais!",
    "about": [
      "O Curso de Excel Básico foi desenvolvido para quem deseja aprender a utilizar o Microsoft Excel de maneira prática, organizada e eficiente, mesmo que tenha pouco ou nenhum conhecimento prévio da ferramenta.",
      "Durante os encontros, o participante aprenderá desde os primeiros passos na construção de planilhas até a utilização de fórmulas, funções, filtros, gráficos e recursos essenciais para organização e análise de informações.",
      "As aulas terão abordagem predominantemente prática, permitindo que o participante desenvolva planilhas que podem ser aplicadas imediatamente em atividades administrativas, financeiras, comerciais, logísticas e profissionais."
    ],
    "certificate": "Certificado ao final do curso, conforme os critérios de participação e conclusão.",
    "audience": [
      "Curso indicado para iniciantes, com abordagem prática."
    ],
    "sessions": [
      {
        "title": "ENCONTRO 1 Primeiros Passos no Excel",
        "date": "21/09/2026 Segunda-feira",
        "items": [
          "Conhecendo a interface do Excel",
          "Linhas, colunas, células e planilhas",
          "Inserção e edição de dados",
          "Formatação de células",
          "Formatação de números, moedas, datas e percentuais",
          "Ajuste de linhas e colunas",
          "Organização de planilhas",
          "Salvamento e gerenciamento de arquivos",
          "Exercícios práticos"
        ]
      },
      {
        "title": "ENCONTRO 2 Fórmulas e Funções Essenciais",
        "date": "22/09/2026 Terça-feira",
        "items": [
          "Conceito de fórmulas",
          "Operadores matemáticos",
          "Referências de células",
          "Função SOMA",
          "Função MÉDIA",
          "Funções MÁXIMO e MÍNIMO",
          "Introdução à função SE",
          "Exercícios aplicados ao cotidiano profissional"
        ]
      },
      {
        "title": "ENCONTRO 3 Organização e Análise de Dados",
        "date": "23/09/2026 Quarta-feira",
        "items": [
          "Classificação de informações",
          "Filtros",
          "Localização de informações",
          "Formatação condicional",
          "Organização de bases de dados",
          "Introdução à utilização de tabelas",
          "Exercícios práticos"
        ]
      },
      {
        "title": "ENCONTRO 4 Gráficos e Planilha Profissional",
        "date": "24/09/2026 Quinta-feira",
        "items": [
          "Criação de gráficos",
          "Escolha do gráfico adequado",
          "Personalização de gráficos",
          "Configuração de impressão",
          "Cabeçalho e rodapé",
          "Preparação da planilha para impressão",
          "Desenvolvimento de uma planilha completa",
          "Desafio prático final",
          "Revisão dos principais conteúdos"
        ]
      }
    ]
  },
  {
    "slug": "excel-avancado",
    "name": "Excel Avançado",
    "image": "https://faal.com.br/wp-content/uploads/2026/09/2-1.png",
    "duration": null,
    "teacher": "Prof. Daniel Carlos Ferreira",
    "teacherBio": "Profissional com mais de 20 anos de trajetória sólida nas áreas de TI e Docência em TI. Pós-Graduado em Gerenciamento de Projetos, possui ampla experiência em infraestrutura de redes, cabeamento estruturado, servidores e desenvolvimento web.",
    "investment": "Investimento: R$ 500,00 à vista (Pagamento via PIX ou cartão de débito) Consulte valor do curso parcelado. *Turmas sujeitas a quórum mínimo. Em caso de cancelamento, o valor é reembolsado",
    "slogan": "Analise dados, aprenda funções avançadas e dashboards que vão impulsionar sua carreira!",
    "about": [
      "O Curso de Excel Avançado foi desenvolvido para profissionais e estudantes que já possuem conhecimentos básicos de Excel e desejam ampliar sua capacidade de análise, organização e tratamento de dados.",
      "Durante o curso, o participante aprenderá a utilizar funções avançadas, trabalhar com grandes volumes de informações, realizar pesquisas e cruzamentos de dados, construir tabelas dinâmicas, desenvolver indicadores e criar dashboards para apoio à tomada de decisão.",
      "A metodologia será predominantemente prática, utilizando situações encontradas nas áreas administrativa, financeira, comercial, logística e de gestão."
    ],
    "certificate": "Certificado ao final do curso, conforme os critérios de participação e conclusão.",
    "audience": [
      "Curso recomendado para quem já possui conhecimentos básicos de Excel, com aulas predominantemente práticas e desenvolvimento de atividades voltadas ao ambiente profissional."
    ],
    "sessions": [
      {
        "title": "Encontro 1 Revisão e Produtividade no Excel",
        "date": "28/09/2026 Segunda-feira",
        "items": [
          "Revisão das principais funções",
          "Referências relativas e absolutas",
          "Organização de bases de dados",
          "Atalhos para produtividade",
          "Boas práticas na construção de planilhas",
          "Tratamento e padronização de informações"
        ]
      },
      {
        "title": "Encontro 2 Funções Lógicas",
        "date": "29/09/2026 Terça-feira",
        "items": [
          "Função SE",
          "SE com múltiplas condições",
          "Funções E e OU",
          "SEERRO",
          "Funções condicionais",
          "Construção de regras automatizadas",
          "Exercícios empresariais"
        ]
      },
      {
        "title": "Encontro 3 Funções de Pesquisa e Referência",
        "date": "30/09/2026 Quarta-feira",
        "items": [
          "PROCV",
          "PROCX",
          "ÍNDICE",
          "CORRESP",
          "Cruzamento de informações",
          "Pesquisa entre diferentes planilhas",
          "Tratamento de erros em consultas"
        ]
      },
      {
        "title": "Encontro 4 Funções para Análise de Dados",
        "date": "01/10/2026 Quinta-feira",
        "items": [
          "SOMASE",
          "SOMASES",
          "CONT.SE",
          "CONT.SES",
          "MÉDIASE",
          "Funções de texto",
          "Funções de data",
          "Combinação de funções",
          "Exercícios aplicados"
        ]
      },
      {
        "title": "Encontro 5 Tabelas e Tabelas Dinâmicas",
        "date": "05/10/2026 Segunda-feira",
        "items": [
          "Transformação de dados em tabelas",
          "Organização de bases",
          "Criação de tabelas dinâmicas",
          "Campos, linhas e colunas",
          "Filtros",
          "Segmentação de dados",
          "Análise de grandes volumes de informações"
        ]
      },
      {
        "title": "Encontro 6 Gráficos e Indicadores",
        "date": "06/10/2026 Terça-feira",
        "items": [
          "Gráficos avançados",
          "Gráficos vinculados a dados",
          "Indicadores de desempenho",
          "KPIs",
          "Formatação condicional avançada",
          "Construção de painéis gerenciais",
          "Visualização profissional das informações"
        ]
      },
      {
        "title": "Encontro 7 Dashboards no Excel",
        "date": "07/10/2026 Quarta-feira",
        "items": [
          "Conceito de dashboard",
          "Planejamento do painel",
          "Organização dos indicadores",
          "Integração entre tabelas e gráficos",
          "Segmentação de dados",
          "Construção de dashboard interativo",
          "Boas práticas de apresentação gerencial"
        ]
      },
      {
        "title": "Encontro 8 Projeto Prático Integrador",
        "date": "08/10/2026 Quinta-feira",
        "items": [
          "Desenvolvimento de uma base de dados",
          "Tratamento das informações",
          "Aplicação de funções avançadas",
          "Construção de tabela dinâmica",
          "Desenvolvimento de indicadores",
          "Construção de dashboard",
          "Apresentação do projeto",
          "Revisão geral",
          "Orientações para aplicação profissional"
        ]
      }
    ]
  },
  {
    "slug": "libras",
    "name": "Libras",
    "image": "https://faal.com.br/wp-content/uploads/2026/09/Libras-1.png",
    "duration": "24h",
    "teacher": "Profa. Fernanda Angélica",
    "teacherBio": "Formação em Tradução e Interpretação Libras/Português, Graduanda em Pedagogia no último semestre e Professor Instrutor de Libras em andamento.",
    "investment": null,
    "slogan": "Desenvolva habilidades práticas em Libras aplicadas à surdez e autismo!",
    "about": [
      "O curso tem como finalidade capacitar profissionais, familiares e educadores que já possuem conhecimento prévio da Língua Brasileira de Sinais (Libras). Seu foco está no ensino de sinais e estratégias específicas para a comunicação com crianças surdas e autistas, considerando os diferentes contextos em que elas estão inseridas. A proposta é oferecer acesso a práticas que favoreçam a inclusão, a expressão e o desenvolvimento da língua em ambientes educacionais, clínicos e familiares."
    ],
    "certificate": "Certificado ao final do curso, conforme os critérios de participação e conclusão",
    "audience": [
      "Curso indicado para pessoas que já possuem conhecimento prévio, focando na comunicação com crianças surdas e autistas."
    ],
    "sessions": [
      {
        "title": "Encontro 1 Introdução à Libras com foco em Autismo",
        "date": "05/10/2026 Segunda-feira",
        "items": [
          "Revisão dos principais sinais para participantes com experiência prévia",
          "Panorama sobre surdez, autismo e deficiência múltipla",
          "Reflexão sobre a importância da comunicação inclusiva",
          "Dinâmica: roda de conversa com sinais básicos de apresentação"
        ]
      },
      {
        "title": "Encontro 2 O Diagnóstico",
        "date": "19/10/2026 Segunda-feira",
        "items": [
          "Vocabulário em Libras voltado à avaliação clínica",
          "Sinais utilizados em testes, entrevistas e acompanhamento familiar",
          "Termos e expressões da equipe multidisciplinar no processo diagnóstico"
        ]
      },
      {
        "title": "Encontro 3 Após o Laudo",
        "date": "26/10/2026 Segunda-feira",
        "items": [
          "Sinais relacionados a documentações, exames e recomendações médicas",
          "Vocabulário sobre decisões legais e direitos da criança",
          "Dinâmica: trabalho em grupo com simulações de situações reais"
        ]
      },
      {
        "title": "Encontro 4 A Aceitação",
        "date": "09/11/2026 Segunda-feira",
        "items": [
          "Vocabulário familiar: apoio, amor e cuidado",
          "Sinais para rede de apoio e benefícios sociais",
          "Prática: atividades sobre acolhimento e pertencimento"
        ]
      },
      {
        "title": "Encontro 5 Adaptações Necessárias",
        "date": "16/11/2026 Segunda-feira",
        "items": [
          "Sinais referentes a adaptações escolares e sociais",
          "Estratégias pedagógicas para crianças surdas e autistas",
          "Uso de recursos visuais e materiais de apoio",
          "Dinâmica: elaboração de atividades adaptadas com Libras"
        ]
      },
      {
        "title": "Encontro 6 Reconhecendo as Emoções",
        "date": "23/11/2026 Segunda-feira",
        "items": [
          "Vocabulário de sentimentos e estados emocionais",
          "Técnicas de comunicação empática e respeitosa em Libras",
          "Prática: jogos e atividades interativas com sinais de emoções"
        ]
      },
      {
        "title": "Encontro 7 Sinais Complementares da Área",
        "date": "30/11/2026 Segunda-feira",
        "items": [
          "Vocabulário de saúde, segurança e prevenção",
          "Discussão sobre desafios e oportunidades na inclusão",
          "Sinais para rotinas de cuidado e prevenção"
        ]
      },
      {
        "title": "Encontro 8 Alimentação e Higiene",
        "date": "07/12/2026 Segunda-feira",
        "items": [
          "Vocabulário de alimentação, com foco em seletividade alimentar",
          "Sinais de higiene e autocuidado",
          "Encerramento: aula prática integrando todos os sinais aprendidos em uma rotina completa"
        ]
      }
    ]
  },
  {
    "slug": "sketchup",
    "name": "SketchUp",
    "image": "https://faal.com.br/wp-content/uploads/2026/10/1.png",
    "duration": "24h",
    "teacher": "Profa. Daniela",
    "teacherBio": "Arquiteta e designer de interiores com quase 15 anos de experiência, além de mestre em Ciência da Computação há 20 anos. Atua como docente na Faculdade de Administração e Artes de Limeira e está à frente da AGILIZARI LTDA, empresa especializada no desenvolvimento de projetos e na gestão de processos de regularização de imóveis residenciais e comerciais junto à Prefeituras, Receita Federal e Cartórios de Registro de Imóveis.",
    "investment": null,
    "slogan": "Desenvolva habilidades práticas em SKETCHUP",
    "about": [
      "O curso tem como finalidade capacitar estudantes e profissionais de arquitetura, design de interiores e engenharia no domínio dos conceitos essenciais do SketchUp integrados às novas ferramentas de Inteligência Artificial generativa. A metodologia foca em ganho de produtividade: do desenho volumétrico e organização de layout até a geração de estudos conceituais, texturas realistas e renders rápidos com IA."
    ],
    "certificate": null,
    "audience": [
      "Curso indicado para estudantes e profissionais de arquitetura, design de interiores e engenharia."
    ],
    "sessions": [
      {
        "title": "Encontro 1 – Interface e Modelagem Básica 3D",
        "date": "",
        "items": [
          "Apresentação da interface, barras de ferramentas, unidades e eixos.",
          "Navegação espacial (Orbit, Pan, Zoom) e atalhos essenciais.",
          "Ferramentas primárias de desenho 2D e extrusão: Linha, Retângulo e Empurrar/Puxar.",
          "Prática: Construção dos primeiros volumes e fechamentos de alvenaria."
        ]
      },
      {
        "title": "Encontro 2 – Organização, Paredes e Aberturas",
        "date": "",
        "items": [
          "Importância e criação de Grupos e Componentes.",
          "Hierarquia de organização com Tags (camadas) e Outliner (Estrutura).",
          "Uso da Fita Métrica e Linhas Guia para locação exata de vãos de portas e janelas.",
          "Prática: Modelagem das paredes e de aberturas de um ambiente residencial."
        ]
      },
      {
        "title": "Encontro 3 – Mobiliário, 3D Warehouse e Marcenaria",
        "date": "",
        "items": [
          "Pesquisa, importação e limpeza de componentes leves no 3D Warehouse.",
          "Ferramentas de modificação: Mover, Rotacionar, Escalar e Copiar.",
          "Princípios de marcenaria sob medida simples: bancadas, painéis e nichos.",
          "Prática: Ambientação de layout e distribuição do mobiliário no espaço modelado."
        ]
      },
      {
        "title": "Encontro 4 – Materiais, Câmeras e Composição",
        "date": "",
        "items": [
          "Aplicação de cores e texturas nativas do SketchUp.",
          "Posicionamento de observador, enquadramento e perspectiva de 2 pontos.",
          "Criação de Cenas e preparação da base para a IA.",
          "Prática: Composição de duas perspectivas internas para renderização."
        ]
      },
      {
        "title": "Encontro 5 – Introdução à Inteligência Artificial para Renders",
        "date": "",
        "items": [
          "Panorama das IAs generativas de imagem aplicadas ao projeto.",
          "Engenharia de prompts voltada à arquitetura: materiais, iluminação natural e artificial e estilos de interiores.",
          "Prática: Primeiros testes de geração de imagem a partir das imagens do SketchUp."
        ]
      },
      {
        "title": "Encontro 6 – Criação de Pranchas e Início da Atividade Final",
        "date": "",
        "items": [
          "Montagem de prancha executiva.",
          "Montagem de prancha conceitual: “SketchUp 3D → Render IA”.",
          "Contextualização e início da atividade final."
        ]
      },
      {
        "title": "Encontro 7 – Atividade Final",
        "date": "",
        "items": [
          "Desenvolvimento do projeto utilizando as ferramentas apresentadas em aula.",
          "Desenvolvimento de imagens 3D com auxílio de renderização através da IA.",
          "Desenvolvimento de pranchas."
        ]
      },
      {
        "title": "Encontro 8 – Atividade Final e Apresentação",
        "date": "",
        "items": [
          "Término da atividade final.",
          "Apresentação da atividade para a turma.",
          "Encerramento, avaliação dos resultados e entrega de certificados.",
          "Projeto Final",
          "Desenvolvimento e apresentação de um projeto de interiores, integrando modelagem 3D no SketchUp, renderização com Inteligência Artificial e criação de pranchas de apresentação."
        ]
      }
    ]
  }
]
