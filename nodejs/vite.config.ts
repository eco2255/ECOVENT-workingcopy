// @ts-nocheck
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default defineConfig({
  plugins: [react(), tailwindcss()],
  root: path.resolve(__dirname, "client"),
  build: {
    // تعطيل المينيفاي تماماً لتجنب استدعاء esbuild المحظور في هوستنجر
    minify: false, 
    outDir: path.resolve(__dirname, "dist/public"),
    emptyOutDir: true,
  },
  optimizeDeps: {
    // Allow Vite to discover and prebundle dependencies automatically.
    include: [
      'react',
      'react-dom',
    ],
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "client", "src"),
      "@shared": path.resolve(__dirname, "shared"),
    },
  },
  server: {
    // Ensure Vite dev server proxies API requests to the backend server
    // so the client can call `/api/...` without changing origin in development.
    proxy: {
      '/api': {
        target: 'http://localhost:3008',
        changeOrigin: true,
        secure: false,
      },
      '/api/trpc': {
        target: 'http://localhost:3008',
        changeOrigin: true,
        secure: false,
      },
    },
  },
});