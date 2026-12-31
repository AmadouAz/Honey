export type Pack = { id: string; title: string; detail: string; emoji: string; isNew?: boolean; played: number; cards: { question: string; answers: [string, string] }[] };

// Demo content: to be replaced by the server.
export const PACKS: Pack[] = [
  {
    id: 'entre-nous', title: 'Entre nous', detail: 'Vos goûts, vos manies', emoji: '💬', played: 4,
    cards: [
      { question: 'Tu préfères un dîner en tête-à-tête ou une sortie improvisée ?', answers: ['Dîner à deux', 'Sortie improvisée'] },
      { question: 'Plutôt mer ou montagne pour nos prochaines vacances ?', answers: ['La mer', 'La montagne'] },
      { question: 'Un film à la maison ou une soirée dehors ?', answers: ['Film à la maison', 'Soirée dehors'] },
      { question: 'Plutôt matin ou soir pour se dire l’essentiel ?', answers: ['Le matin', 'Le soir'] },
    ],
  },
  {
    id: 'souvenirs', title: 'Souvenirs', detail: 'Ce qu’on a vécu', emoji: '📅', played: 0,
    cards: [
      { question: 'Notre premier rendez-vous : plutôt gêné ou à l’aise ?', answers: ['Gêné', 'À l’aise'] },
      { question: 'Notre meilleur souvenir : une sortie ou une soirée à la maison ?', answers: ['Une sortie', 'Une soirée à la maison'] },
    ],
  },
  {
    id: 'reves', title: 'Rêves & projets', detail: 'Demain, à deux', emoji: '✈️', isNew: true, played: 0,
    cards: [
      { question: 'Dans dix ans : une maison à la campagne ou un appartement en ville ?', answers: ['À la campagne', 'En ville'] },
      { question: 'Un grand voyage ou plein de petites escapades ?', answers: ['Un grand voyage', 'Des escapades'] },
    ],
  },
  {
    id: 'folies', title: 'Folies', detail: 'Pour rire, sans filtre', emoji: '😜', played: 0,
    cards: [
      { question: 'Tu chantes plutôt sous la douche ou en voiture ?', answers: ['Sous la douche', 'En voiture'] },
      { question: 'Qui s’endort le premier devant un film ?', answers: ['Moi', 'Mon amour'] },
    ],
  },
  {
    id: 'voyages', title: 'Voyages', detail: 'Où partir, comment', emoji: '📷', played: 0,
    cards: [
      { question: 'Un road trip ou un séjour tout compris ?', answers: ['Road trip', 'Tout compris'] },
      { question: 'Un week-end en train ou en voiture ?', answers: ['En train', 'En voiture'] },
    ],
  },
];
