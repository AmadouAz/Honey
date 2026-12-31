export type Pack = { id: string; titre: string; detail: string; emoji: string; nouveau?: boolean; jouees: number; cartes: { question: string; reponses: [string, string] }[] };

// Contenu de démonstration : à remplacer par le serveur.
export const PACKS: Pack[] = [
  {
    id: 'entre-nous', titre: 'Entre nous', detail: 'Vos goûts, vos manies', emoji: '💬', jouees: 4,
    cartes: [
      { question: 'Tu préfères un dîner en tête-à-tête ou une sortie improvisée ?', reponses: ['Dîner à deux', 'Sortie improvisée'] },
      { question: 'Plutôt mer ou montagne pour nos prochaines vacances ?', reponses: ['La mer', 'La montagne'] },
      { question: 'Un film à la maison ou une soirée dehors ?', reponses: ['Film à la maison', 'Soirée dehors'] },
      { question: 'Plutôt matin ou soir pour se dire l’essentiel ?', reponses: ['Le matin', 'Le soir'] },
    ],
  },
  {
    id: 'souvenirs', titre: 'Souvenirs', detail: 'Ce qu’on a vécu', emoji: '📅', jouees: 0,
    cartes: [
      { question: 'Notre premier rendez-vous : plutôt gêné ou à l’aise ?', reponses: ['Gêné', 'À l’aise'] },
      { question: 'Notre meilleur souvenir : une sortie ou une soirée à la maison ?', reponses: ['Une sortie', 'Une soirée à la maison'] },
    ],
  },
  {
    id: 'reves', titre: 'Rêves & projets', detail: 'Demain, à deux', emoji: '✈️', nouveau: true, jouees: 0,
    cartes: [
      { question: 'Dans dix ans : une maison à la campagne ou un appartement en ville ?', reponses: ['À la campagne', 'En ville'] },
      { question: 'Un grand voyage ou plein de petites escapades ?', reponses: ['Un grand voyage', 'Des escapades'] },
    ],
  },
  {
    id: 'folies', titre: 'Folies', detail: 'Pour rire, sans filtre', emoji: '😜', jouees: 0,
    cartes: [
      { question: 'Tu chantes plutôt sous la douche ou en voiture ?', reponses: ['Sous la douche', 'En voiture'] },
      { question: 'Qui s’endort le premier devant un film ?', reponses: ['Moi', 'Mon amour'] },
    ],
  },
  {
    id: 'voyages', titre: 'Voyages', detail: 'Où partir, comment', emoji: '📷', jouees: 0,
    cartes: [
      { question: 'Un road trip ou un séjour tout compris ?', reponses: ['Road trip', 'Tout compris'] },
      { question: 'Un week-end en train ou en voiture ?', reponses: ['En train', 'En voiture'] },
    ],
  },
];
