import { router, useLocalSearchParams } from 'expo-router';
import { useEffect } from 'react';
import { View } from 'react-native';
import Animated, { Easing, runOnJS, useAnimatedStyle, useSharedValue, withDelay, withTiming } from 'react-native-reanimated';
import { StyleSheet } from 'react-native-unistyles';

import { DrawingView } from '@/components/honey-ui';
import { Illus } from '@/components/page';
import type { Stroke } from '@/state';

/** The drawing folds, goes into the envelope, which flies upward. */
export default function HelloSend() {
  const { strokes } = useLocalSearchParams<{ strokes?: string }>();
  const drawing: Stroke[] | undefined = strokes ? JSON.parse(strokes) : undefined;
  const folded = useSharedValue(1);
  const envelope = useSharedValue(0);
  const rising = useSharedValue(0);
  const end = () => router.replace('/hello-sent');
  useEffect(() => {
    folded.value = withTiming(0.45, { duration: 700, easing: Easing.inOut(Easing.ease) });
    envelope.value = withDelay(500, withTiming(1, { duration: 500 }));
    rising.value = withDelay(1500, withTiming(-700, { duration: 700, easing: Easing.in(Easing.cubic) }, (done) => done && runOnJS(end)()));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const drawingStyle = useAnimatedStyle(() => ({ opacity: 1 - envelope.value, transform: [{ scale: folded.value }, { translateY: rising.value }] }));
  const envelopeStyle = useAnimatedStyle(() => ({ opacity: envelope.value, transform: [{ scale: 0.8 + 0.2 * envelope.value }, { translateY: rising.value }] }));
  return (
    <View style={styles.page}>
      <Animated.View style={[styles.center, drawingStyle]}>
        <View style={{ width: 240 }}>
          <DrawingView strokes={drawing} />
        </View>
      </Animated.View>
      <Animated.View style={[styles.center, envelopeStyle]}>
        <Illus name="envelope" size={220} />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  page: { flex: 1, backgroundColor: theme.colors.screen },
  center: { ...StyleSheet.absoluteFillObject, alignItems: 'center', justifyContent: 'center' },
}));
