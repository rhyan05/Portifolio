import type { Lang } from "../i18n/types";
import type { Project } from "../types";

const pt: Project[] = [
  {
    title: "Organizador de Tarefas (TCC)",
    category: "backend",
    image: "/img-home/project/back-end/organizador-tarefas.png",
    description:
      "Plataforma de acompanhamento e registro de serviços empresariais: Kanban por equipe, histórico imutável de alterações, métricas de SLA e tempo de ciclo, dashboard gerencial e perfis de acesso. Monorepo com API Express + Prisma + SQLite, SPA em React e deploy via Docker.",
    tech: ["React", "TypeScript", "Node.js", "Prisma", "SQLite", "Docker", "OpenTelemetry"],
    github: "https://github.com/rhyan05/Acompanhamento-e-Registro-de-Servicos-Empresariais",
  },
  {
    title: "GitControl: Gerenciador Git",
    category: "tools",
    image: "/img-home/project/tools/gitcontrol.png",
    description:
      "Gerenciador Git com três interfaces sobre o mesmo core: TUI em Go, CLI JSON para automação e app desktop em Tauri + React. Publicado no PyPI, com builds para Windows, Linux e macOS.",
    tech: ["Go", "Tauri", "React", "TypeScript", "Bubble Tea"],
    demo: "https://youtu.be/BicotUEnj6E",
    github: "https://github.com/rhyan05/gitcontrol",
  },
  {
    title: "RepoNexia: Onboarding de Repositórios",
    category: "tools",
    image: "/img-home/project/tools/reponexia.svg",
    description:
      "CLI que explica um repositório desconhecido: mapeia arquitetura, entry points e dependências críticas, e gera um onboarding doc com LLM. Motor em Rust com orquestrador em Python e redaction de segredos antes do LLM.",
    tech: ["Python", "Rust", "LLM", "CLI"],
    github: "https://github.com/rhyan05/reponexia",
  },
  {
    title: "Argus - Scanner de Malware",
    category: "tools",
    image: "/img-home/project/front-end/argus.jpg",
    description:
      "Scanner antivírus/malware local, CLI-first e multiplataforma. Usa ClamAV, YARA, heurísticas de PE/macros/arquivos compactados e VirusTotal (por SHA-256), com quarentena, relatórios JSON/CSV/HTML e UI web local.",
    tech: ["Python", "ClamAV", "YARA", "VirusTotal"],
    demo: "https://www.youtube.com/watch?v=KzQmiNRJf60",
    github: "https://github.com/rhyan05/Argus",
  },
  {
    title: "Toni - Assistente Financeiro",
    category: "machine-learning",
    image: "/img-home/project/machine/stone.png",
    description:
      "Assistente financeiro com IA feito em parceria com a Stone, para ajudar microempreendedores na gestão financeira do dia a dia.",
    tech: ["Python", "Machine Learning", "IA"],
    demo: "https://stone-challenge-eight.vercel.app/",
    github: "https://github.com/pedrocruz3/stone-challenge",
  },
  {
    title: "Projeto Alluh",
    category: "backend",
    image: "/img-home/project/back-end/Alluh.png",
    description:
      "Plataforma de gerenciamento de usuários em PHP, com autenticação, upload de imagens, publicação de conteúdo e controle de privilégios administrativos.",
    tech: ["PHP", "HTML", "CSS", "JavaScript"],
    github: "https://github.com/rhyan05/Projeto_Alluh",
  },
  {
    title: "API Livraria",
    category: "backend",
    image: "/img-home/project/back-end/aspas API.png",
    description:
      "API RESTful em PHP e MySQL, com CRUD em 5 tabelas relacionadas.",
    tech: ["PHP", "MySQL", "REST API"],
    github: "https://github.com/rhyan05/livraria-API",
  },
  {
    title: "Apple Shop Clone",
    category: "frontend",
    image: "/img-home/project/front-end/apple-shop.png",
    description:
      "Clone do site da Apple Shop no período natalino, com foco em responsividade.",
    tech: ["HTML", "CSS", "Bootstrap"],
    demo: "https://clone-apple-shop.vercel.app/",
    github: "https://github.com/rhyan05/Clone-Apple-Shop",
  },
  {
    title: "Meteora E-commerce",
    category: "frontend",
    image: "/img-home/project/front-end/meteora1.png",
    description:
      "E-commerce com seções de produtos, promoções, busca e catálogo, feito com Bootstrap.",
    tech: ["HTML", "CSS", "Bootstrap"],
    demo: "https://meteora-layout.vercel.app/",
    github: "https://github.com/rhyan05/Site-Meteora-layout",
  },
  {
    title: "Machine Learning Models",
    category: "machine-learning",
    image: "/img-home/project/machine/machine-learning.png",
    description:
      "Repositório com implementações de algoritmos de aprendizado de máquina e exemplos práticos. Destaque para o modelo Heart na seção de tratamento e classificação de dados médicos.",
    tech: ["Python", "Scikit-learn", "Pandas"],
    github: "https://github.com/rhyan05/Machine-Learning",
  },
  {
    title: "Gerador de QR Code",
    category: "frontend",
    image: "/img-home/project/back-end/QRCode.png",
    description:
      "Gera QR Codes a partir de URLs, com tamanho ajustável e sem instalação.",
    tech: ["HTML", "CSS", "Tailwind", "JavaScript"],
    demo: "https://gerador-de-qr-code-self.vercel.app/",
    github: "https://github.com/rhyan05/Gerador_de_QRCode",
  },
  {
    title: "Lista de Tarefas",
    category: "frontend",
    image: "/img-home/project/back-end/to-do-list.png",
    description:
      "Aplicação para gerenciar tarefas pessoais: adicionar, editar, excluir e marcar como concluídas, com dados salvos no navegador.",
    tech: ["HTML", "CSS", "JavaScript"],
    demo: "https://lista-de-tarefa-iota.vercel.app/",
    github: "https://github.com/rhyan05/Lista-de-Tarefa",
  },
];

const en: Project[] = [
  {
    title: "Task Organizer (Capstone Project)",
    category: "backend",
    image: "/img-home/project/back-end/organizador-tarefas.png",
    description:
      "Business service tracking and record platform: team Kanban, immutable change history, SLA and cycle time metrics, management dashboard and role-based access. Monorepo with an Express + Prisma + SQLite API, a React SPA and Docker deployment.",
    tech: ["React", "TypeScript", "Node.js", "Prisma", "SQLite", "Docker", "OpenTelemetry"],
    github: "https://github.com/rhyan05/Acompanhamento-e-Registro-de-Servicos-Empresariais",
  },
  {
    title: "GitControl: Git Manager",
    category: "tools",
    image: "/img-home/project/tools/gitcontrol.png",
    description:
      "Git manager with three interfaces over the same core: a Go TUI, a JSON CLI for automation and a Tauri + React desktop app. Published on PyPI, with builds for Windows, Linux and macOS.",
    tech: ["Go", "Tauri", "React", "TypeScript", "Bubble Tea"],
    demo: "https://youtu.be/BicotUEnj6E",
    github: "https://github.com/rhyan05/gitcontrol",
  },
  {
    title: "RepoNexia: Repository Onboarding",
    category: "tools",
    image: "/img-home/project/tools/reponexia.svg",
    description:
      "CLI that explains an unfamiliar repository: maps architecture, entry points and critical dependencies, and generates an onboarding doc with an LLM. Rust engine with a Python orchestrator and secret redaction before the LLM.",
    tech: ["Python", "Rust", "LLM", "CLI"],
    github: "https://github.com/rhyan05/reponexia",
  },
  {
    title: "Argus - Malware Scanner",
    category: "tools",
    image: "/img-home/project/front-end/argus.jpg",
    description:
      "Local antivirus/malware scanner, CLI-first and cross-platform. Uses ClamAV, YARA, PE/macro/archive heuristics and VirusTotal (by SHA-256), with quarantine, JSON/CSV/HTML reports and a local web UI.",
    tech: ["Python", "ClamAV", "YARA", "VirusTotal"],
    demo: "https://www.youtube.com/watch?v=KzQmiNRJf60",
    github: "https://github.com/rhyan05/Argus",
  },
  {
    title: "Toni - Financial Assistant",
    category: "machine-learning",
    image: "/img-home/project/machine/stone.png",
    description:
      "AI financial assistant built in partnership with Stone, to help micro-entrepreneurs with day-to-day financial management.",
    tech: ["Python", "Machine Learning", "AI"],
    demo: "https://stone-challenge-eight.vercel.app/",
    github: "https://github.com/pedrocruz3/stone-challenge",
  },
  {
    title: "Alluh Project",
    category: "backend",
    image: "/img-home/project/back-end/Alluh.png",
    description:
      "User management platform in PHP, with authentication, image uploads, content publishing and administrative privilege control.",
    tech: ["PHP", "HTML", "CSS", "JavaScript"],
    github: "https://github.com/rhyan05/Projeto_Alluh",
  },
  {
    title: "Bookstore API",
    category: "backend",
    image: "/img-home/project/back-end/aspas API.png",
    description:
      "RESTful API in PHP and MySQL, with CRUD across 5 related tables.",
    tech: ["PHP", "MySQL", "REST API"],
    github: "https://github.com/rhyan05/livraria-API",
  },
  {
    title: "Apple Shop Clone",
    category: "frontend",
    image: "/img-home/project/front-end/apple-shop.png",
    description:
      "Clone of the Apple Shop website during the holiday season, focused on responsiveness.",
    tech: ["HTML", "CSS", "Bootstrap"],
    demo: "https://clone-apple-shop.vercel.app/",
    github: "https://github.com/rhyan05/Clone-Apple-Shop",
  },
  {
    title: "Meteora E-commerce",
    category: "frontend",
    image: "/img-home/project/front-end/meteora1.png",
    description:
      "E-commerce with product sections, promotions, search and a catalog, built with Bootstrap.",
    tech: ["HTML", "CSS", "Bootstrap"],
    demo: "https://meteora-layout.vercel.app/",
    github: "https://github.com/rhyan05/Site-Meteora-layout",
  },
  {
    title: "Machine Learning Models",
    category: "machine-learning",
    image: "/img-home/project/machine/machine-learning.png",
    description:
      "Repository with machine learning algorithm implementations and practical examples. Highlights the Heart model in the medical data processing and classification section.",
    tech: ["Python", "Scikit-learn", "Pandas"],
    github: "https://github.com/rhyan05/Machine-Learning",
  },
  {
    title: "QR Code Generator",
    category: "frontend",
    image: "/img-home/project/back-end/QRCode.png",
    description:
      "Generates QR Codes from URLs, with adjustable size and no installation required.",
    tech: ["HTML", "CSS", "Tailwind", "JavaScript"],
    demo: "https://gerador-de-qr-code-self.vercel.app/",
    github: "https://github.com/rhyan05/Gerador_de_QRCode",
  },
  {
    title: "To-Do List",
    category: "frontend",
    image: "/img-home/project/back-end/to-do-list.png",
    description:
      "App for managing personal tasks: add, edit, delete and complete them, with data saved in the browser.",
    tech: ["HTML", "CSS", "JavaScript"],
    demo: "https://lista-de-tarefa-iota.vercel.app/",
    github: "https://github.com/rhyan05/Lista-de-Tarefa",
  },
];

export const projects: Record<Lang, Project[]> = { pt, en };
