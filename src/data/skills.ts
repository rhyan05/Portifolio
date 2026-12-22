import type { Lang } from "../i18n/types";
import type { SkillCategory } from "../types";

const pt: SkillCategory[] = [
  {
    title: "Linguagens de Programação",
    skills: [
      { name: "TypeScript", icon: "/img-home/icon-skills/hard-skills/typescript.svg", level: "advanced" },
      { name: "JavaScript", icon: "/img-home/icon-skills/hard-skills/javascript.png", level: "advanced" },
      { name: "PHP", icon: "/img-home/icon-skills/hard-skills/php.png", level: "advanced" },
      { name: "HTML", icon: "/img-home/icon-skills/hard-skills/html.png", level: "advanced" },
      { name: "CSS", icon: "/img-home/icon-skills/hard-skills/css.png", level: "advanced" },
      { name: "Python", icon: "/img-home/icon-skills/hard-skills/python.svg", level: "advanced" },
      { name: "Go", icon: "/img-home/icon-skills/hard-skills/go.svg", level: "intermediate" },
      { name: "Rust", icon: "/img-home/icon-skills/hard-skills/rust.svg", level: "intermediate" },
    ],
  },
  {
    title: "Frameworks & Bibliotecas",
    skills: [
      { name: "Node.js", icon: "/img-home/icon-skills/framework/nodejs.svg", level: "advanced" },
      { name: "React", icon: "/img-home/icon-skills/framework/React.png", level: "advanced" },
      { name: "Tailwind CSS", icon: "/img-home/icon-skills/framework/tailwind.png", level: "advanced" },
      { name: "Next.js", icon: "/img-home/icon-skills/framework/next_js.png", level: "advanced" },
      { name: "FastAPI", icon: "/img-home/icon-skills/framework/fastapi.svg", level: "advanced" },
      { name: "Vite", icon: "/img-home/icon-skills/framework/vite.svg", level: "advanced" },
      { name: "Bootstrap", icon: "/img-home/icon-skills/framework/bootstrap.png", level: "intermediate" },
      { name: "Django", icon: "/img-home/icon-skills/framework/django.svg", level: "intermediate" },
      { name: "Angular", icon: "/img-home/icon-skills/framework/angular.png", level: "intermediate" },
    ],
  },
  {
    title: "Cloud & DevOps",
    skills: [
      { name: "AWS", icon: "/img-home/icon-skills/database/aws.svg", level: "intermediate" },
      { name: "Cloud Run", icon: "/img-home/icon-skills/devops/cloud-run.svg", level: "intermediate" },
      { name: "Kubernetes", icon: "/img-home/icon-skills/devops/kubernetes.svg", level: "intermediate" },
      { name: "Linux", icon: "/img-home/icon-skills/devops/linux.svg", level: "intermediate" },
      {
        name: "GitHub Actions",
        icon: "/img-home/icon-skills/devops/github-actions.svg",
        level: "intermediate",
      },
      { name: "CI/CD", icon: "/img-home/icon-skills/devops/cicd.svg", level: "intermediate" },
      { name: "Azure", icon: "/img-home/icon-skills/database/azure.png", level: "basic" },
      { name: "Cloudflare", icon: "/img-home/icon-skills/devops/cloudflare.svg", level: "intermediate" },
      { name: "OpenTelemetry", icon: "/img-home/icon-skills/devops/opentelemetry.svg", level: "intermediate" },
      { name: "n8n", icon: "/img-home/icon-skills/devops/n8n.svg", level: "basic" },
    ],
  },
  {
    title: "Dados",
    skills: [
      { name: "SQL", icon: "/img-home/icon-skills/database/sql.svg", level: "advanced" },
      { name: "MySQL", icon: "/img-home/icon-skills/database/mysql.svg", level: "advanced" },
      { name: "PostgreSQL", icon: "/img-home/icon-skills/database/postgresql.svg", level: "intermediate" },
      { name: "SQLite", icon: "/img-home/icon-skills/database/sqlite.svg", level: "intermediate" },
      { name: "Elasticsearch", icon: "/img-home/icon-skills/database/elasticsearch.svg", level: "intermediate" },
      { name: "Power BI", icon: "/img-home/icon-skills/hard-skills/power_bi.png", level: "basic" },
    ],
  },
  {
    title: "Ferramentas & Design",
    skills: [
      { name: "Figma", icon: "/img-home/icon-skills/tools/figma.svg", level: "intermediate" },
      { name: "Canva", icon: "/img-home/icon-skills/tools/canva.svg", level: "intermediate" },
      { name: "Jira", icon: "/img-home/icon-skills/tools/jira.svg", level: "intermediate" },
      { name: "Microsoft Teams", icon: "/img-home/icon-skills/tools/teams.svg", level: "intermediate" },
      { name: "Insomnia", icon: "/img-home/icon-skills/tools/insomnia.svg", level: "intermediate" },
      { name: "DBeaver", icon: "/img-home/icon-skills/tools/dbeaver.svg", level: "intermediate" },
      { name: "Postman", icon: "/img-home/icon-skills/tools/postman.svg", level: "intermediate" },
      { name: "QA (Garantia da Qualidade)", icon: "/img-home/icon-skills/tools/qa.svg", level: "intermediate" },
    ],
  },
];

const en: SkillCategory[] = [
  {
    title: "Programming Languages",
    skills: [
      { name: "TypeScript", icon: "/img-home/icon-skills/hard-skills/typescript.svg", level: "advanced" },
      { name: "JavaScript", icon: "/img-home/icon-skills/hard-skills/javascript.png", level: "advanced" },
      { name: "PHP", icon: "/img-home/icon-skills/hard-skills/php.png", level: "advanced" },
      { name: "HTML", icon: "/img-home/icon-skills/hard-skills/html.png", level: "advanced" },
      { name: "CSS", icon: "/img-home/icon-skills/hard-skills/css.png", level: "advanced" },
      { name: "Python", icon: "/img-home/icon-skills/hard-skills/python.svg", level: "advanced" },
      { name: "Go", icon: "/img-home/icon-skills/hard-skills/go.svg", level: "intermediate" },
      { name: "Rust", icon: "/img-home/icon-skills/hard-skills/rust.svg", level: "intermediate" },
    ],
  },
  {
    title: "Frameworks & Libraries",
    skills: [
      { name: "Node.js", icon: "/img-home/icon-skills/framework/nodejs.svg", level: "advanced" },
      { name: "React", icon: "/img-home/icon-skills/framework/React.png", level: "advanced" },
      { name: "Tailwind CSS", icon: "/img-home/icon-skills/framework/tailwind.png", level: "advanced" },
      { name: "Next.js", icon: "/img-home/icon-skills/framework/next_js.png", level: "advanced" },
      { name: "FastAPI", icon: "/img-home/icon-skills/framework/fastapi.svg", level: "advanced" },
      { name: "Vite", icon: "/img-home/icon-skills/framework/vite.svg", level: "advanced" },
      { name: "Bootstrap", icon: "/img-home/icon-skills/framework/bootstrap.png", level: "intermediate" },
      { name: "Django", icon: "/img-home/icon-skills/framework/django.svg", level: "intermediate" },
      { name: "Angular", icon: "/img-home/icon-skills/framework/angular.png", level: "intermediate" },
    ],
  },
  {
    title: "Cloud & DevOps",
    skills: [
      { name: "AWS", icon: "/img-home/icon-skills/database/aws.svg", level: "intermediate" },
      { name: "Cloud Run", icon: "/img-home/icon-skills/devops/cloud-run.svg", level: "intermediate" },
      { name: "Kubernetes", icon: "/img-home/icon-skills/devops/kubernetes.svg", level: "intermediate" },
      { name: "Linux", icon: "/img-home/icon-skills/devops/linux.svg", level: "intermediate" },
      {
        name: "GitHub Actions",
        icon: "/img-home/icon-skills/devops/github-actions.svg",
        level: "intermediate",
      },
      { name: "CI/CD", icon: "/img-home/icon-skills/devops/cicd.svg", level: "intermediate" },
      { name: "Azure", icon: "/img-home/icon-skills/database/azure.png", level: "basic" },
      { name: "Cloudflare", icon: "/img-home/icon-skills/devops/cloudflare.svg", level: "intermediate" },
      { name: "OpenTelemetry", icon: "/img-home/icon-skills/devops/opentelemetry.svg", level: "intermediate" },
      { name: "n8n", icon: "/img-home/icon-skills/devops/n8n.svg", level: "basic" },
    ],
  },
  {
    title: "Data",
    skills: [
      { name: "SQL", icon: "/img-home/icon-skills/database/sql.svg", level: "advanced" },
      { name: "MySQL", icon: "/img-home/icon-skills/database/mysql.svg", level: "advanced" },
      { name: "PostgreSQL", icon: "/img-home/icon-skills/database/postgresql.svg", level: "intermediate" },
      { name: "SQLite", icon: "/img-home/icon-skills/database/sqlite.svg", level: "intermediate" },
      { name: "Elasticsearch", icon: "/img-home/icon-skills/database/elasticsearch.svg", level: "intermediate" },
      { name: "Power BI", icon: "/img-home/icon-skills/hard-skills/power_bi.png", level: "basic" },
    ],
  },
  {
    title: "Tools & Design",
    skills: [
      { name: "Figma", icon: "/img-home/icon-skills/tools/figma.svg", level: "intermediate" },
      { name: "Canva", icon: "/img-home/icon-skills/tools/canva.svg", level: "intermediate" },
      { name: "Jira", icon: "/img-home/icon-skills/tools/jira.svg", level: "intermediate" },
      { name: "Microsoft Teams", icon: "/img-home/icon-skills/tools/teams.svg", level: "intermediate" },
      { name: "Insomnia", icon: "/img-home/icon-skills/tools/insomnia.svg", level: "intermediate" },
      { name: "DBeaver", icon: "/img-home/icon-skills/tools/dbeaver.svg", level: "intermediate" },
      { name: "Postman", icon: "/img-home/icon-skills/tools/postman.svg", level: "intermediate" },
      { name: "QA (Quality Assurance)", icon: "/img-home/icon-skills/tools/qa.svg", level: "intermediate" },
    ],
  },
];

export const skillCategories: Record<Lang, SkillCategory[]> = { pt, en };
