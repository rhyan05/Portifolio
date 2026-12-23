import type { ProjectCategory } from "../types";

export type TerminalCommand =
  | "help"
  | "projects"
  | "stack"
  | "cv"
  | "contact"
  | "ai"
  | "clear"
  | "exit";

export type ProjectFilter = "all" | ProjectCategory;

const PROJECT_FILTER_ALIASES: Record<string, ProjectFilter> = {
  all: "all",
  todos: "all",
  todas: "all",
  frontend: "frontend",
  front: "frontend",
  backend: "backend",
  back: "backend",
  machinelearning: "machine-learning",
  machine: "machine-learning",
  ml: "machine-learning",
  ia: "machine-learning",
  ai: "machine-learning",
  tools: "tools",
  tool: "tools",
  ferramentas: "tools",
  ferramenta: "tools",
};

const normalize = (value: string) =>
  value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

export function resolveProjectFilter(input: string): ProjectFilter | null {
  const [, ...args] = input.trim().split(/\s+/);
  const key = normalize(args.join("")).replace(/[^a-z]/g, "");
  if (!key) return "all";
  return PROJECT_FILTER_ALIASES[key] ?? null;
}

const ALIASES: Partial<Record<string, TerminalCommand>> = {
  help: "help",
  ajuda: "help",
  "?": "help",
  projects: "projects",
  projetos: "projects",
  stack: "stack",
  skills: "stack",
  tecnologias: "stack",
  cv: "cv",
  curriculo: "cv",
  resume: "cv",
  contact: "contact",
  contato: "contact",
  ai: "ai",
  ia: "ai",
  ask: "ai",
  perguntar: "ai",
  clear: "clear",
  limpar: "clear",
  cls: "clear",
  exit: "exit",
  sair: "exit",
  quit: "exit",
};

export function resolveTerminalCommand(input: string): TerminalCommand | null {
  const [first = ""] = normalize(input.trim()).split(/\s+/);
  return ALIASES[first] ?? null;
}
