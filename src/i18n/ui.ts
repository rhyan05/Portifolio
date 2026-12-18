import type { Lang } from "./types";

const pt = {
  meta: {
    title: "Rhyan Lemos - Desenvolvedor Full Stack",
    description:
      "Portfólio de Rhyan Lemos, Desenvolvedor Full Stack: projetos, skills, certificações, palestras e apresentação profissional.",
  },
  nav: {
    about: "Sobre",
    trajectory: "Trajetória",
    skills: "Skills",
    certifications: "Certificações",
    projects: "Projetos",
    talks: "Palestras",
    presentation: "Apresentação",
    contact: "Contato",
    menu: "Abrir menu",
    closeMenu: "Fechar menu",
    mainAria: "Navegação principal",
  },
  language: {
    label: "Idioma",
    pt: "PT",
    en: "EN",
  },
  motion: {
    enable: "Ativar animações",
    disable: "Desativar animações",
  },
  hero: {
    available: "Disponível para novos desafios",
    greeting: "Olá, eu sou",
    role: "Desenvolvedor Full Stack com foco em back-end. Construo aplicações web, APIs e integrações de pagamento.",
    description:
      "Trabalho com Python, FastAPI, React e TypeScript, Docker, CI/CD e bancos PostgreSQL, MongoDB e Elasticsearch. Também tenho experiência com gestão de projetos e metodologias ágeis (Scrum e Kanban).",
    viewResume: "Ver Currículo",
    linkedin: "LinkedIn",
    viewPresentation: "Ver apresentação",
    stats: {
      certifications: "Certificações",
      talks: "Palestras & eventos",
      stack: "Web & Cloud",
    },
    badge: "Full Stack Developer",
    explore: "Explore",
    goToAbout: "Ir para a seção Sobre",
  },
  about: {
    eyebrow: "Sobre mim",
    title: "Como eu trabalho",
    subtitle: "Conheça um pouco mais sobre minha jornada e expertise",
    lead: [
      "Sou Desenvolvedor Full Stack com foco em back-end. Desenvolvo aplicações web, APIs REST e integrações de pagamento, com Python, FastAPI, React e TypeScript. Na REVIO, criei do zero uma API de métricas e telemetria que registra o comportamento dos usuários e processa mais de 15 mil requisições por dia, com picos de 45 usuários simultâneos: dados que orientam melhorias de produto e a captura de erros em tempo real.",
      "Também atuo com Docker, Cloudflare (DNS, Tunnel, acesso às APIs e segurança), CI/CD e bancos PostgreSQL, MongoDB e Elasticsearch. Inglês avançado, metodologias ágeis (Scrum e Kanban) e uma base sólida em suporte técnico, que fortaleceu meu diagnóstico e resolução de problemas.",
    ],
    cards: [
      {
        title: "Desenvolvimento Full Stack",
        description:
          "Desenvolvo aplicações web e APIs com Python, FastAPI, TypeScript e React, incluindo integrações de pagamento e observabilidade. Na REVIO, criei uma API de métricas que registra o comportamento dos usuários e apoia melhorias de produto.",
      },
      {
        title: "Design & UX/UI",
        description:
          "Desenho interfaces e cuido da experiência do usuário, com layouts pensados para cada tela. Também produzo posts profissionais e apresentações animadas.",
      },
      {
        title: "Gestão & Metodologias Ágeis",
        description:
          "Gestão de pessoas e projetos com metodologias ágeis (Scrum e Kanban). Estou sempre aprendendo e trocando ideia com a equipe para melhorar o trabalho.",
      },
    ],
  },
  trajectory: {
    eyebrow: "Minha história",
    title: "Minha trajetória",
    subtitle:
      "Do suporte e da infraestrutura ao desenvolvimento full stack: os passos que construíram minha carreira.",
    current: "Atual",
    plan: "Plano",
    viewSlides: "Ver a versão em slides",
  },
  skills: {
    eyebrow: "Stack",
    title: "Skills & Tecnologias",
    subtitle: "Tecnologias e ferramentas que utilizo no desenvolvimento",
    levels: {
      basic: "Básico",
      intermediate: "Intermediário",
      advanced: "Avançado",
    },
  },
  certifications: {
    eyebrow: "Aprendizado contínuo",
    title: "Certificações",
    selection: "Estes são os principais destaques. Veja a lista completa:",
    countLabel: "certificações",
    on: "no",
    linkedin: "LinkedIn ↗",
    filters: {
      all: "Todas",
      cloud: "Cloud & Azure",
      security: "Segurança",
      development: "Desenvolvimento",
      ai: "IA",
      management: "Gestão & Soft Skills",
      language: "Idiomas",
      devAi: "Dev & IA",
      managementLanguage: "Gestão & Idiomas",
    },
    viewAllPrefix: "Ver todas as",
    viewAllSuffix: "no LinkedIn ↗",
    enlarge: "Ampliar certificado:",
    institution: "Instituição",
    empty: "Nenhum certificado encontrado para esse filtro.",
    allInstitutions: "Todas as instituições",
    viewCertificate: "Ver certificado",
  },
  projects: {
    eyebrow: "Portfólio",
    title: "Projetos",
    subtitle: "Alguns dos projetos que desenvolvi ao longo da minha jornada",
    searchPlaceholder: "Buscar por título...",
    searchAria: "Buscar projetos por título",
    filters: {
      all: "Todos",
      frontend: "Front-end",
      backend: "Back-end",
      "machine-learning": "Machine Learning",
      tools: "Ferramentas",
    },
    empty: "Nenhum projeto encontrado para essa busca.",
    sourceCode: "Código Fonte",
    demo: "Demo",
    openDemo: "Abrir demo de",
    preview: "Preview",
    previewAria: "Reproduzir preview de",
    closePreview: "Fechar preview de",
    closePreviewShort: "Fechar",
  },
  talks: {
    eyebrow: "Comunidade",
    title: "Palestras & Eventos",
    subtitle: "Participação em palestras, oficinas e eventos de tecnologia e inovação",
    highlight: "Destaque",
    more: "E mais de 20 palestras, oficinas e eventos de tecnologia e inovação.",
    enlarge: "Ampliar:",
  },
  presentation: {
    eyebrow: "Em slides",
    title: "Minha trajetória em slides",
    subtitle:
      "Uma visão rápida da minha jornada, competências e plano de carreira. Arraste, use as setas ou ative o carrossel.",
    carouselAria: "Apresentação profissional em slides",
    openFullscreen: "Abrir apresentação em tela cheia",
    goToSlide: "Ir para o slide",
    previous: "Slide anterior",
    next: "Próximo slide",
    of: "de",
    play: "Ativar carrossel",
    pause: "Pausar carrossel",
    downloadTitle: "Baixar apresentação em PowerPoint",
    downloadShort: "PPTX",
    downloadFull: "Baixar apresentação (.pptx)",
    close: "Fechar apresentação",
    section: "Apresentação",
    downloadName: "Rhyan-Lemos-Apresentacao.pptx",
  },
  contact: {
    eyebrow: "Contato",
    title: "Vamos Trabalhar Juntos?",
    subtitle:
      "Aberto a novas oportunidades. Se tem um projeto ou quer conversar sobre colaboração, entre em contato.",
    resume: "Currículo",
    location: "Guarulhos · SP · Brasil",
  },
  footer: {
    rights: "Todos os direitos reservados.",
    backToTop: "Voltar ao topo",
  },
  common: {
    showMore: "Ver mais",
    showLess: "Ver menos",
    close: "Fechar",
    backToTop: "Voltar ao topo",
  },
};

export type Ui = typeof pt;

const en: Ui = {
  meta: {
    title: "Rhyan Lemos - Full Stack Developer",
    description:
      "Portfolio of Rhyan Lemos, Full Stack Developer: projects, skills, certifications, talks and professional presentation.",
  },
  nav: {
    about: "About",
    trajectory: "Career",
    skills: "Skills",
    certifications: "Certifications",
    projects: "Projects",
    talks: "Talks",
    presentation: "Presentation",
    contact: "Contact",
    menu: "Open menu",
    closeMenu: "Close menu",
    mainAria: "Main navigation",
  },
  language: {
    label: "Language",
    pt: "PT",
    en: "EN",
  },
  motion: {
    enable: "Enable animations",
    disable: "Disable animations",
  },
  hero: {
    available: "Available for new challenges",
    greeting: "Hi, I'm",
    role: "Full Stack Developer focused on back-end. I build web applications, APIs and payment integrations.",
    description:
      "I work with Python, FastAPI, React and TypeScript, Docker, CI/CD and PostgreSQL, MongoDB and Elasticsearch databases. I also have experience with project management and agile methodologies (Scrum and Kanban).",
    viewResume: "View Resume",
    linkedin: "LinkedIn",
    viewPresentation: "View presentation",
    stats: {
      certifications: "Certifications",
      talks: "Talks & events",
      stack: "Web & Cloud",
    },
    badge: "Full Stack Developer",
    explore: "Explore",
    goToAbout: "Go to About section",
  },
  about: {
    eyebrow: "About me",
    title: "How I work",
    subtitle: "Learn a little more about my journey and expertise",
    lead: [
      "I'm a Full Stack Developer focused on back-end. I build web applications, REST APIs and payment integrations with Python, FastAPI, React and TypeScript. At REVIO, I created a metrics and telemetry API from scratch that tracks user behavior and handles 15k+ requests per day, with peaks of 45 concurrent users: data that guides product improvements and real-time error capture.",
      "I also work with Docker, Cloudflare (DNS, Tunnel, API access and security), CI/CD and PostgreSQL, MongoDB and Elasticsearch databases. Advanced English, agile methodologies (Scrum and Kanban) and a solid technical support background that strengthened my diagnosis and problem-solving skills.",
    ],
    cards: [
      {
        title: "Full Stack Development",
        description:
          "I build web applications and APIs with Python, FastAPI, TypeScript and React, including payment integrations and observability. At REVIO, I created a metrics API that tracks user behavior and supports product improvements.",
      },
      {
        title: "Design & UX/UI",
        description:
          "I design interfaces and take care of the user experience, with layouts built for each screen. I also produce professional posts and animated presentations.",
      },
      {
        title: "Management & Agile Methodologies",
        description:
          "People and project management with agile methodologies (Scrum and Kanban). I'm always learning and swapping ideas with the team to improve the work.",
      },
    ],
  },
  trajectory: {
    eyebrow: "My story",
    title: "My career",
    subtitle:
      "From support and infrastructure to full stack development: the steps that built my career.",
    current: "Current",
    plan: "Plan",
    viewSlides: "View the slide version",
  },
  skills: {
    eyebrow: "Stack",
    title: "Skills & Technologies",
    subtitle: "Technologies and tools I use in development",
    levels: {
      basic: "Basic",
      intermediate: "Intermediate",
      advanced: "Advanced",
    },
  },
  certifications: {
    eyebrow: "Continuous learning",
    title: "Certifications",
    selection: "These are the main highlights. See the full list:",
    countLabel: "certifications",
    on: "on",
    linkedin: "LinkedIn ↗",
    filters: {
      all: "All",
      cloud: "Cloud & Azure",
      security: "Security",
      development: "Development",
      ai: "AI",
      management: "Management & Soft Skills",
      language: "Languages",
      devAi: "Dev & AI",
      managementLanguage: "Management & Languages",
    },
    viewAllPrefix: "See all",
    viewAllSuffix: "on LinkedIn ↗",
    enlarge: "Enlarge certificate:",
    institution: "Institution",
    empty: "No certificates found for this filter.",
    allInstitutions: "All institutions",
    viewCertificate: "View certificate",
  },
  projects: {
    eyebrow: "Portfolio",
    title: "Projects",
    subtitle: "Some of the projects I developed along my journey",
    searchPlaceholder: "Search by title...",
    searchAria: "Search projects by title",
    filters: {
      all: "All",
      frontend: "Front-end",
      backend: "Back-end",
      "machine-learning": "Machine Learning",
      tools: "Tools",
    },
    empty: "No projects found for this search.",
    sourceCode: "Source Code",
    demo: "Demo",
    openDemo: "Open demo of",
    preview: "Preview",
    previewAria: "Play preview of",
    closePreview: "Close preview of",
    closePreviewShort: "Close",
  },
  talks: {
    eyebrow: "Community",
    title: "Talks & Events",
    subtitle: "Participation in talks, workshops and technology and innovation events",
    highlight: "Featured",
    more: "And more than 20 talks, workshops and technology and innovation events.",
    enlarge: "Enlarge:",
  },
  presentation: {
    eyebrow: "In slides",
    title: "My career in slides",
    subtitle:
      "A quick overview of my journey, skills and career plan. Drag, use the arrows or start the carousel.",
    carouselAria: "Professional slide presentation",
    openFullscreen: "Open presentation in fullscreen",
    goToSlide: "Go to slide",
    previous: "Previous slide",
    next: "Next slide",
    of: "of",
    play: "Start carousel",
    pause: "Pause carousel",
    downloadTitle: "Download PowerPoint presentation",
    downloadShort: "PPTX",
    downloadFull: "Download presentation (.pptx)",
    close: "Close presentation",
    section: "Presentation",
    downloadName: "Rhyan-Lemos-Presentation-EN.pptx",
  },
  contact: {
    eyebrow: "Contact",
    title: "Let's Work Together?",
    subtitle:
      "Open to new opportunities. If you have a project or want to talk about collaborating, get in touch.",
    resume: "Resume",
    location: "Guarulhos · SP · Brazil",
  },
  footer: {
    rights: "All rights reserved.",
    backToTop: "Back to top",
  },
  common: {
    showMore: "Show more",
    showLess: "Show less",
    close: "Close",
    backToTop: "Back to top",
  },
};

export const ui: Record<Lang, Ui> = { pt, en };
