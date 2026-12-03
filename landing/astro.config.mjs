import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://www.pocketdesk.fyi",
  devToolbar: { enabled: false },
  build: { inlineStylesheets: "auto" },
  vite: {
    server: { proxy: { "^/download/(win|mac|linux|linux-arm64)(?:\\?|$)": "http://127.0.0.1:4324" } },
  },
});
