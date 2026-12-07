// Petit serveur local pour prévisualiser docs/ comme sur GitHub Pages.
// Usage : node serve.mjs   puis ouvrir http://localhost:8080/lacroiseedesmythes/
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const RACINE = fileURLToPath(new URL('./docs/', import.meta.url));
const PREFIXE = '/lacroiseedesmythes';
const PORT = Number(process.env.PORT) || 8080;
const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain' };

createServer(async (req, res) => {
  let chemin = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (chemin === '/' ) { res.writeHead(302, { Location: PREFIXE + '/' }); return res.end(); }
  if (chemin.startsWith(PREFIXE)) chemin = chemin.slice(PREFIXE.length) || '/';
  let fichier = normalize(join(RACINE, chemin));
  if (!fichier.startsWith(RACINE)) { res.writeHead(403); return res.end(); }
  try {
    if ((await stat(fichier)).isDirectory()) fichier = join(fichier, 'index.html');
    const data = await readFile(fichier);
    res.writeHead(200, { 'Content-Type': TYPES[extname(fichier)] || 'application/octet-stream' });
    res.end(data);
  } catch {
    res.writeHead(404, { 'Content-Type': TYPES['.html'] });
    res.end(await readFile(join(RACINE, '404.html')).catch(() => 'Introuvable'));
  }
}).listen(PORT, () => console.log(`Aperçu : http://localhost:${PORT}${PREFIXE}/`));
