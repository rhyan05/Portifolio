import { defineConfig, loadEnv, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import type { IncomingMessage, ServerResponse } from "node:http";
import chatHandler from "./api/chat";

function localChatApi(mode: string): Plugin {
  const attach = (
    middlewares: { use: (path: string, handler: (req: IncomingMessage, res: ServerResponse) => void) => void },
  ) => {
    middlewares.use("/api/chat", (req, res) => {
      const env = loadEnv(mode, process.cwd(), "");
      for (const key of ["GEMINI_API_KEY", "GEMINI_MODEL"]) {
        if (env[key]) process.env[key] = env[key];
      }

      const chunks: Buffer[] = [];
      req.on("data", (chunk: Buffer) => chunks.push(chunk));
      req.on("end", async () => {
        let body: unknown;
        try {
          const raw = Buffer.concat(chunks).toString("utf8");
          body = raw ? JSON.parse(raw) : undefined;
        } catch {
          res.statusCode = 400;
          res.setHeader("Content-Type", "application/json");
          res.end(JSON.stringify({ error: "Invalid JSON" }));
          return;
        }

        const adapter = {
          status(code: number) {
            res.statusCode = code;
            return adapter;
          },
          json(payload: unknown) {
            res.setHeader("Content-Type", "application/json");
            res.end(JSON.stringify(payload));
          },
        };

        try {
          await chatHandler({ method: req.method, body, headers: req.headers }, adapter);
        } catch {
          res.statusCode = 500;
          res.setHeader("Content-Type", "application/json");
          res.end(JSON.stringify({ error: "Internal error" }));
        }
      });
    });
  };

  return {
    name: "local-chat-api",
    configureServer(server) {
      attach(server.middlewares);
    },
    configurePreviewServer(server) {
      attach(server.middlewares);
    },
  };
}

export default defineConfig(({ mode }) => ({
  plugins: [react(), tailwindcss(), localChatApi(mode)],
}));
