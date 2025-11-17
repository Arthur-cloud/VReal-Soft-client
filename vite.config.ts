import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { resolve } from "node:path";

// https://vite.dev/config/
export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        "@": resolve(__dirname, "src"),
      },
    },
    server: {
      host: true, // Listen on all addresses (needed for Docker)
      port: 5173,
      strictPort: true,
      watch: {
        usePolling: true, // Needed for Docker on Windows/Mac
      },
    },
    preview: {
      host: true,
      port: 5173,
      strictPort: true,
    },
  };
});
