import { router, Tabs } from 'expo-router';
import type { ComponentProps } from 'react';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useUnistyles } from 'react-native-unistyles';

import { BottomBar, type TabName } from '@/components/honey-ui';

type TabBarProps = Parameters<NonNullable<ComponentProps<typeof Tabs>['tabBar']>>[0];

function TabBar({ state }: TabBarProps) {
  const { theme } = useUnistyles();
  const { bottom } = useSafeAreaInsets();
  const name = state.routes[state.index].name;
  return (
    <View style={{ backgroundColor: theme.colors.bar, paddingBottom: bottom }}>
      <BottomBar active={(name === 'pack' ? 'quiz' : name) as TabName} onChange={(o) => router.navigate(`/${o}`)} onHeart={() => router.push('/hello')} />
    </View>
  );
}

export default function TabsLayout() {
  return (
    <Tabs tabBar={(props) => <TabBar {...props} />} screenOptions={{ headerShown: false }}>
      <Tabs.Screen name="home" />
      <Tabs.Screen name="memories" />
      <Tabs.Screen name="us" />
      <Tabs.Screen name="quiz" />
      <Tabs.Screen name="pack" options={{ href: null }} />
    </Tabs>
  );
}
