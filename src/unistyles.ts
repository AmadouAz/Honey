import { StyleSheet } from 'react-native-unistyles';

// Honey design system tokens (Figma): same names, two palettes depending on the phone theme
const common = {
  fonts: {
    title: 'Fredoka_600SemiBold',
    text: 'AtkinsonHyperlegibleNext_400Regular',
    boldText: 'AtkinsonHyperlegibleNext_700Bold',
  },
  radius: { button: 18, card: 22, field: 16, pill: 999 },
} as const;

// Names follow the Figma styles (Background/Screen, Brand/Honey, Text/Secondary…)
const brand = {
  honey: '#F4A51C',
  honeyLight: '#FFC24D',
  honeyPressed: '#CC800D',
  aqua: '#8ED8CF',
  rose: '#E8707F',
  onHoney: '#17282C',
  brown: '#3A2212',
} as const;

const light = {
  ...common,
  colors: {
    ...brand,
    screen: '#FFF8EC',
    card: '#FFFFFF',
    bar: '#FFFFFF',
    cardBorder: '#E6D5B8',
    teal: '#0B5563',
    text: '#17282C',
    softText: '#4F6B6A',
    error: '#D64545',
    linkColor: '#0F7A74',
    field: '#F7EAD6',
    fieldBorder: '#0F7A74',
    honeyTint: '#FFEFC2',
    honeyText: '#7A4B00',
    aquaTint: '#DDF1EE',
    roseTint: '#FCD9DE',
    roseText: '#D6475B',
    tagAqua: '#0B5563',
    tagAquaText: '#FFFFFF',
    couple: '#FFF0D2',
  },
} as const;

const dark = {
  ...common,
  colors: {
    ...brand,
    screen: '#072A31',
    card: '#0D3A42',
    bar: '#062329',
    cardBorder: '#23525A',
    teal: '#0B5563',
    text: '#FFF8EC',
    softText: '#B5CCC9',
    error: '#FF8A8A',
    linkColor: '#8ED8CF',
    field: '#0A3138',
    fieldBorder: '#7FB3AC',
    honeyTint: '#3D3414',
    honeyText: '#FFC24D',
    aquaTint: '#12505A',
    roseTint: '#4A2C3A',
    roseText: '#FFB3BC',
    tagAqua: '#8ED8CF',
    tagAquaText: '#17282C',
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
