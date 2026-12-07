// Portfolio : livres sur lesquels Chloé a travaillé.
// image : fichier dans src/assets/img/livres/  —  accueil : true pour l'afficher dans la mosaïque de la page d'accueil.
// Pour ajouter un livre : copier une ligne, changer les infos et déposer la couverture (format .webp ou .jpg) dans le dossier.

export const livres = [
  { titre: 'Moons and Sun', auteurs: 'Adélina Lauruol', role: 'Bêta-lecture', image: 'livre-01.webp', accueil: true },
  { titre: 'Contrer les brumes', auteurs: 'Léa Muna', role: 'Lectrice, membre du comité de lecture Scrineo', image: 'livre-02.webp', accueil: true },
  { titre: 'La Mémoire des chimères', auteurs: 'Céline Chevet', role: 'Lectrice, membre du comité de lecture Scrineo', image: 'livre-03.webp', accueil: true },
  { titre: "Le Jardin d'Emily", auteurs: 'Lydia Corry', role: 'Suivi éditorial', image: 'livre-04.webp', accueil: true },
  { titre: 'Ilenter', auteurs: 'Anne Loyer, Moon Li, Claudia Razzoli', role: 'Suivi éditorial', image: 'livre-05.webp', accueil: true },
  { titre: 'Le Dernier été', auteurs: 'Andi Porretta, Delphine Chaudeaux', role: 'Suivi éditorial', image: 'livre-06.webp', accueil: true },
  { titre: 'Orgueil et préjugés', auteurs: 'Claudia Kühn, Jane Austen, Tara Spruit', role: 'Suivi éditorial', image: 'livre-07.webp', accueil: true },
  { titre: 'Adorable démone, tome 2', auteurs: 'Michelle Lam, Lauren Wheeler', role: 'Suivi éditorial', image: 'livre-08.webp', accueil: true },
  { titre: 'Adorable démone, tome 1', auteurs: 'Michelle Lam, Lauren Wheeler', role: 'Assistanat éditorial', image: 'livre-09.webp', accueil: false },
  { titre: 'Fais un vœu', auteurs: 'Jeff Victor', role: 'Suivi éditorial', image: 'livre-10.webp', accueil: true },
  { titre: 'Le Phare', auteurs: 'Valentin Maréchal', role: 'Assistanat éditorial', image: 'livre-11.webp', accueil: true },
  { titre: 'Retour à Tomioka', auteurs: 'Laurent Galandon, Michael Crouzat', note: 'Lauréat du Fauve Jeunesse 2025', role: 'Assistanat éditorial', image: 'livre-12.webp', accueil: true },
  { titre: "À tous les garçons que j'ai aimés", auteurs: 'Jenny Han, Véronique Grisseaux, Li Lu, Akimaro', role: 'Assistanat éditorial', image: 'livre-13.webp', accueil: true },
  { titre: "Trompe-l'œil", auteurs: 'Damien Martinière, Paul Bona', role: 'Assistanat éditorial', image: 'livre-14.webp', accueil: true },
  { titre: 'Les Enfants Sabletemps', auteurs: 'Alexandre Arlène, Charlie Lau, Alessandra Marsili', role: 'Assistanat éditorial', image: 'livre-15.webp', accueil: true },
  { titre: "Pour l'amour de Monna Lisa", auteurs: 'Marco Rizzo, Lelio Bonaccorso', role: 'Assistanat éditorial', image: 'livre-16.webp', accueil: true },
  { titre: "Le Jour d'avant", auteurs: 'Romain Dutter, Sorj Chalandon, Simon Géliot', role: 'Assistanat éditorial', image: 'livre-17.webp', accueil: true },
  { titre: 'Les Âmes fendues', auteurs: 'Xavier Betaucourt, Jean-Luc Loyer', role: 'Assistanat éditorial', image: 'livre-18.webp', accueil: true },
  { titre: "J'ai vécu le débarquement (nouvelle édition)", auteurs: '', role: "Assistanat d'édition", image: 'livre-19.webp', accueil: false },
  { titre: "C'est quoi la différence entre genre et sexe ?", auteurs: 'Odile Amblard, Serge Hefez, Lucy Macaroni', role: 'Assistanat éditorial', image: 'livre-20.webp', accueil: true },
  { titre: 'Stop à la surconsommation', auteurs: 'Emmanuelle Vibert, Dume', role: "Assistanat d'édition", image: 'livre-21.webp', accueil: true },
  { titre: "Mes cartes mentales – L'histoire de France", auteurs: 'Elisabeth de Lambilly, Gabrielle Berger, Béatrice Veillon', role: 'Assistanat éditorial', image: 'livre-22.webp', accueil: false },
  { titre: 'Missions à tous les étages, tome 3', auteurs: 'Paul Martin, Erwann Surcouf, Mokë, Léa German', role: 'Assistanat éditorial', image: 'livre-23.webp', accueil: true },
  { titre: "100 % Activités : L'Égypte des pharaons", auteurs: '', role: "Assistanat d'édition", image: 'livre-24.webp', accueil: false },
  { titre: 'Les Inventions géniales de Léonard de Vinci', auteurs: 'Davide Morosinotto, Christian Hill', role: 'Assistanat éditorial', image: 'livre-25.webp', accueil: true },
  { titre: "L'Incroyable destin de la Joconde", auteurs: 'Anna Maria Riccobono, Elisabeth de Lambilly', role: "Assistanat d'édition", image: 'livre-26.webp', accueil: false },
  { titre: "L'Incroyable destin de Nikola Tesla", auteurs: 'Baptiste Massa, Annie Carbonneau, Nancy Pena', role: "Assistanat d'édition", image: 'livre-27.webp', accueil: true },
  { titre: 'Le Cerveau pas bête', auteurs: 'Albert Moukheiber, Raphaël Martin, Pascal Lemaître', role: "Assistanat d'édition", image: 'livre-28.webp', accueil: true },
  { titre: "Passion danse, l'encyclo", auteurs: '', role: "Assistanat d'édition", image: 'livre-29.webp', accueil: false },
  { titre: 'Mon encyclopédie à déplier : Tout sur le sport', auteurs: '', role: "Assistanat d'édition", image: 'livre-30.webp', accueil: false },
  { titre: 'Passion astronomie (nouvelle édition)', auteurs: '', role: "Assistanat d'édition", image: 'livre-31.webp', accueil: false },
  { titre: "Le Petit livre pour comprendre l'hypersensibilité", auteurs: 'Nadège Larcher, Anjuna Boutan', role: "Assistanat d'édition", image: 'livre-32.webp', accueil: false },
  { titre: 'Mon cahier philo', auteurs: '', role: "Assistanat d'édition", image: 'livre-33.webp', accueil: false },
  { titre: 'Elles étaient peintres', auteurs: 'Martine Lacas', role: 'Assistanat éditorial et iconographique', image: 'livre-34.webp', accueil: false },
  { titre: "Blanc. Histoire d'une couleur", auteurs: 'Michel Pastoureau', role: "Assistanat d'édition", image: 'livre-35.webp', accueil: false },
  { titre: 'Une histoire des lointains', auteurs: 'Georges Vigarello', role: "Assistanat d'édition", image: 'livre-36.webp', accueil: false },
  { titre: 'Guacamole Vaudou', auteurs: 'Fabcaro, Éric Judor', role: 'Assistanat polyvalent', image: 'livre-37.webp', accueil: false },
  { titre: 'Simone Veil. La Cause des femmes et des enfants', auteurs: 'Dominique Missika', role: "Assistanat d'édition", image: 'livre-38.webp', accueil: false },
  { titre: "Contes des sages qui s'enivrent", auteurs: 'Jean-Jacques Fdida', role: "Assistanat d'édition", image: 'livre-39.webp', accueil: false },
  { titre: 'Pasolini par Pasolini', auteurs: 'Pier Paolo Pasolini, Jon Halliday', role: "Assistanat d'édition", image: 'livre-40.webp', accueil: false },
  { titre: "L'Affaire Tartuffe. Molière interdit", auteurs: 'Catherine Mory, Philippe Bercovici', role: "Assistanat d'édition (dernières semaines avant BAT)", image: 'livre-41.webp', accueil: false },
];

// Catégories du filtre du portfolio : un livre entre dans une catégorie si son rôle contient un des mots-clés.
export const filtres = [
  { id: 'tous', label: 'Tous les livres', motsCles: [] },
  { id: 'suivi', label: 'Suivi éditorial', motsCles: ['Suivi'] },
  { id: 'assistanat', label: 'Assistanat', motsCles: ['Assistanat'] },
  { id: 'lecture', label: 'Lecture & comités', motsCles: ['Bêta', 'comité', 'Lectrice'] },
];

// « Mais aussi… » : autres travaux (images dans src/assets/img/divers/)
export const maisAussi = [
  {
    titre: 'Revue Ex Nihilo n°10',
    texte: "Rédaction de deux articles dans la dixième édition de la revue littéraire universitaire Ex Nihilo : un portrait de l'éditeur Feltrinelli et une présentation de l'Associazione Italiana Editori (AIE).",
    image: 'ex-nihilo.webp',
    type: 'Articles',
  },
  {
    titre: "L'Essoufflement avant la quiétude",
    texte: "Traduction de l'italien vers le français du court-métrage L'Affanno prima della quiete de Salvatore Iemmino Pellegrino.",
    image: 'essoufflement.webp',
    type: 'Traduction',
  },
  {
    titre: 'Dames, mythes et merveilles',
    texte: "Conférence en italien sur la place des femmes dans la société du Moyen Âge, aux côtés de la médiéviste Maria Francesca Loffredo : une heure sur les figures féminines issues des mythes et leurs représentations.",
    image: 'conference-medioevo.webp',
    type: 'Conférence',
  },
  {
    titre: 'La réhabilitation du monstre mythologique grec dans le récit jeunesse contemporain',
    texte: 'Mémoire de recherche consacré à trois monstres en particulier : Méduse, le Minotaure et Chiron. Tous trois sont considérés comme des monstres, aussi bien durant l’Antiquité qu’aujourd’hui ; pourtant, leur histoire et la manière dont ils sont représentés ont changé.',
    image: 'memoire.webp',
    type: 'Mémoire de recherche',
  },
];
