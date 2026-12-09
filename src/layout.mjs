// Gabarit commun à toutes les pages : <head>, bandeau + menu figés en haut, pied de page.
import { readFileSync } from 'node:fs';
import { site, menu } from './data/site.mjs';

const sprite = readFileSync(new URL('./partials/illustrations.svg', import.meta.url), 'utf8');

// Petits utilitaires de gabarit -------------------------------------------------------------
const flat = (v) => (Array.isArray(v) ? v.map(flat).join('') : v === false || v == null ? '' : String(v));
export const html = (s, ...v) => s.reduce((a, str, i) => a + str + (i < v.length ? flat(v[i]) : ''), '');
export const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
export const ill = (id, cls = '') => `<svg class="ill ${cls}" aria-hidden="true" focusable="false"><use href="#${id}"/></svg>`;
export const vague = (cls = '') => `<svg class="vague ${cls}" aria-hidden="true" focusable="false" viewBox="0 0 1200 40" preserveAspectRatio="none"><use href="#i-vague"/></svg>`;

// Frise d'illustrations du bandeau : dessin en fil + rond de couleur
const frise = [
  // La frise est calée à droite et rognée à gauche quand la place manque : l'emblème (Méduse) va donc en dernier
  ['i-plume', 'vert'], ['i-livre', 'rose'], ['i-colonne', 'vert'], ['i-amphore', 'violet'], ['i-oeil', 'rose'],
  ['i-laurier', 'vert'], ['i-lune', 'violet'], ['i-serpent', 'rose'], ['i-encrier', 'vert'], ['i-meduse', 'violet'],
];

function lienMenu(item, r, actif) {
  const courant = item.id === actif ? ' aria-current="page"' : '';
  if (item.enfants) {
    return html`<li class="menu__item menu__item--parent${item.id === actif ? ' est-actif' : ''}">
      <button class="menu__lien menu__bouton" type="button" aria-expanded="false" aria-controls="sous-${item.id}">
        ${item.label}<svg class="chevron" viewBox="0 0 12 8" aria-hidden="true"><path d="M1 1.5l5 5 5-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </button>
      <ul class="sous-menu" id="sous-${item.id}">
        ${item.enfants.map((e) => html`<li><a class="sous-menu__lien" href="${r}${e.lien}">${ill(e.icone)}<span><strong>${e.label}</strong><small>${e.note}</small></span></a></li>`)}
      </ul>
    </li>`;
  }
  return html`<li class="menu__item"><a class="menu__lien${item.bouton ? ' menu__lien--bouton' : ''}" href="${r}${item.lien}"${courant}>${item.label}</a></li>`;
}

export function page({ titre, description, chemin, actif, corps, classe = '', absolu = false }) {
  const profondeur = chemin ? chemin.split('/').filter(Boolean).length : 0;
  // Liens relatifs (le site marche aussi ouvert en local) ; la page 404 utilise des liens absolus
  // car GitHub Pages la sert à n'importe quelle profondeur.
  const r = absolu ? new URL(site.url).pathname : '../'.repeat(profondeur);
  const accueil = r || './';
  const titreComplet = titre ? `${titre} · ${site.nom}` : `${site.nom} · ${site.personne}, ${site.metier}`;
  const urlCanon = site.url + (chemin || '');
  const contenu = typeof corps === 'function' ? corps({ r, accueil }) : corps;

  return html`<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(titreComplet)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${urlCanon}">
<meta property="og:type" content="website">
<meta property="og:locale" content="fr_FR">
<meta property="og:site_name" content="${esc(site.nom)}">
<meta property="og:title" content="${esc(titreComplet)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${urlCanon}">
<meta property="og:image" content="${site.url}assets/img/partage.jpg">
<meta name="theme-color" content="#FDF1DC">
<link rel="icon" href="${r}assets/img/favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="${r}assets/img/apple-touch-icon.png">
<link rel="preload" href="${r}assets/fonts/fredoka-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${r}assets/fonts/nunito-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${r}assets/css/style.css">
<script src="${r}assets/js/main.js" defer></script>
</head>
<body class="${classe}">
${sprite}
<a class="lien-evitement" href="#contenu">Aller au contenu</a>
<div class="repere-haut" aria-hidden="true"></div>
<header class="entete">
  <div class="bandeau">
    <div class="bandeau__interieur conteneur">
      <a class="bandeau__logo" href="${accueil}" aria-label="${esc(site.nom)}, retour à l'accueil">
        <img class="logo logo--empile" src="${r}assets/img/logo-empile.webp" width="640" height="352" alt="La Croisée des mythes">
        <img class="logo logo--horizontal" src="${r}assets/img/logo-horizontal.webp" width="1100" height="157" alt="">
      </a>
      <div class="bandeau__frise" aria-hidden="true">
        ${frise.map(([id, c], i) => html`<span class="vignette vignette--${c}" style="--i:${i}"><span class="vignette__rond"></span>${ill(id)}</span>`)}
      </div>
      <button class="burger" type="button" aria-expanded="false" aria-controls="menu-principal">
        <span class="burger__barres" aria-hidden="true"></span><span class="burger__texte">Menu</span>
      </button>
    </div>
  </div>
  <nav class="menu" id="menu-principal" aria-label="Menu principal">
    <ul class="menu__liste conteneur">
      <li class="menu__item menu__item--accueil"><a class="menu__lien" href="${accueil}"${actif === 'accueil' ? ' aria-current="page"' : ''}>Accueil</a></li>
      ${menu.map((m) => lienMenu(m, r, actif))}
    </ul>
  </nav>
</header>

<main id="contenu" class="${actif ? 'page-' + actif : ''}">
${contenu}
</main>

<footer class="pied">
  ${vague('vague--pied')}
  <div class="pied__interieur conteneur">
    <div class="pied__marque">
      <img src="${r}assets/img/logo-empile.webp" width="640" height="352" alt="La Croisée des mythes" loading="lazy">
      <p><strong>${site.personne}</strong> · ${site.metier}<br>${site.accroche}.</p>
    </div>
    <nav class="pied__nav" aria-label="Plan du site">
      <h2>Le site</h2>
      <ul>
        <li><a href="${r}prestations/auteurices/">Prestations auteurices</a></li>
        <li><a href="${r}prestations/maisons-d-edition/">Maisons d'édition</a></li>
        <li><a href="${r}prestations/tarif-solidaire/">Tarif solidaire</a></li>
        <li><a href="${r}masterclass-et-rencontres/">Masterclass &amp; rencontres</a></li>
        <li><a href="${r}partenaires/">Partenaires</a></li>
        <li><a href="${r}portfolio/">Portfolio</a></li>
        <li><a href="${r}recherches/">Mes recherches</a></li>
      </ul>
    </nav>
    <div class="pied__contact">
      <h2>On papote ?</h2>
      <ul>
        <li><a href="mailto:${site.email}">${site.email}</a></li>
        <li><a href="${site.instagram.url}" rel="noopener">Instagram ${site.instagram.pseudo}</a></li>
        <li><a href="${site.linkedin}" rel="noopener">LinkedIn</a></li>
      </ul>
      <a class="btn btn--vert" href="${r}contact/">Me contacter</a>
    </div>
  </div>
  <div class="pied__bas conteneur">
    <p>© ${new Date().getFullYear()} ${site.nom} · ${site.personne}</p>
    <p><a href="${r}mentions-legales/">Mentions légales</a></p>
  </div>
</footer>
</body>
</html>
`;
}
