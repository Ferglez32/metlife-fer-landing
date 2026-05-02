import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

const DEFAULT_AGENT_PHONE = "526644902990";

/** Vercel inyecta vars en `process.env`; `.env*` lo cubre `loadEnv` en local. */
function resolveAgentPhone(mode: string): string {
  const fromFile = loadEnv(mode, process.cwd(), "").VITE_WHATSAPP_PHONE;
  const fromProcess = process.env.VITE_WHATSAPP_PHONE;
  const raw = fromProcess || fromFile;
  const digits = (raw ?? "").replace(/\D/g, "");
  return digits.length >= 10 ? digits : DEFAULT_AGENT_PHONE;
}

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  define: {
    __WHATSAPP_AGENT_PHONE__: JSON.stringify(resolveAgentPhone(mode)),
  },
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  plugins: [react(), mode === "development" && componentTagger()].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
    dedupe: ["react", "react-dom", "react/jsx-runtime", "react/jsx-dev-runtime", "@tanstack/react-query", "@tanstack/query-core"],
  },
}));
