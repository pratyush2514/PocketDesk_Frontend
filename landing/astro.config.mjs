import { defineConfig } from "astro/config";

export default defineConfig({
  devToolbar: { enabled: false },
  build: { inlineStylesheets: "auto" },
  vite: {
    server: { proxy: { "/download/": "http://127.0.0.1:4324" } },
  },
});
