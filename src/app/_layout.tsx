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

import { AuthProvider, useAuth } from '@/auth';
import { FlowProvider } from '@/flow';
import { registerPushToken } from '@/notifications';
import { queryClient } from '@/query-client';
import { StateProvider } from '@/state';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const { rt } = useUnistyles();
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

  if (!fontsLoaded) return null;

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
    <ThemeProvider value={rt.colorScheme === 'light' ? DefaultTheme : DarkTheme}>
      <StatusBar style="auto" />
      <QueryClientProvider client={queryClient}>
        <AuthProvider>
          <StateProvider>
            <FlowProvider>
              <Navigator />
            </FlowProvider>
          </StateProvider>
        </AuthProvider>
      </QueryClientProvider>
    </ThemeProvider>
    </GestureHandlerRootView>
  );
}

// Screens that need a signed-in user. Everything else (welcome, onboarding questions, account) is public.
const PRIVATE_SCREENS = [
  '(tabs)', 'photo', 'invite', 'invitation-sent', 'invitation-pending', 'connected', 'notifications', 'hello', 'hello-send', 'hello-sent', 'hello-received',
  'date-type', 'date-name', 'date-when', 'date-edit', 'date-success', 'date-received', 'daily-question',
  'settings', 'settings-name', 'settings-photo', 'photo-crop', 'settings-leave', 'settings-end',
];

function Navigator() {
  const { session, ready } = useAuth();
  const { theme } = useUnistyles();

  useEffect(() => {
    if (ready) SplashScreen.hideAsync();
  }, [ready]);

  // Keeps the saved push token fresh for people who already allowed notifications.
  useEffect(() => {
    if (session) void registerPushToken();
  }, [session]);

  if (!ready) return null;
  return (
    <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: theme.colors.screen } }}>
      <Stack.Protected guard={!!session}>
        {PRIVATE_SCREENS.map((name) => (
          <Stack.Screen key={name} name={name} />
        ))}
      </Stack.Protected>
    </Stack>
  );
}
