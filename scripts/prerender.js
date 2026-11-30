// Pré-renderiza a landing page e gera sitemap.xml (e robots.txt quando servida na raiz) na saída publicada (dist/).
// Executado por `npm run build` depois do build do cliente e do build SSR.
import { readFileSync, rmSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";
import { loadEnv } from "vite";
import { basePathFromSiteUrl, normalizeSiteUrl } from "./seo.js";

const root = process.cwd();
const dist = resolve(root, "dist");
const ssrDir = resolve(root, "dist-ssr");
const env = loadEnv("production", root, "");
const siteUrl = normalizeSiteUrl(process.env.VITE_SITE_URL || env.VITE_SITE_URL);
const base = basePathFromSiteUrl(siteUrl);
const inSubfolder = base !== "/";

const { render } = await import(pathToFileURL(resolve(ssrDir, "entry-server.js")).href);
const appHtml = render();

const indexPath = resolve(dist, "index.html");
const template = readFileSync(indexPath, "utf8");
if (!template.includes('<div id="root"></div>')) throw new Error("Ponto de montagem #root não encontrado em dist/index.html.");
writeFileSync(indexPath, template.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`));

const today = new Date().toISOString().slice(0, 10);
rmSync(resolve(dist, "robots.txt"), { force: true });
rmSync(resolve(dist, "sitemap.xml"), { force: true });

if (siteUrl) {
  writeFileSync(resolve(dist, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url>\n    <loc>${siteUrl}/</loc>\n    <lastmod>${today}</lastmod>\n  </url>\n</urlset>\n`);
  if (inSubfolder) {
    // robots.txt só vale na raiz do domínio, que pertence ao site principal; a 404 também é do site principal.
    rmSync(resolve(dist, "404.html"), { force: true });
    console.log(`[prerender] Publicação em subpasta (${base}). Adicione ao robots.txt do domínio: Sitemap: ${siteUrl}/sitemap.xml`);
  } else {
    writeFileSync(resolve(dist, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`);
  }
} else {
  writeFileSync(resolve(dist, "robots.txt"), "User-agent: *\nAllow: /\n");
  console.warn("\n[prerender] VITE_SITE_URL não definida: canonical, Open Graph absoluto e sitemap.xml foram omitidos. O site NÃO está pronto para indexação.\n");
}

rmSync(ssrDir, { recursive: true, force: true });
console.log(`[prerender] dist/index.html pré-renderizado (${appHtml.length} caracteres de conteúdo).`);
