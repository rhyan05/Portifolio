export type TerminalCommand =
  | "help"
  | "projects"
  | "stack"
  | "cv"
  | "contact"
  | "clear"
  | "exit";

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
  clear: "clear",
  limpar: "clear",
  cls: "clear",
  exit: "exit",
  sair: "exit",
  quit: "exit",
};

export function resolveTerminalCommand(input: string): TerminalCommand | null {
  const [first = ""] = input.trim().toLowerCase().split(/\s+/);
  const key = first.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  return ALIASES[key] ?? null;
}
