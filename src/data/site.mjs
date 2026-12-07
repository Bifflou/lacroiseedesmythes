// Identité du site, coordonnées et menu.
// Les liens du menu sont relatifs à la racine du site (sans « / » au début).

export const site = {
  nom: 'La Croisée des mythes édition',
  personne: 'Chloé Scozzaro',
  metier: 'éditrice freelance',
  accroche:
    'Suivi éditorial, bêta-lecture, relecture historique, fiche de lecture de livres jeunesse et young adult et de bandes dessinées',
  // Adresse publique du site (sert aux balises de partage) ; à changer si un nom de domaine est acheté.
  url: 'https://bifflou.github.io/lacroiseedesmythes/',
  email: 'chloe.scozzaro.pro@gmail.com',
  instagram: { pseudo: '@lacroiseedesmythes', url: 'https://www.instagram.com/lacroiseedesmythes' },
  linkedin: 'https://www.linkedin.com/in/chlo%C3%A9-scozzaro-7097431b2/',
};

export const menu = [
  {
    id: 'prestations',
    label: 'Prestations',
    enfants: [
      { label: 'Auteurices', lien: 'prestations/auteurices/', icone: 'i-plume', note: 'Roman, album, BD' },
      { label: "Maisons d'édition", lien: 'prestations/maisons-d-edition/', icone: 'i-livre', note: 'Suivi, lecture, édition' },
      { label: 'Tarif solidaire', lien: 'prestations/tarif-solidaire/', icone: 'i-etoile', note: 'Étudiant·es, chômage, RSA' },
    ],
  },
  { id: 'rencontres', label: 'Masterclass & rencontres', lien: 'masterclass-et-rencontres/' },
  { id: 'partenaires', label: 'Partenaires', lien: 'partenaires/' },
  { id: 'portfolio', label: 'Portfolio', lien: 'portfolio/' },
  { id: 'recherches', label: 'Mes recherches', lien: 'recherches/' },
  { id: 'contact', label: 'Contact', lien: 'contact/', bouton: true },
];
