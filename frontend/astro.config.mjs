import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://new-portfolio-mocha-alpha.vercel.app",
  outDir: "./build",
  devToolbar: { enabled: false },
  // One small stylesheet, so it travels inside the HTML instead of costing a request.
  build: { inlineStylesheets: "always" },
});
