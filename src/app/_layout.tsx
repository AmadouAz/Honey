import '@/unistyles';

import { AtkinsonHyperlegibleNext_400Regular, AtkinsonHyperlegibleNext_700Bold } from '@expo-google-fonts/atkinson-hyperlegible-next';
import { Fredoka_600SemiBold } from '@expo-google-fonts/fredoka';
import { useFonts } from 'expo-font';
import { useEffect } from 'react';
import { registerDevMenuItems } from 'expo-dev-client';
import { QueryClientProvider } from '@tanstack/react-query';
import { DarkTheme, DefaultTheme, router, Stack, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { StatusBar } from 'expo-status-bar';
import { useUnistyles } from 'react-native-unistyles';

import { queryClient } from '@/query-client';
import { StateProvider } from '@/state';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const { theme, rt } = useUnistyles();
  const [fontsLoaded] = useFonts({
    Fredoka_600SemiBold,
    AtkinsonHyperlegibleNext_400Regular,
    AtkinsonHyperlegibleNext_700Bold,
  });

  useEffect(() => {
    // Developer menu shortcut (shake the phone) to the all-components screen.
    registerDevMenuItems([
      { name: 'Design system', callback: () => router.push('/design-system') },
      { name: 'Aperçu : notification coucou', callback: () => router.push('/preview?type=coucou') },
      { name: 'Aperçu : notification date', callback: () => router.push('/preview?type=date') },
      { name: 'Écran : pas de réseau', callback: () => router.push('/offline') },
    ]);
  }, []);

  useEffect(() => {
    if (fontsLoaded) SplashScreen.hideAsync();
  }, [fontsLoaded]);

  if (!fontsLoaded) return null;

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
    <ThemeProvider value={rt.colorScheme === 'light' ? DefaultTheme : DarkTheme}>
      <StatusBar style="auto" />
      <QueryClientProvider client={queryClient}>
      <StateProvider>
        <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: theme.colors.screen } }} />
      </StateProvider>
      </QueryClientProvider>
    </ThemeProvider>
    </GestureHandlerRootView>
  );
}
