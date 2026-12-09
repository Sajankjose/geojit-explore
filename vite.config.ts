import { defineConfig } from "vite";
import { fileURLToPath } from "node:url";

const project = fileURLToPath(new URL(".", import.meta.url));
export default defineConfig({
  root: "app",
  base: "./",
  publicDir: "../public",
  server: { fs: { allow: [project] } },
  build: { outDir: "../dist", emptyOutDir: true },
});
