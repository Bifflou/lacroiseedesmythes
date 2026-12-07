// Présentation, témoignages, partenaires, masterclass & rencontres.

export const presentation = {
  titre: "Moi, c'est Chloé Scozzaro !",
  photo: 'chloe-jardin.webp',
  photoAlt: 'Chloé Scozzaro, souriante, un livre dans les bras, sous de grands arbres',
  paragraphes: [
    "Diplômée du master Ingénierie éditoriale et communication de CY Cergy université, j'ai travaillé trois ans en maison d'édition dans le secteur du livre illustré, plus précisément jeunesse et BD, avant de créer La Croisée des mythes.",
    "Passionnée par l'édition jeunesse et BD, j'ai également une appétence pour la mythologie grecque, l'histoire et la culture italienne !",
    "En 2024, avec les éditrices Adélina Lauruol et Mathilde Gaudant, j'ai cofondé le prix Rébellion : un jeune prix littéraire à destination des manuscrits de littérature adolescente et young adult refusés en maison d'édition.",
  ],
};

// Retours d'expérience d'auteurices (carrousel de l'accueil).
// Tant que « texte » vaut null, une carte « à venir » s'affiche à la place.
export const temoignages = [
  { texte: null, nom: null, projet: null },
  { texte: null, nom: null, projet: null },
  { texte: null, nom: null, projet: null },
];

export const partenaires = [
  {
    nom: 'Marine Auribault',
    metier: 'Graphiste freelance',
    image: 'marine-visuel.webp',
    lien: 'https://marineauribault.framer.website/',
    couleur: 'vert',
    paragraphes: [
      "Marine a le pixel dans le sang et les idées qui débordent. Quelque part entre l'artiste passionnée, des idées plein la tête, et la park ranger australienne qui nourrit des kangourous, elle a développé un sens du détail et une créativité qu'on ne fabrique pas en agence.",
      "Résultat : des visuels qui claquent, une réactivité qui fait peur, et l'art de donner exactement la forme qu'on cherche à ce qu'on n'arrive pas encore à exprimer.",
      'Couvertures, identités visuelles, print, digital : elle fait tout ça bien, vite, et avec le sourire. Si vous avez un projet en autoédition, elle a déjà envie de le sublimer.',
    ],
  },
  {
    // TODO : compléter la présentation de Vita Nuova (texte, lien, image éventuelle)
    nom: 'Vita Nuova',
    metier: 'Nouveau partenariat',
    image: null,
    lien: null,
    couleur: 'rose',
    paragraphes: ['Un tout nouveau partenariat, présenté très bientôt ici. Restez dans les parages !'],
  },
];

export const rencontres = {
  intro:
    "Conférences, masterclass, rencontres en classe, en bibliothèque ou en festival : j'aime partager ce que je sais des mythes, de l'histoire et des coulisses de l'édition jeunesse et BD.",
  formats: [
    {
      titre: 'Conférences',
      icone: 'i-meduse',
      couleur: 'violet',
      texte: 'Mythologie grecque, monstres mythologiques, réception des mythes au Moyen Âge et à la Renaissance : des sujets que je défends en français comme en italien.',
    },
    {
      titre: 'Masterclass',
      icone: 'i-plume',
      couleur: 'vert',
      texte: "Les métiers de l'édition, le parcours d'un manuscrit, construire son dossier de soumission : des ateliers concrets pour les auteurices en devenir.",
    },
    {
      titre: 'Rencontres',
      icone: 'i-bulle',
      couleur: 'rose',
      texte: 'Écoles, médiathèques, librairies, salons : parlons réécritures de mythes, littérature jeunesse et young adult.',
    },
  ],
  // Interventions passées (image dans src/assets/img/divers/)
  passees: [
    {
      titre: 'Dames, mythes et merveilles',
      quand: '7 décembre 2024',
      ou: 'Medioevo in villa, Villa Comunale, Nocera Inferiore (Italie)',
      texte: "Conférence en italien sur la place des figures féminines issues des mythes dans la société médiévale et sur leurs représentations, aux côtés de la médiéviste Maria Francesca Loffredo.",
      image: 'conference-medioevo.webp',
    },
  ],
};
