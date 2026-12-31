import '@/unistyles';

import { AtkinsonHyperlegibleNext_400Regular, AtkinsonHyperlegibleNext_700Bold } from '@expo-google-fonts/atkinson-hyperlegible-next';
import { Fredoka_600SemiBold } from '@expo-google-fonts/fredoka';
import { useFonts } from 'expo-font';
import { useEffect } from 'react';
import { registerDevMenuItems } from 'expo-dev-client';
import { DarkTheme, DefaultTheme, router, Stack, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { StatusBar } from 'expo-status-bar';
import { useUnistyles } from 'react-native-unistyles';

import { StateProvider } from '@/state';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const { theme, rt } = useUnistyles();
  const [polices] = useFonts({
    Fredoka_600SemiBold,
    AtkinsonHyperlegibleNext_400Regular,
    AtkinsonHyperlegibleNext_700Bold,
  });

  useEffect(() => {
    // Raccourci du menu développeur (secouer le téléphone) vers l'écran de tous les composants.
    registerDevMenuItems([
      { name: 'Design system', callback: () => router.push('/design-system') },
      { name: 'Aperçu : notification coucou', callback: () => router.push('/preview?type=coucou') },
      { name: 'Aperçu : notification date', callback: () => router.push('/preview?type=date') },
      { name: 'Écran : pas de réseau', callback: () => router.push('/offline') },
    ]);
  }, []);

  useEffect(() => {
    if (polices) SplashScreen.hideAsync();
  }, [polices]);

  if (!polices) return null;

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
    <ThemeProvider value={rt.colorScheme === 'light' ? DefaultTheme : DarkTheme}>
      <StatusBar style="auto" />
      <StateProvider>
        <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: theme.colors.ecran } }} />
      </StateProvider>
    </ThemeProvider>
    </GestureHandlerRootView>
  );
}
