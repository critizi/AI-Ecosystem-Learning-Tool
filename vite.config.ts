import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// GitHub Pages serves this project at /AI-Ecosystem-Learning-Tool/, so the
// production build needs that base. Dev stays at / for a clean localhost URL.
const REPO_BASE = "/AI-Ecosystem-Learning-Tool/";

export default defineConfig(({ mode, command }) => {
  const env = loadEnv(mode, process.cwd(), "");
  return {
    base: command === "build" ? REPO_BASE : "/",
    plugins: [react(), tailwindcss()],
    server: {
      proxy: {
        "/anthropic": {
          target: "https://api.anthropic.com",
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/anthropic/, ""),
          headers: {
            "x-api-key": env.ANTHROPIC_API_KEY ?? "",
            "anthropic-version": "2023-06-01",
            "anthropic-dangerous-direct-browser-access": "true",
          },
        },
      },
    },
  };
});
