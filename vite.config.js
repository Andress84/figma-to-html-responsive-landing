import { defineConfig } from "vite";

export default defineConfig(({ mode }) => ({
  base:
    mode === "github-pages"
      ? "/figma-to-html-responsive-landing/"
      : "/",
}));
