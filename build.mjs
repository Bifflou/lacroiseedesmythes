// Génère le site statique dans docs/ (dossier publié par GitHub Pages).
// Usage : node build.mjs
import { rmSync, mkdirSync, cpSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { page } from './src/layout.mjs';
import { pages } from './src/pages.mjs';
import { site } from './src/data/site.mjs';

const OUT = new URL('./docs/', import.meta.url);
rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
cpSync(new URL('./src/assets/', import.meta.url), new URL('./assets/', OUT), { recursive: true });

for (const p of pages) {
  const fichier = new URL(p.fichier || p.chemin + 'index.html', OUT);
  mkdirSync(dirname(fileURLToPath(fichier)), { recursive: true });
  writeFileSync(fichier, page(p));
}

const urls = pages.filter((p) => !p.fichier).map((p) => `  <url><loc>${site.url}${p.chemin}</loc></url>`);
writeFileSync(new URL('sitemap.xml', OUT), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`);
writeFileSync(new URL('robots.txt', OUT), `User-agent: *\nAllow: /\nSitemap: ${site.url}sitemap.xml\n`);
writeFileSync(new URL('.nojekyll', OUT), '');

console.log(`${pages.length} pages générées dans docs/`);
