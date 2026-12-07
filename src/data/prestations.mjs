// Prestations et tarifs.
//
// TARIF SOLIDAIRE : pour chaque prestation auteurice, remplir « solidaire » avec les prix
// (même structure que « tarifs »). Tant qu'un prix vaut null, le site affiche « à définir ».

const AD = null; // « à définir »

export const auteurices = [
  {
    id: 'fiche-de-lecture',
    titre: 'Fiche de lecture',
    icone: 'i-livre',
    couleur: 'vert',
    resume: 'Un bilan complet des forces et faiblesses de ton texte, et des pistes pour l’améliorer.',
    des: '0,90 € / 1 000 signes',
    description: [
      "Bilan complet de forces et faiblesses de votre texte en évaluant ses différents aspects (intrigues, personnages, univers, qualités narratives, etc.) ainsi que les possibles axes d'amélioration du récit.",
    ],
    tarifs: [{ label: 'Par tranche de 1 000 signes espaces comprises', prix: '0,90 €' }],
    solidaire: [{ label: 'Par tranche de 1 000 signes espaces comprises', prix: AD }],
  },
  {
    id: 'beta-lecture',
    titre: 'Bêta-lecture',
    icone: 'i-plume',
    couleur: 'violet',
    resume: 'Une lecture attentive, des commentaires page par page et un accompagnement dans la réécriture.',
    des: '1,20 € / 1 000 signes',
    description: [
      'Lecture attentive de votre texte, en faisant attention à la construction des personnages, au rythme, à la cohérence de votre intrigue, à la narration et aux dialogues.',
      "Je vous accompagne dans la réécriture de votre manuscrit en vous indiquant les passages à retravailler et en commentant votre PDF page par page pour vous guider le plus précisément possible. Une fiche de lecture sur laquelle figurent les forces et faiblesses de votre manuscrit ainsi que de possibles axes d'amélioration accompagne ces retours.",
    ],
    tarifs: [{ label: 'Par tranche de 1 000 signes espaces comprises', prix: '1,20 €' }],
    solidaire: [{ label: 'Par tranche de 1 000 signes espaces comprises', prix: AD }],
  },
  {
    id: 'relecture-historique',
    titre: 'Relecture historique',
    icone: 'i-colonne',
    couleur: 'rose',
    nouveau: true,
    resume: 'Ton récit se passe dans l’Antiquité ou à la Renaissance ? Je vérifie décor, vocabulaire et chronologie.',
    des: '50 €',
    description: [
      "Contrôle et cohérence d'exactitude historique de votre récit : vérification de la cohérence (décor, vocabulaire, expressions, chronologie, etc.) et des sources historiques, et envoi de quelques ressources historiques (podcasts, articles, etc.) le cas échéant.",
      '<strong>Périodes et sujets de spécialisation :</strong> Antiquité grecque, Rome antique, monstre mythologique, Renaissance italienne, Renaissance française.',
      '<em>N.B. : possibilité d’effectuer une relecture pour le Moyen Âge ; je ne suis néanmoins pas spécialiste de la période et devrai entamer des recherches complémentaires avant toute collaboration.</em>',
    ],
    tarifs: [
      { groupe: 'Nouvelle et album', label: "Jusqu'à 50 000 signes EC", prix: '50 €' },
      { groupe: 'Nouvelle et album', label: 'Au-delà', prix: '60 à 70 €' },
      { groupe: 'Roman et non-fiction', label: "Jusqu'à 200 000 signes EC", prix: '100 €' },
      { groupe: 'Roman et non-fiction', label: 'Entre 200 000 et 300 000 signes EC', prix: '150 €' },
      { groupe: 'Roman et non-fiction', label: "Jusqu'à 400 000 signes EC", prix: '200 €' },
    ],
    solidaire: [
      { groupe: 'Nouvelle et album', label: "Jusqu'à 50 000 signes EC", prix: AD },
      { groupe: 'Nouvelle et album', label: 'Au-delà', prix: AD },
      { groupe: 'Roman et non-fiction', label: "Jusqu'à 200 000 signes EC", prix: AD },
      { groupe: 'Roman et non-fiction', label: 'Entre 200 000 et 300 000 signes EC', prix: AD },
      { groupe: 'Roman et non-fiction', label: "Jusqu'à 400 000 signes EC", prix: AD },
    ],
  },
  {
    id: 'suivi-editorial-bd',
    titre: 'Suivi éditorial BD',
    soustitre: 'Scénario et planches',
    icone: 'i-bulle',
    couleur: 'vert',
    resume: 'Du scénario aux planches colo, je t’accompagne à chaque étape de ton projet BD.',
    des: '200 €',
    description: [
      "Pour votre projet BD, je vous propose un suivi éditorial tout au long du processus de création. Scénario, coupés-dialogues, storyboard, encrages ou encore planches colo : je m'adapte à votre projet et à ses besoins afin de vous aider à lui donner vie.",
      'Deux appels en visio sont inclus dans le forfait pour discuter de votre projet et vous aider le plus possible.',
    ],
    tarifs: [
      { groupe: 'Suivi éditorial du scénario', label: 'Projet de 45 planches', prix: '200 €' },
      { groupe: 'Suivi éditorial du scénario', label: 'Projet de 60 planches', prix: '350 €' },
      { groupe: 'Suivi éditorial du scénario', label: 'Projet plus volumineux', prix: 'sur devis' },
      { groupe: 'Storyboard et planches', label: 'Par planche', prix: '5 €' },
    ],
    solidaire: [
      { groupe: 'Suivi éditorial du scénario', label: 'Projet de 45 planches', prix: AD },
      { groupe: 'Suivi éditorial du scénario', label: 'Projet de 60 planches', prix: AD },
      { groupe: 'Suivi éditorial du scénario', label: 'Projet plus volumineux', prix: 'sur devis' },
      { groupe: 'Storyboard et planches', label: 'Par planche', prix: AD },
    ],
  },
  {
    id: 'forfait-album-bd',
    titre: 'Forfait album & BD',
    icone: 'i-oeil',
    couleur: 'violet',
    resume: 'Ton album ou ta BD est terminé·e ? Bêta-lecture + fiche de lecture réunies dans un forfait.',
    des: '60 €',
    description: [
      "Pour votre projet illustré (album, BD) déjà achevé, je vous propose un forfait incluant une bêta-lecture et une fiche de lecture dans laquelle figurent les forces et faiblesses de votre projet et les axes d'amélioration possibles.",
    ],
    tarifs: [
      { label: 'Projet de moins de 45 pages ou planches', prix: '60 €' },
      { label: 'Par page ou planche supplémentaire', prix: '+ 1 €' },
    ],
    solidaire: [
      { label: 'Projet de moins de 45 pages ou planches', prix: AD },
      { label: 'Par page ou planche supplémentaire', prix: AD },
    ],
  },
  {
    id: 'dossier-de-soumission',
    titre: 'Dossier de soumission',
    icone: 'i-lettre',
    couleur: 'rose',
    resume: 'Pitch, synopsis, note d’intention : on peaufine la vitrine de ton manuscrit avant l’envoi.',
    des: '30 €',
    description: [
      "Le dossier de soumission est la vitrine de votre travail. Afin de mettre toutes les chances de votre côté lorsque vous envoyez votre manuscrit aux maisons d'édition, je vous propose différents forfaits pour vous aider dans votre recherche de publication.",
    ],
    tarifs: [
      { label: 'Correction du pitch (jusqu’à deux allers-retours)', prix: '30 €' },
      { label: 'Correction du synopsis (jusqu’à deux allers-retours)', prix: '150 €' },
      { label: 'Dossier complet : pitch, synopsis, note d’intention, mail éditeur', prix: '220 €' },
    ],
    solidaire: [
      { label: 'Correction du pitch (jusqu’à deux allers-retours)', prix: AD },
      { label: 'Correction du synopsis (jusqu’à deux allers-retours)', prix: AD },
      { label: 'Dossier complet : pitch, synopsis, note d’intention, mail éditeur', prix: AD },
    ],
  },
  {
    id: 'auto-edition',
    titre: "Je souhaite m'auto-publier",
    icone: 'i-crayon',
    couleur: 'creme',
    resume: 'Un accompagnement sur mesure pour ton projet en autoédition.',
    des: 'sur devis',
    description: [
      'Votre roman est unique, vos besoins aussi. Afin de répondre à toutes vos attentes et de respecter votre budget, je vous invite à m’écrire par mail.',
    ],
    tarifs: [{ label: 'Accompagnement personnalisé', prix: 'sur devis' }],
    solidaire: [{ label: 'Accompagnement personnalisé', prix: 'sur devis' }],
  },
];

// Les cases « Si tu écris » de la page d'accueil (identifiants ci-dessus, dans l'ordre d'affichage).
export const offresPhares = ['fiche-de-lecture', 'beta-lecture', 'relecture-historique', 'suivi-editorial-bd', 'forfait-album-bd', 'dossier-de-soumission'];

export const deroulement = [
  { titre: 'Échange préparatoire', texte: 'Échange par mail autour de votre projet, puis envoi du devis. Sa validation s’accompagne du versement d’un acompte de 30 % du prix total.' },
  { titre: 'Réalisation de la mission', texte: 'Je me plonge dans votre texte ou vos planches, avec toute l’attention qu’ils méritent.' },
  { titre: 'Livraison du travail', texte: 'Je vous transmets mes retours. Le paiement des 70 % restants du devis intervient à la livraison.' },
];

export const maisons = {
  intro: [
    "Je propose des services éditoriaux aux maisons d'édition et aux agences. Mes différentes expériences en édition, avant de me lancer en freelance, me permettent de répondre à votre demande, que ce soit pour soulager vos équipes sur un projet, assurer le suivi éditorial d'un titre ou d'une collection, ou lire des manuscrits étrangers.",
    'Je m’adapte à votre production et à vos besoins.',
  ],
  services: [
    { titre: "Suivi éditorial jusqu'au BAT", icone: 'i-livre' },
    { titre: 'Édition de fond / suivi de création', icone: 'i-plume' },
    { titre: 'Relecture historique', detail: 'Antiquité gréco-romaine, Renaissance italienne, Renaissance française', icone: 'i-colonne' },
    { titre: 'Fiche de lecture', detail: 'En français, italien et anglais', icone: 'i-oeil' },
    { titre: 'Réalisation de brief', icone: 'i-crayon' },
    { titre: "Rédaction d'argumentaire et texte de C4", icone: 'i-lettre' },
    { titre: 'Relecture / correction ortho-typographique', icone: 'i-loupe' },
    { titre: 'Veille, recherche de prestataires', detail: 'Graphistes, traducteurices, etc.', icone: 'i-etoile' },
  ],
  // Maisons qui ont déjà fait confiance (logo dans src/assets/img/logos/)
  references: [
    { nom: 'Milan', logo: 'milan.webp', role: 'Éditrice de la collection « Yam Yam » (webtoon)' },
    { nom: 'Bayard Éditions', logo: 'bayard.webp', role: 'Membre du comité de lecture fiction étrangère (livres italophones et anglophones)' },
    { nom: "Éditions de l'Opportun", logo: 'opportun.webp', role: 'Fiche de lecture (italien)' },
    // TODO : indiquer le nom de cette maison (logo « M » de l'ancien site)
    { nom: '', logo: 'maison-m.webp', role: 'Édition de fond / suivi de création' },
    { nom: 'Jungle', logo: 'jungle.webp', role: 'Fiche de lecture (italien)' },
    { nom: 'Scrineo', logo: 'scrineo.webp', role: 'Membre du comité de lecture' },
  ],
};

export const autres =
  "Vous n'êtes ni auteurice ni éditeur, mais recherchez un œil de lynx pour corriger des documents, une plume pour la rédaction d'un article, une lectrice pour des fiches de lecture ou une traductrice de l'italien vers le français pour de courts textes ? Je suis la prestataire qu'il vous faut !";
