import { StyleSheet } from 'react-native-unistyles';

// Tokens du design system Honey (Figma) : même noms, deux palettes selon le thème du téléphone
const commun = {
  fonts: {
    titre: 'Fredoka_600SemiBold',
    texte: 'AtkinsonHyperlegibleNext_400Regular',
    texteGras: 'AtkinsonHyperlegibleNext_700Bold',
  },
  radius: { bouton: 18, carte: 22, champ: 16, puce: 999 },
} as const;

// Les noms suivent les styles Figma (Fond/Écran, Marque/Honey, Texte/Secondaire…)
const marque = {
  miel: '#F4A51C',
  mielClair: '#FFC24D',
  mielAppuye: '#CC800D',
  aqua: '#8ED8CF',
  rose: '#E8707F',
  surMiel: '#17282C',
  brun: '#3A2212',
} as const;

const light = {
  ...commun,
  colors: {
    ...marque,
    ecran: '#FFF8EC',
    carte: '#FFFFFF',
    barre: '#FFFFFF',
    bordCarte: '#E6D5B8',
    teal: '#0B5563',
    texte: '#17282C',
    texteDoux: '#4F6B6A',
    erreur: '#D64545',
    lien: '#0F7A74',
    champ: '#F7EAD6',
    bordChamp: '#0F7A74',
    mielTeinte: '#FFEFC2',
    texteMiel: '#7A4B00',
    aquaTeinte: '#DDF1EE',
    roseTeinte: '#FCD9DE',
    texteRose: '#D6475B',
    tagAqua: '#0B5563',
    texteTagAqua: '#FFFFFF',
    couple: '#FFF0D2',
  },
} as const;

const dark = {
  ...commun,
  colors: {
    ...marque,
    ecran: '#072A31',
    carte: '#0D3A42',
    barre: '#062329',
    bordCarte: '#23525A',
    teal: '#0B5563',
    texte: '#FFF8EC',
    texteDoux: '#B5CCC9',
    erreur: '#FF8A8A',
    lien: '#8ED8CF',
    champ: '#0A3138',
    bordChamp: '#7FB3AC',
    mielTeinte: '#3D3414',
    texteMiel: '#FFC24D',
    aquaTeinte: '#12505A',
    roseTeinte: '#4A2C3A',
    texteRose: '#FFB3BC',
    tagAqua: '#8ED8CF',
    texteTagAqua: '#17282C',
    couple: '#0F4650',
  },
} as const;

const appThemes = { dark, light };

type AppThemes = typeof appThemes;

declare module 'react-native-unistyles' {
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type
  export interface UnistylesThemes extends AppThemes {}
}

StyleSheet.configure({
  themes: appThemes,
  settings: { adaptiveThemes: true },
});
