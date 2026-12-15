import type { Lang } from "../i18n/types";

export interface TimelineEntry {
  period: string;
  title: string;
  company?: string;
  description: string;
  highlights: string[];
  tags?: string[];
  current?: boolean;
  future?: boolean;
}

const pt: TimelineEntry[] = [
  {
    period: "2022",
    title: "Primeiros passos na tecnologia",
    company: "Somar · ENIAC",
    description:
      "Comecei pela base: suporte, redes e infraestrutura, enquanto estudava informática e desenvolvia meus primeiros projetos web.",
    highlights: [
      "Suporte técnico e atendimento na Somar",
      "Desenvolvimento web no ENIAC",
      "Técnico em Informática e lógica de programação",
      "Primeiros algoritmos, landing pages e Git/GitHub",
    ],
    tags: ["Redes", "Suporte", "HTML", "CSS", "Git"],
  },
  {
    period: "2023",
    title: "Freelance e graduação",
    company: "Projetos sob demanda · ENIAC",
    description:
      "Passei a entregar soluções reais para clientes e iniciei Sistemas de Informação, aprofundando APIs, banco de dados e arquitetura.",
    highlights: [
      "Freelances e soluções sob demanda",
      "Graduação em Sistemas de Informação",
      "APIs RESTful com PHP e Node.js",
      "Banco de dados, MVC e arquitetura",
    ],
    tags: ["PHP", "Node.js", "MySQL", "MVC"],
  },
  {
    period: "2024",
    title: "Projetos reais e IA",
    company: "Strong-Tech · Hackathons",
    description:
      "Atuei com manutenção e infraestrutura, participei de hackathons e coloquei inteligência artificial em soluções reais.",
    highlights: [
      "Manutenção de hardware e diagnóstico na Strong-Tech",
      "Projeto TONI: chatbot com IA integrado ao WhatsApp",
      "Kafnet: prototipação e entrega ágil",
      "Portfólio web conectado ao GitHub",
    ],
    tags: ["IA", "WhatsApp", "Prototipação", "GitHub"],
  },
  {
    period: "2025",
    title: "Desenvolvedor Full Stack",
    company: "REVIO Tecnologia · 2025",
    description:
      "Entrei na REVIO como desenvolvedor Full Stack CLT, atuando no desenvolvimento, na sustentação e na evolução de aplicações e APIs.",
    highlights: [
      "Desenvolvimento Full Stack de aplicações web e APIs REST com Python, FastAPI, React e TypeScript",
      "Criação de uma API de métricas e telemetria para o front-end: +15 mil requisições/dia e picos de 45 usuários simultâneos",
      "Sistema de captura temporária de erros para acelerar correções e melhorar o feedback de produto",
      "Integrações de pagamento via Web Checkout e Webhooks, com PostgreSQL, MongoDB e Elasticsearch",
    ],
    tags: [
      "Python",
      "FastAPI",
      "TypeScript",
      "React",
      "Docker",
      "PostgreSQL",
      "MongoDB",
      "Elasticsearch",
      "Cloudflare",
      "DBeaver",
      "QA",
    ],
  },
  {
    period: "2026",
    title: "Consolidação técnica",
    company: "REVIO Tecnologia · 2026",
    description:
      "Atuação full stack com foco em cloud, CI/CD e observabilidade, com liderança técnica, estudos de IA e mentoria.",
    highlights: [
      "Configuração de Cloudflare: DNS, Tunnel, liberação de acesso às APIs na rede e camadas de segurança",
      "Análise de métricas de uso para orientar melhorias de produto e performance",
      "Certificação Azure Pipelines (10/2026)",
      "Formação para a Primeira Liderança (FM2S)",
    ],
    tags: [
      "Azure",
      "CI/CD",
      "Cloudflare",
      "Docker",
      "Kubernetes",
      "Observabilidade",
      "Arquitetura",
      "Liderança",
      "Mentoria",
      "QA",
    ],
    current: true,
  },
];

const en: TimelineEntry[] = [
  {
    period: "2022",
    title: "First steps in technology",
    company: "Somar · ENIAC",
    description:
      "I started from the foundation: support, networking and infrastructure, while studying IT and building my first web projects.",
    highlights: [
      "Technical support and customer service at Somar",
      "Web development at ENIAC",
      "IT Technician and programming logic",
      "First algorithms, landing pages and Git/GitHub",
    ],
    tags: ["Networks", "Support", "HTML", "CSS", "Git"],
  },
  {
    period: "2023",
    title: "Freelance and degree",
    company: "On-demand projects · ENIAC",
    description:
      "I began delivering real solutions for clients and started my Information Systems degree, deepening my knowledge of APIs, databases and architecture.",
    highlights: [
      "Freelance and on-demand solutions",
      "Information Systems degree",
      "RESTful APIs with PHP and Node.js",
      "Databases, MVC and architecture",
    ],
    tags: ["PHP", "Node.js", "MySQL", "MVC"],
  },
  {
    period: "2024",
    title: "Real projects and AI",
    company: "Strong-Tech · Hackathons",
    description:
      "I worked with maintenance and infrastructure, joined hackathons and applied artificial intelligence to real solutions.",
    highlights: [
      "Hardware maintenance and diagnostics at Strong-Tech",
      "TONI project: AI chatbot integrated with WhatsApp",
      "Kafnet: prototyping and agile delivery",
      "Web portfolio connected to GitHub",
    ],
    tags: ["AI", "WhatsApp", "Prototyping", "GitHub"],
  },
  {
    period: "2025",
    title: "Full Stack Developer",
    company: "REVIO Tecnologia · 2025",
    description:
      "I joined REVIO as a full-time Full Stack Developer, working on development, support and evolution of applications and APIs.",
    highlights: [
      "Full Stack development of web applications and REST APIs with Python, FastAPI, React and TypeScript",
      "Built a metrics and telemetry API for the front end: 15k+ requests/day and peaks of 45 concurrent users",
      "Temporary error-capture system to speed up fixes and improve product feedback",
      "Payment integrations via Web Checkout and Webhooks, using PostgreSQL, MongoDB and Elasticsearch",
    ],
    tags: [
      "Python",
      "FastAPI",
      "TypeScript",
      "React",
      "Docker",
      "PostgreSQL",
      "MongoDB",
      "Elasticsearch",
      "Cloudflare",
      "DBeaver",
      "QA",
    ],
  },
  {
    period: "2026",
    title: "Technical consolidation",
    company: "REVIO Tecnologia · 2026",
    description:
      "Full stack work focused on cloud, CI/CD and observability, with technical leadership, AI studies and mentoring.",
    highlights: [
      "Cloudflare setup: DNS, Tunnel, network access to APIs and security layers",
      "Analysis of usage metrics to guide product and performance improvements",
      "Azure Pipelines certification (10/2026)",
      "First Leadership Training (FM2S)",
    ],
    tags: [
      "Azure",
      "CI/CD",
      "Cloudflare",
      "Docker",
      "Kubernetes",
      "Observability",
      "Architecture",
      "Leadership",
      "Mentoring",
      "QA",
    ],
    current: true,
  },
];

export const timeline: Record<Lang, TimelineEntry[]> = { pt, en };
