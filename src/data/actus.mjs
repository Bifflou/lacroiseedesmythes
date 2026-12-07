// Actualités affichées dans le carrousel de la page d'accueil (de la plus récente à la plus ancienne).
// couleur : 'violet' | 'vert' | 'rose' | 'creme'   —   icone : un des dessins de src/partials/illustrations.svg

export const actus = [
  {
    date: 'Décembre 2026',
    titre: 'Le site fait peau neuve !',
    texte:
      'Nouvelles couleurs, nouvelles rubriques, mêmes passions : bienvenue sur le nouveau site de La Croisée des mythes. Bonne visite !',
    lien: null,
    couleur: 'violet',
    icone: 'i-etoile',
  },
  {
    date: 'Décembre 2026',
    titre: 'Mise en place du tarif solidaire',
    texte:
      "Étudiant·es, personnes au chômage ou au RSA : toutes les prestations auteurices sont désormais proposées à un tarif solidaire.",
    lien: { label: 'Découvrir le tarif solidaire', url: 'prestations/tarif-solidaire/' },
    couleur: 'vert',
    icone: 'i-plume',
  },
  {
    date: 'Décembre 2026',
    titre: 'Nouveau partenariat avec Vita Nuova',
    texte: "La Croisée des mythes s'associe à Vita Nuova. On vous en dit plus très vite !",
    lien: { label: 'Voir les partenaires', url: 'partenaires/' },
    couleur: 'rose',
    icone: 'i-laurier',
  },
];
