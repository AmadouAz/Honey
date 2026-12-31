import { router, useLocalSearchParams } from 'expo-router';
import { useEffect } from 'react';
import { View } from 'react-native';
import Animated, { Easing, runOnJS, useAnimatedStyle, useSharedValue, withDelay, withTiming } from 'react-native-reanimated';
import { StyleSheet } from 'react-native-unistyles';

import { DessinVue } from '@/components/honey-ui';
import { Illus } from '@/components/page';
import type { Trait } from '@/etat';

/** Le dessin se plie, entre dans l'enveloppe, qui part vers le haut. */
export default function CoucouEnvoi() {
  const { traits } = useLocalSearchParams<{ traits?: string }>();
  const dessin: Trait[] | undefined = traits ? JSON.parse(traits) : undefined;
  const plie = useSharedValue(1);
  const enveloppe = useSharedValue(0);
  const monte = useSharedValue(0);
  const fin = () => router.replace('/coucou-envoye');
  useEffect(() => {
    plie.value = withTiming(0.45, { duration: 700, easing: Easing.inOut(Easing.ease) });
    enveloppe.value = withDelay(500, withTiming(1, { duration: 500 }));
    monte.value = withDelay(1500, withTiming(-700, { duration: 700, easing: Easing.in(Easing.cubic) }, (fini) => fini && runOnJS(fin)()));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const styleDessin = useAnimatedStyle(() => ({ opacity: 1 - enveloppe.value, transform: [{ scale: plie.value }, { translateY: monte.value }] }));
  const styleEnveloppe = useAnimatedStyle(() => ({ opacity: enveloppe.value, transform: [{ scale: 0.8 + 0.2 * enveloppe.value }, { translateY: monte.value }] }));
  return (
    <View style={styles.page}>
      <Animated.View style={[styles.centre, styleDessin]}>
        <View style={{ width: 240 }}>
          <DessinVue traits={dessin} />
        </View>
      </Animated.View>
      <Animated.View style={[styles.centre, styleEnveloppe]}>
        <Illus nom="enveloppe" taille={220} />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  page: { flex: 1, backgroundColor: theme.colors.ecran },
  centre: { ...StyleSheet.absoluteFillObject, alignItems: 'center', justifyContent: 'center' },
}));
