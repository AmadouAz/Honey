import { router, Tabs } from 'expo-router';
import type { ComponentProps } from 'react';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useUnistyles } from 'react-native-unistyles';

import { BarreBas, type Onglet } from '@/components/honey-ui';

type BarreProps = Parameters<NonNullable<ComponentProps<typeof Tabs>['tabBar']>>[0];

function Barre({ state }: BarreProps) {
  const { theme } = useUnistyles();
  const { bottom } = useSafeAreaInsets();
  const nom = state.routes[state.index].name;
  return (
    <View style={{ backgroundColor: theme.colors.barre, paddingBottom: bottom }}>
      <BarreBas actif={(nom === 'pack' ? 'quiz' : nom) as Onglet} onChange={(o) => router.navigate(`/${o}`)} onCoeur={() => router.push('/coucou')} />
    </View>
  );
}

export default function TabsLayout() {
  return (
    <Tabs tabBar={(props) => <Barre {...props} />} screenOptions={{ headerShown: false }}>
      <Tabs.Screen name="accueil" />
      <Tabs.Screen name="souvenirs" />
      <Tabs.Screen name="nous" />
      <Tabs.Screen name="quiz" />
      <Tabs.Screen name="pack" options={{ href: null }} />
    </Tabs>
  );
}
