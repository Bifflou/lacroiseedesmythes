# La Croisée des mythes édition

Site de Chloé Scozzaro, éditrice freelance (jeunesse, young adult, BD).
Site statique, sans dépendance : HTML, CSS et JavaScript générés par un petit script Node.

En ligne : https://bifflou.github.io/lacroiseedesmythes/

## Modifier le contenu

Tous les textes sont dans `src/data/` :

| Fichier | Contenu |
| --- | --- |
| `site.mjs` | Coordonnées (e-mail, Instagram, LinkedIn) et menu |
| `actus.mjs` | Les actualités du carrousel de l'accueil |
| `prestations.mjs` | Prestations, tarifs, **tarifs solidaires** (à remplir : `null` = « à définir »), services aux maisons d'édition, logos des maisons |
| `livres.mjs` | Portfolio (`accueil: true` = affiché dans la mosaïque de l'accueil) et « Mais aussi… » |
| `autres.mjs` | Présentation, **témoignages** (`texte: null` = carte « à venir »), partenaires, masterclass & rencontres |
| `articles.json` | Les articles de « Mes recherches » (repris de l'ancien site). Chaque bloc du corps a un type `t` : `p` (paragraphe), `h` (intertitre), `img`, `li` (puce), `citation` (avec `auteur` facultatif) ou `instagram` (carte vers une publication : `url`, `image`, `titre`, `text`) |

Les images sont dans `src/assets/img/` (couvertures dans `livres/`, au format `.webp` ou `.jpg`).
Les illustrations « en fil » du bandeau sont dessinées en SVG dans `src/partials/illustrations.svg`.

## Générer et prévisualiser

Il faut [Node.js](https://nodejs.org) (version 18 ou plus).

```
node build.mjs     # génère le site dans docs/
node serve.mjs     # aperçu sur http://localhost:8080/lacroiseedesmythes/
```

Puis commiter `src/` **et** `docs/` : GitHub Pages publie le dossier `docs/` de la branche `main`.

## Reste à compléter

- Tarifs solidaires (`src/data/prestations.mjs`)
- Témoignages d'auteurices (`src/data/autres.mjs`)
- Présentation et lien de Vita Nuova (`src/data/autres.mjs`)
- Nom de la maison d'édition au logo « M » (`src/data/prestations.mjs`)
- Mentions légales : statut, SIRET, adresse (`src/pages.mjs`, page « Mentions légales »)
- Textes de la page « Masterclass & rencontres » à relire (`src/data/autres.mjs`)
