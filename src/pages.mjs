// Toutes les pages du site. Chaque page = { chemin, titre, description, actif, corps }.
import { html, esc, ill, vague } from './layout.mjs';
import { img, teteDePage, appel, carrousel, tarifs } from './outils.mjs';
import { site } from './data/site.mjs';
import { actus } from './data/actus.mjs';
import { auteurices, offresPhares, deroulement, maisons, autres } from './data/prestations.mjs';
import { livres, filtres, maisAussi } from './data/livres.mjs';
import { presentation, temoignages, partenaires, rencontres } from './data/autres.mjs';
import { readFileSync } from 'node:fs';

const articles = JSON.parse(readFileSync(new URL('./data/articles.json', import.meta.url), 'utf8'));
// Résumé pour les cartes et le référencement : le chapeau, ou à défaut le premier paragraphe
for (const a of articles) a.resume = a.chapeau || a.corps.find((b) => b.t === 'p')?.text || '';
const court = (t, n) => (t.length > n ? t.slice(0, n - 3).replace(/\s+\S*$/, '') + '…' : t);
const prestation = (id) => auteurices.find((p) => p.id === id);
// Sur un fond coloré, une carte de la même couleur ne se verrait pas : on choisit une teinte voisine
const tuile = (c) => ({ violet: 'violet', vert: 'vert', rose: 'rose-clair', creme: 'creme' })[c] || 'creme';

// ─────────────────────────────────────────── Composants ───────────────────────────────────────────

const carteActu = (a, r) => html`<article class="actu carte carte--${tuile(a.couleur)}">
  <p class="pastille">${a.date}</p>
  ${ill(a.icone, 'actu__ill')}
  <h3>${a.titre}</h3>
  <p>${a.texte}</p>
  ${a.lien ? html`<a class="lien-fleche" href="${r}${a.lien.url}">${a.lien.label}</a>` : ''}
</article>`;

const carteOffre = (p, r, base = 'prestations/auteurices/') => html`<article class="offre offre--${tuile(p.couleur)}">
  <div class="offre__visuel" aria-hidden="true"><span class="offre__rond"></span>${ill(p.icone)}</div>
  ${p.nouveau ? '<p class="badge-nouveau">Nouveau !</p>' : ''}
  <h3><a class="lien-etendu" href="${r}${base}#${p.id}">${p.titre}</a></h3>
  <p>${p.resume}</p>
  <p class="offre__prix">${/^\d/.test(p.des) ? `dès <strong>${p.des}</strong>` : `<strong>${p.des}</strong>`}</p>
  <span class="offre__plus" aria-hidden="true">En savoir plus</span>
</article>`;

const carteTemoignage = (t) =>
  t.texte
    ? html`<figure class="temoignage carte carte--creme">
        ${ill('i-bulle', 'temoignage__ill')}
        <blockquote><p>${t.texte}</p></blockquote>
        <figcaption><strong>${t.nom}</strong>${t.projet ? `<span>${t.projet}</span>` : ''}</figcaption>
      </figure>`
    : html`<figure class="temoignage temoignage--a-venir carte carte--creme">
        ${ill('i-bulle', 'temoignage__ill')}
        <blockquote><p>Ce retour d'expérience arrive très bientôt… Les auteurices sont en train de prendre la plume !</p></blockquote>
        <figcaption><strong>Témoignage à venir</strong></figcaption>
      </figure>`;

const carteArticle = (a, r, { grande = false } = {}) => html`<article class="tuile-article${grande ? ' tuile-article--grande' : ''}">
  <div class="tuile-article__image arche">${img(r, 'articles/' + a.couverture.src, a.couverture.alt)}</div>
  <div class="tuile-article__texte">
    <p class="pastille">${a.minutes} min de lecture</p>
    <h3><a class="lien-etendu" href="${r}recherches/${a.slug}/">${a.titre}</a></h3>
    ${grande ? `<p>${esc(court(a.resume, 260))}</p>` : ''}
    <span class="offre__plus" aria-hidden="true">Lire l'article</span>
  </div>
</article>`;

// Citation en exergue dans un article (auteur facultatif)
const citation = (b) => html`<figure class="article__citation">
  <blockquote><p>${esc(b.text)}</p></blockquote>
  ${b.auteur ? `<figcaption>${esc(b.auteur)}</figcaption>` : ''}
</figure>`;

// Publication Instagram liée à un article. Pas de script Meta (cookies, poids) : une carte et un lien.
const carteInstagram = (b, r) => html`<aside class="carte-insta" aria-label="Publication Instagram">
  <div class="carte-insta__visuel">${img(r, 'articles/' + b.image, b.alt)}</div>
  <div class="carte-insta__texte">
    <p class="surtitre">Le carrousel sur Instagram</p>
    <p class="carte-insta__titre"><a class="lien-etendu" href="${b.url}" rel="noopener">${esc(b.titre)}<span class="visuellement-cache"> (publication Instagram)</span></a></p>
    <p>${esc(b.text)}</p>
    <span class="btn btn--violet" aria-hidden="true">Voir la publication</span>
  </div>
</aside>`;

const logosMaisons = (r) => html`<ul class="logos">
  ${maisons.references.map(
    (m) => html`<li class="logos__item">
      <div class="logos__cadre">${img(r, 'logos/' + m.logo, m.nom ? `Logo ${m.nom}` : "Logo d'une maison d'édition")}</div>
      <p>${m.nom ? `<strong>${m.nom}</strong>` : ''}${m.role}</p>
    </li>`
  )}
</ul>`;

const etapes = () => html`<ol class="etapes">
  ${deroulement.map((e, i) => html`<li class="etape"><span class="etape__num" aria-hidden="true">${i + 1}</span><h3>${e.titre}</h3><p>${e.texte}</p></li>`)}
</ol>`;

function blocPrestation(p, r, { solidaire = false } = {}) {
  return html`<article class="presta presta--${p.couleur}" id="${p.id}">
  <div class="presta__tete">
    <span class="presta__icone" aria-hidden="true">${ill(p.icone)}</span>
    <div>
      ${p.nouveau ? '<p class="badge-nouveau">Nouveau !</p>' : ''}
      <h2>${p.titre}</h2>
      ${p.soustitre ? `<p class="presta__soustitre">${p.soustitre}</p>` : ''}
    </div>
  </div>
  <div class="presta__corps">
    <div class="presta__description">${p.description.map((d) => `<p>${d}</p>`)}</div>
    <div class="presta__tarifs">
      <p class="presta__tarifs-titre">${solidaire ? 'Tarif solidaire' : 'Tarifs'}</p>
      ${tarifs(solidaire ? p.solidaire : p.tarifs, { solidaire })}
      ${solidaire ? `<p class="presta__ref">Tarif standard : ${p.tarifs.map((t) => t.prix).join(' · ')}</p>` : ''}
    </div>
  </div>
</article>`;
}

// ─────────────────────────────────────────── Accueil ───────────────────────────────────────────

const accueil = {
  chemin: '',
  actif: 'accueil',
  description: `${site.personne}, ${site.metier} : ${site.accroche}.`,
  classe: 'accueil',
  corps: ({ r }) => html`
<section class="hero">
  <div class="conteneur hero__grille">
    <div class="hero__texte">
      <p class="surtitre">${site.personne} · ${site.metier}</p>
      <h1>La Croisée des mythes <span class="hero__edition">édition</span></h1>
      <p class="hero__accroche">${site.accroche}.</p>
      <div class="hero__actions">
        <a class="btn btn--violet btn--grand" href="${r}prestations/auteurices/">Tu écris ? C'est par ici</a>
        <a class="btn btn--creme btn--grand" href="${r}prestations/maisons-d-edition/">Maisons d'édition</a>
      </div>
    </div>
    <div class="hero__visuel" aria-hidden="true">
      <span class="hero__rond hero__rond--1"></span><span class="hero__rond hero__rond--2"></span><span class="hero__rond hero__rond--3"></span>
      ${ill('i-meduse', 'hero__meduse')}
      ${ill('i-plume', 'hero__plume')}
      ${ill('i-etoile', 'hero__etoile')}
      <svg class="macaron" viewBox="0 0 200 200">
        <defs><path id="cercle-macaron" d="M100 100m-72 0a72 72 0 1 1 144 0a72 72 0 1 1-144 0"/></defs>
        <circle cx="100" cy="100" r="96"/>
        <text><textPath href="#cercle-macaron" textLength="448" lengthAdjust="spacing">jeunesse ✦ young adult ✦ BD ✦ mythes ✦ </textPath></text>
      </svg>
    </div>
  </div>
</section>

<section class="section section--creme-fonce actus" aria-labelledby="titre-actus">
  ${vague('vague--haut')}
  <div class="conteneur">
    <div class="section__tete">
      <p class="surtitre">Actualité</p>
      <h2 id="titre-actus">Quoi de neuf à la Croisée ?</h2>
    </div>
    ${carrousel({ id: 'carrousel-actus', label: 'Actualités', items: actus.map((a) => carteActu(a, r)), auto: 5500 })}
  </div>
  ${vague('vague--bas')}
</section>

<section class="section presentation" aria-labelledby="titre-presentation">
  <div class="conteneur presentation__grille">
    <figure class="presentation__photo">
      <span class="presentation__rond" aria-hidden="true"></span>
      ${img(r, 'divers/' + presentation.photo, presentation.photoAlt, { cls: 'presentation__img' })}
      <span class="pastille pastille--rotation" aria-hidden="true">Bonjour !</span>
      ${ill('i-laurier', 'presentation__laurier')}
    </figure>
    <div class="presentation__texte">
      <p class="surtitre">Qui se cache derrière la Croisée ?</p>
      <h2 id="titre-presentation">${presentation.titre}</h2>
      ${presentation.paragraphes.map((p) => `<p>${p}</p>`)}
      <a class="btn btn--vert" href="${r}portfolio/">Découvrir mon parcours</a>
    </div>
  </div>
</section>

<section class="section section--creme-fonce offres" aria-labelledby="titre-offres">
  ${vague('vague--haut')}
  <div class="conteneur">
    <div class="section__tete section__tete--centre">
      <p class="surtitre">Mes offres phares</p>
      <h2 id="titre-offres">Si tu écris…</h2>
      <p>…un roman, un album ou une bande dessinée, voici comment je peux t'accompagner, du premier jet jusqu'à l'envoi aux maisons d'édition.</p>
    </div>
    <div class="grille-offres">${offresPhares.map((id) => carteOffre(prestation(id), r))}</div>
    <p class="actions-centre">
      <a class="btn btn--violet" href="${r}prestations/auteurices/">Toutes les prestations et tarifs</a>
      <a class="btn btn--creme" href="${r}prestations/tarif-solidaire/">${ill('i-etoile', 'btn__ill')}Tarif solidaire</a>
    </p>
  </div>
  ${vague('vague--bas')}
</section>

<section class="section section--violet mosaique-section" aria-labelledby="titre-mosaique">
  <div class="conteneur">
    <div class="section__tete section__tete--centre">
      <p class="surtitre">Portfolio</p>
      <h2 id="titre-mosaique">Ils sont passés entre mes mains</h2>
      <p>Romans, albums, BD, webtoons, documentaires : quelques-uns des livres sur lesquels j'ai travaillé.</p>
    </div>
    <ul class="mosaique">
      ${livres.filter((l) => l.accueil).map((l, i) => html`<li style="--r:${[-3, 2, -1.5, 3, -2.5, 1.5][i % 6]}deg">${img(r, 'livres/' + l.image, `${l.titre}${l.auteurs ? ', ' + l.auteurs : ''}`)}</li>`)}
    </ul>
    <p class="actions-centre"><a class="btn btn--vert btn--grand" href="${r}portfolio/">Voir tout le portfolio</a></p>
  </div>
</section>

<section class="section temoignages" aria-labelledby="titre-temoignages">
  <div class="conteneur">
    <div class="section__tete">
      <p class="surtitre">Retours d'expérience</p>
      <h2 id="titre-temoignages">Ce qu'en disent les auteurices</h2>
    </div>
    ${carrousel({ id: 'carrousel-temoignages', label: "Retours d'expérience", items: temoignages.map(carteTemoignage), auto: 7000 })}
  </div>
</section>

<section class="section section--vert recherches-accueil" aria-labelledby="titre-recherches">
  ${vague('vague--haut')}
  <div class="conteneur">
    <div class="section__tete section__tete--centre">
      <p class="surtitre">Mes recherches</p>
      <h2 id="titre-recherches">Mythes, monstres &amp; réécritures</h2>
      <p>Méduse, sirènes, Minotaure… Mes articles pour (re)découvrir l'histoire de ces figures qu'on croit connaître.</p>
    </div>
    <div class="grille-articles">${articles.slice(0, 4).map((a) => carteArticle(a, r))}</div>
    <p class="actions-centre"><a class="btn btn--violet" href="${r}recherches/">Tous mes articles</a></p>
  </div>
  ${vague('vague--bas')}
</section>

<section class="section insta-contact" aria-label="Instagram et contact">
  <div class="conteneur grille-2">
    <div class="carte carte--rose-clair bloc-insta">
      ${ill('i-oeil', 'bloc__ill')}
      <h2>Suis-moi sur Instagram</h2>
      <p>Recos lecture de saison, coulisses de l'édition, mythes et monstres décortiqués : c'est sur <strong>${site.instagram.pseudo}</strong> que ça se passe.</p>
      <a class="btn btn--violet" href="${site.instagram.url}" rel="noopener">${site.instagram.pseudo}</a>
    </div>
    <div class="carte carte--vert bloc-contact">
      ${ill('i-lettre', 'bloc__ill')}
      <h2>Un projet ? Parlons-en !</h2>
      <p>Manuscrit, projet BD, collection à suivre : écris-moi, je réponds avec plaisir.</p>
      <p><a class="lien-mail" href="mailto:${site.email}">${site.email}</a></p>
      <a class="btn btn--creme" href="${r}contact/">Écrire un message</a>
    </div>
  </div>
</section>`,
};

// ─────────────────────────────────────────── Prestations ───────────────────────────────────────────

const pageAuteurices = {
  chemin: 'prestations/auteurices/',
  actif: 'prestations',
  titre: 'Prestations pour les auteurices',
  description: 'Fiche de lecture, bêta-lecture, relecture historique, suivi éditorial BD, forfait album et dossier de soumission : prestations et tarifs pour les auteurices.',
  corps: ({ r }) => html`
${teteDePage({
  surtitre: 'Prestations · Auteurices',
  titre: 'Tu es auteurice ?',
  intro: "Je propose différents services aux auteurs et autrices ayant écrit un roman, un album ou encore une bande dessinée. Mes expériences en édition m'ont permis d'affûter mon sens critique afin d'aider les créateurs et créatrices d'histoires à travailler leur texte ou de les accompagner dans leur processus de création !",
  icone: 'i-plume',
  couleur: 'vert',
  extra: html`<ul class="puces-ancres">${auteurices.map((p) => `<li><a href="#${p.id}">${p.titre}</a></li>`)}</ul>`,
})}
<section class="section">
  <div class="conteneur pile-prestas">
    ${auteurices.map((p) => blocPrestation(p, r))}
  </div>
</section>
<section class="section">
  <div class="conteneur">
    <div class="encart encart--solidaire">
      ${ill('i-etoile', 'encart__ill')}
      <div>
        <h2>Étudiant·e, au chômage ou au RSA ?</h2>
        <p>Toutes ces prestations existent aussi en tarif solidaire.</p>
      </div>
      <a class="btn btn--violet" href="${r}prestations/tarif-solidaire/">Voir le tarif solidaire</a>
    </div>
  </div>
</section>
<section class="section section--creme-fonce" aria-labelledby="titre-deroulement">
  ${vague('vague--haut')}
  <div class="conteneur">
    <div class="section__tete section__tete--centre"><p class="surtitre">Comment ça marche ?</p><h2 id="titre-deroulement">Déroulement d'une mission</h2></div>
    ${etapes()}
  </div>
  ${vague('vague--bas')}
</section>
<section class="section">
  <div class="conteneur">
    <div class="encart encart--partenaire">
      ${img(r, 'divers/marine-visuel.webp', '', { cls: 'encart__image' })}
      <div>
        <p class="surtitre">Partenaire</p>
        <h2>Besoin d'une couverture ?</h2>
        <p>Pour vos projets en autoédition, je travaille avec Marine Auribault, graphiste freelance : couvertures, identités visuelles, print et digital.</p>
      </div>
      <a class="btn btn--creme" href="${r}partenaires/">Découvrir Marine</a>
    </div>
  </div>
</section>
${appel(r)}`,
};

const pageSolidaire = {
  chemin: 'prestations/tarif-solidaire/',
  actif: 'prestations',
  titre: 'Tarif solidaire',
  description: 'Un tarif solidaire sur toutes les prestations auteurices, réservé aux étudiant·es, aux personnes au chômage et aux bénéficiaires du RSA.',
  corps: ({ r }) => html`
${teteDePage({
  surtitre: 'Prestations · Tarif solidaire',
  titre: 'Le tarif solidaire',
  intro: "Parce qu'un accompagnement éditorial ne devrait pas être réservé à celles et ceux qui en ont les moyens, toutes mes prestations auteurices existent aussi en version solidaire : même exigence, même attention, à un prix adapté.",
  icone: 'i-etoile',
  couleur: 'rose',
})}
<section class="section">
  <div class="conteneur">
    <div class="pour-qui">
      <h2>Pour qui ?</h2>
      <p>Le tarif solidaire est réservé :</p>
      <ul>
        <li>${ill('i-livre')}<span>aux <strong>étudiant·es</strong></span></li>
        <li>${ill('i-plume')}<span>aux personnes <strong>au chômage</strong></span></li>
        <li>${ill('i-laurier')}<span>aux personnes <strong>au RSA</strong></span></li>
      </ul>
      <p>Pour en bénéficier, il suffit de le préciser dans votre premier message.</p>
    </div>
  </div>
</section>
<section class="section">
  <div class="conteneur pile-prestas">
    ${auteurices.map((p) => blocPrestation(p, r, { solidaire: true }))}
  </div>
</section>
<section class="section section--creme-fonce" aria-labelledby="titre-deroulement">
  ${vague('vague--haut')}
  <div class="conteneur">
    <div class="section__tete section__tete--centre"><p class="surtitre">Comment ça marche ?</p><h2 id="titre-deroulement">Déroulement d'une mission</h2></div>
    ${etapes()}
  </div>
  ${vague('vague--bas')}
</section>
${appel(r, { titre: 'Envie de vous lancer ?', texte: 'Écrivez-moi en précisant que vous souhaitez bénéficier du tarif solidaire.', bouton: 'Demander un devis solidaire', lien: 'contact/?solidaire=1' })}`,
};

const pageMaisons = {
  chemin: 'prestations/maisons-d-edition/',
  actif: 'prestations',
  titre: "Prestations pour les maisons d'édition",
  description: "Suivi éditorial jusqu'au BAT, édition de fond, fiches de lecture en français, italien et anglais, relecture historique, argumentaires : services éditoriaux pour les maisons d'édition et agences.",
  corps: ({ r }) => html`
${teteDePage({ surtitre: "Prestations · Maisons d'édition", titre: 'Mes services éditoriaux', intro: maisons.intro, icone: 'i-livre', couleur: 'violet' })}
<section class="section">
  <div class="conteneur services-grille">
    <figure class="services__photo">
      ${img(r, 'divers/chloe-livres-assise.webp', 'Chloé Scozzaro assise en tailleur, une pile de livres dans les bras')}
    </figure>
    <ol class="services">
      ${maisons.services.map((s, i) => html`<li class="service"><span class="service__num">${String(i + 1).padStart(2, '0')}</span>${ill(s.icone, 'service__ill')}<div><h2>${s.titre}</h2>${s.detail ? `<p>${s.detail}</p>` : ''}</div></li>`)}
    </ol>
  </div>
</section>
<section class="section section--creme-fonce" aria-labelledby="titre-confiance">
  ${vague('vague--haut')}
  <div class="conteneur">
    <div class="section__tete section__tete--centre"><p class="surtitre">Références</p><h2 id="titre-confiance">Ces maisons qui m'ont déjà fait confiance</h2></div>
    ${logosMaisons(r)}
  </div>
  ${vague('vague--bas')}
</section>
<section class="section">
  <div class="conteneur">
    <div class="encart encart--autres">
      ${ill('i-loupe', 'encart__ill')}
      <div>
        <h2>Ni auteurice, ni éditeur ?</h2>
        <p>${autres}</p>
      </div>
    </div>
  </div>
</section>
${appel(r, { titre: 'Un titre, une collection, un renfort ?', texte: 'Parlons de votre production et de vos besoins : je vous propose une collaboration sur mesure.', bouton: 'Me contacter' })}`,
};

// ─────────────────────────────────────────── Masterclass & rencontres ───────────────────────────────────────────

const pageRencontres = {
  chemin: 'masterclass-et-rencontres/',
  actif: 'rencontres',
  titre: 'Masterclass & rencontres',
  description: "Conférences sur la mythologie grecque et les monstres, masterclass sur les métiers de l'édition, rencontres en classe et en médiathèque.",
  corps: ({ r }) => html`
${teteDePage({ surtitre: 'Transmettre', titre: 'Masterclass &amp; rencontres', intro: rencontres.intro, icone: 'i-amphore', couleur: 'rose' })}
<section class="section">
  <div class="conteneur">
    <div class="grille-offres grille-offres--3">
      ${rencontres.formats.map(
        (f) => html`<article class="offre offre--${tuile(f.couleur)} offre--statique">
          <div class="offre__visuel" aria-hidden="true"><span class="offre__rond"></span>${ill(f.icone)}</div>
          <h2>${f.titre}</h2>
          <p>${f.texte}</p>
        </article>`
      )}
    </div>
  </div>
</section>
<section class="section section--violet" aria-labelledby="titre-passees">
  ${vague('vague--haut')}
  <div class="conteneur">
    <div class="section__tete"><p class="surtitre">Déjà réalisé</p><h2 id="titre-passees">Interventions passées</h2></div>
    ${rencontres.passees.map(
      (e) => html`<article class="evenement">
        <div class="evenement__image">${img(r, 'divers/' + e.image, `Affiche de l'événement ${e.titre}`)}</div>
        <div class="evenement__texte">
          <p class="pastille">${e.quand}</p>
          <h3>${e.titre}</h3>
          <p class="evenement__lieu">${ill('i-colonne')}${e.ou}</p>
          <p>${e.texte}</p>
        </div>
      </article>`
    )}
  </div>
  ${vague('vague--bas')}
</section>
${appel(r, { titre: 'Vous organisez un événement ?', texte: 'Festival, salon, médiathèque, établissement scolaire, université : je serais ravie d’en discuter avec vous.', bouton: 'M’inviter', icone: 'i-bulle' })}`,
};

// ─────────────────────────────────────────── Partenaires ───────────────────────────────────────────

const pagePartenaires = {
  chemin: 'partenaires/',
  actif: 'partenaires',
  titre: 'Partenaires',
  description: 'Les partenaires de La Croisée des mythes : graphiste freelance, collectifs et maisons d’édition.',
  corps: ({ r }) => html`
${teteDePage({ surtitre: 'Ensemble, on va plus loin', titre: 'Partenaires', intro: "Un livre est toujours une aventure collective. Voici les professionnel·les avec qui je fais équipe et que je vous recommande les yeux fermés.", icone: 'i-laurier', couleur: 'vert' })}
<section class="section">
  <div class="conteneur pile-partenaires">
    ${partenaires.map(
      (p, i) => html`<article class="partenaire partenaire--${p.couleur}${i % 2 ? ' partenaire--inverse' : ''}">
        <div class="partenaire__visuel">
          ${p.image ? img(r, 'divers/' + p.image, '') : `<span class="partenaire__monogramme" aria-hidden="true">${ill('i-laurier')}</span>`}
        </div>
        <div class="partenaire__texte">
          <p class="surtitre">${p.metier}</p>
          <h2>${p.nom}</h2>
          ${p.paragraphes.map((t) => `<p>${t}</p>`)}
          ${p.lien ? html`<a class="btn btn--violet" href="${p.lien}" rel="noopener">Découvrir son site</a>` : ''}
        </div>
      </article>`
    )}
  </div>
</section>
<section class="section section--creme-fonce" aria-labelledby="titre-confiance">
  ${vague('vague--haut')}
  <div class="conteneur">
    <div class="section__tete section__tete--centre"><p class="surtitre">Références</p><h2 id="titre-confiance">Ils m'ont fait confiance</h2></div>
    ${logosMaisons(r)}
  </div>
  ${vague('vague--bas')}
</section>
${appel(r, { titre: 'Envie de collaborer ?', texte: 'Vous êtes graphiste, illustrateurice, traducteurice, libraire ou maison d’édition et notre travail se complète ? Écrivez-moi !', bouton: 'Proposer un partenariat', icone: 'i-laurier' })}`,
};

// ─────────────────────────────────────────── Portfolio ───────────────────────────────────────────

const pagePortfolio = {
  chemin: 'portfolio/',
  actif: 'portfolio',
  titre: 'Portfolio',
  description: "Les livres jeunesse, BD, romans et documentaires sur lesquels Chloé Scozzaro a été éditrice, assistante éditoriale ou bêta-lectrice.",
  corps: ({ r }) => html`
<section class="tete-page tete-page--violet tete-portfolio">
  <div class="conteneur tete-page__grille">
    <div class="tete-page__texte">
      <p class="surtitre">Portfolio</p>
      <h1>${presentation.titre}</h1>
      ${presentation.paragraphes.map((p) => `<p class="tete-page__intro">${p}</p>`)}
      <p class="tete-page__intro">Dans cette rubrique, vous trouverez quelques titres sur lesquels j'ai été éditrice, assistante éditoriale ou encore bêta-lectrice !</p>
    </div>
    <figure class="tete-portfolio__photo">
      ${img(r, 'divers/chloe-livres-assise.webp', 'Chloé Scozzaro assise en tailleur, une pile de livres dans les bras', { eager: true })}
    </figure>
  </div>
</section>
<section class="section" aria-labelledby="titre-livres">
  <div class="conteneur">
    <div class="section__tete section__tete--ligne">
      <h2 id="titre-livres">Les livres <span class="compteur">${livres.length}</span></h2>
      <div class="filtres" role="group" aria-label="Filtrer les livres">
        ${filtres.map((f, i) => html`<button class="filtre" type="button" data-filtre="${f.id}" aria-pressed="${i === 0}">${f.label}</button>`)}
      </div>
    </div>
    <ul class="grille-livres" data-livres>
      ${livres.map((l) => {
        const cats = filtres.filter((f) => f.motsCles.some((m) => l.role.toLowerCase().includes(m.toLowerCase()))).map((f) => f.id);
        return html`<li class="livre" data-cats="${cats.join(' ')}">
          <div class="livre__couv">${img(r, 'livres/' + l.image, `Couverture de ${l.titre}`)}</div>
          <h3>${l.titre}</h3>
          ${l.auteurs ? `<p class="livre__auteurs">${l.auteurs}</p>` : ''}
          ${l.note ? `<p class="livre__note">${ill('i-etoile')}${l.note}</p>` : ''}
          <p class="livre__role">${l.role}</p>
        </li>`;
      })}
    </ul>
    <p class="aucun" hidden>Aucun livre dans cette catégorie pour le moment.</p>
  </div>
</section>
<section class="section section--creme-fonce" aria-labelledby="titre-mais-aussi">
  ${vague('vague--haut')}
  <div class="conteneur">
    <div class="section__tete section__tete--centre">
      <p class="surtitre">Mais aussi…</p>
      <h2 id="titre-mais-aussi">Articles, traduction, conférence</h2>
      <p>En plus de mon activité d'éditrice, il m'arrive d'écrire des articles ou de participer à des événements en lien avec la mythologie, l'histoire ou encore le monde culturel italien !</p>
    </div>
    <div class="grille-mais-aussi">
      ${maisAussi.map(
        (m) => html`<article class="carte carte--creme mais-aussi">
          <div class="mais-aussi__image">${img(r, 'divers/' + m.image, '')}</div>
          <p class="pastille">${m.type}</p>
          <h3>${m.titre}</h3>
          <p>${m.texte}</p>
        </article>`
      )}
    </div>
  </div>
  ${vague('vague--bas')}
</section>
${appel(r, { titre: 'Et si le prochain, c’était le vôtre ?', bouton: 'Parlons de votre projet' })}`,
};

// ─────────────────────────────────────────── Recherches ───────────────────────────────────────────

const pageRecherches = {
  chemin: 'recherches/',
  actif: 'recherches',
  titre: 'Mes recherches',
  description: 'Articles de Chloé Scozzaro sur les mythes et les monstres : Méduse, sirènes, monstres mythologiques, réécritures de mythes et Moyen Âge.',
  classe: 'recherches',
  corps: ({ r }) => {
    const [une, ...autresArticles] = articles;
    return html`
<section class="hero-recherches">
  <div class="conteneur hero-recherches__grille">
    <div>
      <p class="surtitre">Mes recherches</p>
      <h1>Mythes, monstres <span>&amp; réécritures</span></h1>
      <p class="tete-page__intro">Depuis mon mémoire de recherche sur la réhabilitation du monstre mythologique grec dans le récit jeunesse contemporain, je n'ai jamais cessé de creuser. Méduse, le Minotaure, Chiron, les sirènes… Leur histoire et la manière dont on les représente ont bien changé : je vous raconte comment.</p>
      <a class="btn btn--vert btn--grand" href="#articles">Lire les articles</a>
    </div>
    <div class="hero-recherches__visuel" aria-hidden="true">
      <span class="hero__rond hero__rond--1"></span><span class="hero__rond hero__rond--3"></span>
      ${ill('i-meduse', 'hero__meduse')}
      ${ill('i-serpent', 'hero-recherches__serpent')}
      ${ill('i-etoile', 'hero__etoile')}
    </div>
  </div>
  ${vague('vague--bas vague--creme')}
</section>
<section class="section" id="articles" aria-labelledby="titre-une">
  <div class="conteneur">
    <h2 id="titre-une" class="visuellement-cache">À la une</h2>
    ${carteArticle(une, r, { grande: true })}
    <div class="grille-articles grille-articles--page">${autresArticles.map((a) => carteArticle(a, r))}</div>
  </div>
</section>
<section class="section section--vert" aria-labelledby="titre-memoire">
  ${vague('vague--haut')}
  <div class="conteneur bloc-memoire">
    <div class="bloc-memoire__image">${img(r, 'divers/memoire.webp', 'Page de garde du mémoire « La réhabilitation du monstre mythologique grec dans le récit jeunesse contemporain »')}</div>
    <div>
      <p class="surtitre">À l'origine</p>
      <h2 id="titre-memoire">Le mémoire de recherche</h2>
      <p>${maisAussi[3].texte}</p>
      <p>Ce travail m'a donné de solides bases, que je complète depuis en dévorant thèses et travaux de médiévistes et d'historien·nes, jusqu'à prendre la parole en conférence, en Italie et en italien !</p>
      <a class="btn btn--violet" href="${r}masterclass-et-rencontres/">Mes conférences</a>
    </div>
  </div>
  ${vague('vague--bas')}
</section>
<section class="section insta-contact">
  <div class="conteneur">
    <div class="carte carte--rose-clair bloc-insta bloc-insta--large">
      ${ill('i-serpent', 'bloc__ill')}
      <div>
        <h2>Encore plus de mythes sur Instagram</h2>
        <p>Carrousels sur les monstres, les peintres symbolistes ou les réécritures mythologiques : rendez-vous sur <strong>${site.instagram.pseudo}</strong>.</p>
      </div>
      <a class="btn btn--violet" href="${site.instagram.url}" rel="noopener">Suivre ${site.instagram.pseudo}</a>
    </div>
  </div>
</section>`;
  },
};

const lier = (t) => esc(t).replace(/(https?:\/\/[^\s<]+[^\s<.,;)\]])/g, '<a href="$1" rel="noopener">$1</a>');

const pagesArticles = articles.map((a) => ({
  chemin: `recherches/${a.slug}/`,
  actif: 'recherches',
  titre: a.titre,
  description: court(a.resume, 155),
  classe: 'page-article',
  corps: ({ r }) => html`
<article class="article">
  <header class="article__tete">
    <div class="conteneur conteneur--article">
      <p><a class="lien-retour" href="${r}recherches/">Mes recherches</a></p>
      <p class="surtitre">Article · ${a.minutes} min de lecture</p>
      <h1>${esc(a.titre)}</h1>
      ${a.chapeau ? `<p class="article__chapeau">${esc(a.chapeau)}</p>` : ''}
      <p class="article__auteur">${ill('i-plume')}Par ${site.personne}</p>
    </div>
  </header>
  <figure class="article__couverture conteneur conteneur--article">
    <div class="arche arche--grande">${img(r, 'articles/' + a.couverture.src, a.couverture.alt, { eager: true })}</div>
    ${a.couverture.alt ? `<figcaption>${esc(a.couverture.alt)}</figcaption>` : ''}
  </figure>
  <div class="article__corps conteneur conteneur--article">
    ${a.corps.map((b) =>
      b.t === 'h'
        ? `<h2>${esc(b.text)}</h2>`
        : b.t === 'img'
          ? `<figure class="article__figure">${img(r, 'articles/' + b.src, b.alt)}${b.alt ? `<figcaption>${esc(b.alt)}</figcaption>` : ''}</figure>`
          : b.t === 'li'
            ? `<p class="article__puce">${esc(b.text)}</p>`
            : b.t === 'citation'
              ? citation(b)
              : b.t === 'instagram'
                ? carteInstagram(b, r)
                : `<p>${esc(b.text)}</p>`
    )}
    ${a.sources.length
      ? html`<details class="sources"><summary>Sources (${a.sources.length})</summary><ul>${a.sources.map((s) => `<li>${lier(s)}</li>`)}</ul></details>`
      : ''}
  </div>
</article>
<section class="section section--creme-fonce" aria-labelledby="titre-a-lire">
  ${vague('vague--haut')}
  <div class="conteneur">
    <div class="section__tete section__tete--centre"><p class="surtitre">Continuer la lecture</p><h2 id="titre-a-lire">À lire aussi</h2></div>
    <div class="grille-articles grille-articles--3">${articles.filter((x) => x.slug !== a.slug).slice(0, 3).map((x) => carteArticle(x, r))}</div>
  </div>
  ${vague('vague--bas')}
</section>`,
}));

// ─────────────────────────────────────────── Contact ───────────────────────────────────────────

const pageContact = {
  chemin: 'contact/',
  actif: 'contact',
  titre: 'Contact',
  description: `Contacter ${site.personne}, ${site.metier} : demande de devis, question sur une prestation, proposition de collaboration.`,
  corps: ({ r }) => html`
${teteDePage({ surtitre: 'Contact', titre: 'Écris-moi !', intro: "Un manuscrit qui attend son heure, un projet BD qui démarre, une collection à suivre ou une simple question : je vous réponds avec plaisir.", icone: 'i-lettre', couleur: 'vert' })}
<section class="section">
  <div class="conteneur contact-grille">
    <form class="formulaire carte carte--creme" data-formulaire-mail="${site.email}" novalidate>
      <h2>Votre message</h2>
      <div class="champs-2">
        <p class="champ"><label for="prenom">Prénom <span aria-hidden="true">*</span></label><input id="prenom" name="prenom" autocomplete="given-name" required></p>
        <p class="champ"><label for="nom">Nom</label><input id="nom" name="nom" autocomplete="family-name"></p>
      </div>
      <p class="champ"><label for="email">E-mail <span aria-hidden="true">*</span></label><input id="email" name="email" type="email" autocomplete="email" required></p>
      <fieldset class="champ">
        <legend>Vous êtes…</legend>
        <div class="choix">
          ${['Auteurice', "Maison d'édition", 'Agence', 'Autre'].map((v, i) => html`<label class="choix__item"><input type="radio" name="profil" value="${v}"${i === 0 ? ' checked' : ''}><span>${v}</span></label>`)}
        </div>
      </fieldset>
      <p class="champ">
        <label for="prestation">Prestation qui vous intéresse</label>
        <select id="prestation" name="prestation">
          <option value="">Je ne sais pas encore</option>
          ${auteurices.map((p) => `<option>${p.titre}</option>`)}
          <option>Services aux maisons d'édition</option>
          <option>Masterclass ou rencontre</option>
          <option>Partenariat</option>
          <option>Autre</option>
        </select>
      </p>
      <p class="champ champ--case"><label><input type="checkbox" name="solidaire" id="solidaire"><span>Je souhaite bénéficier du <a href="${r}prestations/tarif-solidaire/">tarif solidaire</a> (étudiant·e, chômage, RSA)</span></label></p>
      <p class="champ"><label for="message">Message <span aria-hidden="true">*</span></label><textarea id="message" name="message" rows="7" required placeholder="Parlez-moi de votre projet : genre, nombre de signes ou de planches, délais…"></textarea></p>
      <p class="formulaire__erreur" role="alert" hidden></p>
      <button class="btn btn--violet btn--grand" type="submit">Préparer mon e-mail</button>
      <p class="formulaire__note">Le bouton ouvre votre messagerie avec votre message prêt à partir : rien n'est enregistré sur ce site. * Champs obligatoires.</p>
    </form>
    <aside class="contact-infos">
      <div class="carte carte--violet">
        <h2>En direct</h2>
        <p class="contact-infos__mail"><a href="mailto:${site.email}">${site.email}</a></p>
        <button class="btn btn--creme btn--petit" type="button" data-copier="${site.email}">Copier l'adresse</button>
      </div>
      <div class="carte carte--rose-clair">
        <h2>Sur les réseaux</h2>
        <ul class="reseaux">
          <li><a href="${site.instagram.url}" rel="noopener">${ill('i-oeil')}Instagram ${site.instagram.pseudo}</a></li>
          <li><a href="${site.linkedin}" rel="noopener">${ill('i-livre')}LinkedIn</a></li>
        </ul>
      </div>
      <figure class="contact-infos__photo">${img(r, 'divers/chloe-jardin.webp', 'Chloé Scozzaro')}</figure>
    </aside>
  </div>
</section>`,
};

// ─────────────────────────────────────────── Mentions légales & 404 ───────────────────────────────────────────

const pageMentions = {
  chemin: 'mentions-legales/',
  titre: 'Mentions légales',
  description: 'Mentions légales du site La Croisée des mythes édition.',
  corps: () => html`
<section class="section texte-legal">
  <div class="conteneur conteneur--article">
    <h1>Mentions légales</h1>
    <h2>Éditrice du site</h2>
    <p>${site.nom}<br>${site.personne}, ${site.metier}<br>
    <!-- TODO : compléter les informations ci-dessous -->
    Statut : <span class="a-definir">à compléter (ex. : entrepreneuse individuelle)</span><br>
    SIRET : <span class="a-definir">à compléter</span><br>
    Adresse : <span class="a-definir">à compléter</span><br>
    Contact : <a href="mailto:${site.email}">${site.email}</a></p>
    <p>Directrice de la publication : ${site.personne}.</p>
    <h2>Hébergement</h2>
    <p>GitHub Pages, service fourni par GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis.</p>
    <h2>Données personnelles</h2>
    <p>Ce site ne collecte aucune donnée personnelle. Le formulaire de contact n'envoie rien à un serveur : il prépare un e-mail dans votre propre messagerie, que vous restez libre d'envoyer ou non. Les informations que vous transmettez par e-mail servent uniquement à répondre à votre demande.</p>
    <h2>Cookies</h2>
    <p>Ce site n'utilise aucun cookie et aucun outil de mesure d'audience. Les polices de caractères sont hébergées sur le site lui-même.</p>
    <h2>Propriété intellectuelle</h2>
    <p>Le logo, les textes et les illustrations de ce site sont la propriété de ${site.nom}, sauf mention contraire. Les couvertures de livres restent la propriété de leurs éditeurs et ayants droit respectifs. Les œuvres d'art reproduites dans les articles sont créditées en légende.</p>
  </div>
</section>`,
};

const page404 = {
  chemin: '',
  fichier: '404.html',
  titre: 'Page introuvable',
  description: 'Cette page est introuvable.',
  absolu: true,
  corps: () => html`
<section class="section page-404">
  <div class="conteneur centre">
    ${ill('i-labyrinthe', 'ill--geante')}
    <h1>Perdu·e dans le labyrinthe ?</h1>
    <p>Même le Minotaure ne retrouve pas cette page. Elle a peut-être changé d'adresse avec la nouvelle version du site.</p>
    <p><a class="btn btn--violet btn--grand" href="${site.url}">Retour à l'accueil</a></p>
  </div>
</section>`,
};

export const pages = [accueil, pageAuteurices, pageMaisons, pageSolidaire, pageRencontres, pagePartenaires, pagePortfolio, pageRecherches, ...pagesArticles, pageContact, pageMentions, page404];
