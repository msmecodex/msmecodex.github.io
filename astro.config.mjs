import { copyFileSync, existsSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

/** Preserves legacy `.html` legal URLs and redirects legacy `.html` pages to clean routes. */
function legalHtmlAliasIntegration() {
  return {
    name: "legal-html-alias",
    hooks: {
      "astro:build:done": ({ dir }) => {
        const outDir = fileURLToPath(dir);
        for (const slug of ["mobilev", "mobilev-tv", "tactpdf"]) {
          for (const doc of ["privacy-policy", "terms-and-conditions"]) {
            const src = join(outDir, "apps", slug, doc, "index.html");
            const dest = join(outDir, "apps", slug, `${doc}.html`);
            if (existsSync(src)) {
              copyFileSync(src, dest);
            }
          }
        }
        for (const page of ["about", "contact"]) {
          const target = `https://msmecodex.com/${page}/`;
          const redirectHtml = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Redirecting…</title><link rel="canonical" href="${target}"><meta http-equiv="refresh" content="0;url=/${page}/"></head><body><a href="/${page}/">Continue to ${target}</a></body></html>`;
          writeFileSync(join(outDir, `${page}.html`), redirectHtml);
        }
      },
    },
  };
}

export default defineConfig({
  site: "https://msmecodex.com",
  integrations: [
    // The shared plan opener is noindex. Keep the public app page in the sitemap.
    sitemap({ filter: (url) => new URL(url).pathname !== "/floorify3d/" }),
    legalHtmlAliasIntegration(),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
