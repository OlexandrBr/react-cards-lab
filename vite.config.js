import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  // Відносний base — сайт на GitHub Pages лежить у підпапці /<repo>/
  base: "./",
  plugins: [react()],
});
