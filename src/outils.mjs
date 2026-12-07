// Outils partagés par les pages : dimensions d'images, composants réutilisables.
import { readFileSync } from 'node:fs';
import { html, esc, ill } from './layout.mjs';

const IMG_DIR = new URL('./assets/img/', import.meta.url);

// Lit largeur × hauteur d'une image (WebP, PNG ou JPEG) sans dépendance externe.
const cache = new Map();
export function dims(rel) {
  if (cache.has(rel)) return cache.get(rel);
  let w = 0, h = 0;
  try {
    const b = readFileSync(new URL(rel, IMG_DIR));
    if (b.toString('ascii', 0, 4) === 'RIFF') {
      const t = b.toString('ascii', 12, 16);
      if (t === 'VP8X') { w = 1 + b.readUIntLE(24, 3); h = 1 + b.readUIntLE(27, 3); }
      else if (t === 'VP8L') { const n = b.readUInt32LE(21); w = 1 + (n & 0x3fff); h = 1 + ((n >> 14) & 0x3fff); }
      else { w = b.readUInt16LE(26) & 0x3fff; h = b.readUInt16LE(28) & 0x3fff; }
    } else if (b[0] === 0x89) { w = b.readUInt32BE(16); h = b.readUInt32BE(20); }
    else if (b[0] === 0xff) {
      let i = 2;
      while (i < b.length) {
        const m = b[i + 1], len = b.readUInt16BE(i + 2);
        if (m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc) { h = b.readUInt16BE(i + 5); w = b.readUInt16BE(i + 7); break; }
        i += 2 + len;
      }
    }
  } catch { /* image absente : pas de dimensions */ }
  const d = { w, h };
  cache.set(rel, d);
  return d;
}

// <img> avec dimensions, lazy-loading par défaut
export function img(r, rel, alt, { cls = '', eager = false, sizes } = {}) {
  const { w, h } = dims(rel);
  return `<img class="${cls}" src="${r}assets/img/${rel}"${w ? ` width="${w}" height="${h}"` : ''} alt="${esc(alt)}"${eager ? '' : ' loading="lazy" decoding="async"'}${sizes ? ` sizes="${sizes}"` : ''}>`;
}

// En-tête des pages intérieures
export function teteDePage({ surtitre, titre, intro, icone = 'i-meduse', couleur = 'violet', extra = '' }) {
  return html`<section class="tete-page tete-page--${couleur}">
  <div class="conteneur tete-page__grille">
    <div class="tete-page__texte">
      ${surtitre ? `<p class="surtitre">${surtitre}</p>` : ''}
      <h1>${titre}</h1>
      ${(Array.isArray(intro) ? intro : intro ? [intro] : []).map((p) => `<p class="tete-page__intro">${p}</p>`)}
      ${extra}
    </div>
    <div class="tete-page__visuel" aria-hidden="true">
      <span class="grand-rond grand-rond--${couleur}"></span>
      ${ill(icone, 'ill--geante')}
      ${ill('i-etoile', 'ill--etincelle ill--e1')}${ill('i-etoile', 'ill--etincelle ill--e2')}
    </div>
  </div>
</section>`;
}

// Bloc d'appel à l'action vers la page contact
export function appel(r, { titre = 'Un projet ? Parlons-en !', texte = 'Racontez-moi tout : je vous réponds avec plaisir et vous envoie un devis personnalisé.', bouton = 'M’écrire pour un devis', icone = 'i-lettre', lien = 'contact/' } = {}) {
  return html`<section class="section appel">
  <div class="conteneur">
    <div class="appel__carte">
      ${ill(icone, 'appel__ill')}
      <div>
        <h2>${titre}</h2>
        <p>${texte}</p>
      </div>
      <a class="btn btn--violet btn--grand" href="${r}${lien}">${bouton}</a>
    </div>
  </div>
</section>`;
}

// Carrousel générique (actus, témoignages…). items = tableau de chaînes HTML (une par carte)
export function carrousel({ id, label, items, auto = 0 }) {
  return html`<div class="carrousel" id="${id}" data-carrousel${auto ? ` data-auto="${auto}"` : ''} role="region" aria-roledescription="carrousel" aria-label="${esc(label)}">
  <div class="carrousel__fenetre">
    <ul class="carrousel__piste">
      ${items.map((it, i) => `<li class="carrousel__item" aria-roledescription="diapositive" aria-label="${i + 1} sur ${items.length}">${it}</li>`)}
    </ul>
  </div>
  <div class="carrousel__ctrl">
    <button class="rond-btn" type="button" data-prec aria-label="Précédent"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button>
    ${auto ? `<button class="rond-btn" type="button" data-pause aria-label="Mettre en pause le défilement"><svg class="ic-pause" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6v12M15 6v12"/></svg><svg class="ic-lecture" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5l11 7-11 7z"/></svg></button>` : ''}
    <button class="rond-btn" type="button" data-suiv aria-label="Suivant"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>
  </div>
</div>`;
}

// Tableau de tarifs (regroupé par « groupe » si présent)
export function tarifs(lignes, { solidaire = false } = {}) {
  const groupes = [];
  for (const l of lignes) {
    const g = l.groupe || '';
    let grp = groupes.find((x) => x.nom === g);
    if (!grp) groupes.push((grp = { nom: g, lignes: [] }));
    grp.lignes.push(l);
  }
  return html`<div class="tarifs${solidaire ? ' tarifs--solidaire' : ''}">
    ${groupes.map(
      (g) => html`${g.nom ? `<p class="tarifs__groupe">${g.nom}</p>` : ''}
      <dl>
        ${g.lignes.map((l) => html`<div class="tarifs__ligne"><dt>${l.label}</dt><dd>${l.prix == null ? '<span class="a-definir">à définir</span>' : l.prix}</dd></div>`)}
      </dl>`
    )}
  </div>`;
}

export const couleurTexte = { violet: 'violet', vert: 'vert', rose: 'rose', creme: 'creme' };
