import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv } from "vite";
import { publicPaths } from "./src/services/siteMap.js";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "VITE_");
  const origin = new URL(env.VITE_SITE_URL || "https://slateblue-walrus-186934.hostingersite.com").origin;
  return {
    plugins: [react(), {
      name: "wcc-sitemap",
      apply: "build",
      generateBundle() {
        const urls = publicPaths.map(path => `  <url><loc>${origin}${path}</loc></url>`).join("\n");
        this.emitFile({ type: "asset", fileName: "sitemap.xml", source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n` });
        this.emitFile({ type: "asset", fileName: "robots.txt", source: `User-agent: *\nSitemap: ${origin}/sitemap.xml\n` });
      },
    }],
    build: { outDir: "dist" },
  };
});
