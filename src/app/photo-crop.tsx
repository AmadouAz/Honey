import { Image } from 'expo-image';
import { ImageManipulator, SaveFormat } from 'expo-image-manipulator';
import { router, useLocalSearchParams } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, { useAnimatedStyle, useSharedValue } from 'react-native-reanimated';
import Svg, { Circle, Defs, Mask, Rect } from 'react-native-svg';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';

import { Icon } from '@/components/icon';
import { Button } from '@/components/honey-ui';
import { useAppState } from '@/state';

const MAX_ZOOM = 5;
const OUTPUT = 512;

/** Circle crop like WhatsApp: drag and pinch the photo under a fixed circle. */
export default function PhotoCrop() {
  const { uri, width, height, next } = useLocalSearchParams<{ uri: string; width: string; height: string; next?: string }>();
  const { update } = useAppState();
  const { theme } = useUnistyles();
  const [stage, setStage] = useState<{ w: number; h: number } | null>(null);
  const [saving, setSaving] = useState(false);

  const imgW = Number(width);
  const imgH = Number(height);
  const scale = useSharedValue(1);
  const savedScale = useSharedValue(1);
  const x = useSharedValue(0);
  const y = useSharedValue(0);
  const savedX = useSharedValue(0);
  const savedY = useSharedValue(0);

  // The circle is inset 20pt from the stage; at zoom 1 the photo just covers it.
  const circle = stage ? stage.w - 40 : 0;
  const base = circle / Math.min(imgW, imgH);

  const gesture = useMemo(() => {
    const limit = (s: number, v: number, size: number) => {
      'worklet';
      const max = Math.max(0, (size * base * s - circle) / 2);
      return Math.min(max, Math.max(-max, v));
    };
    const pan = Gesture.Pan()
      .onUpdate((e) => {
        x.set(limit(scale.get(), savedX.get() + e.translationX, imgW));
        y.set(limit(scale.get(), savedY.get() + e.translationY, imgH));
      })
      .onEnd(() => {
        savedX.set(x.get());
        savedY.set(y.get());
      });
    const pinch = Gesture.Pinch()
      .onUpdate((e) => {
        scale.set(Math.min(MAX_ZOOM, Math.max(1, savedScale.get() * e.scale)));
        x.set(limit(scale.get(), x.get(), imgW));
        y.set(limit(scale.get(), y.get(), imgH));
      })
      .onEnd(() => {
        savedScale.set(scale.get());
        savedX.set(x.get());
        savedY.set(y.get());
      });
    return Gesture.Simultaneous(pan, pinch);
  }, [base, circle, imgW, imgH, scale, savedScale, x, y, savedX, savedY]);

  const imageStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: x.get() }, { translateY: y.get() }, { scale: scale.get() }],
  }));

  const validate = async () => {
    if (!stage || saving) return;
    setSaving(true);
    // Circle position in source pixels: the image is centred on the stage, shifted by (x, y), zoomed by `scale`.
    const k = base * scale.get();
    const size = circle / k;
    const originX = Math.min(imgW - size, Math.max(0, (imgW * k / 2 - x.get() - circle / 2) / k));
    const originY = Math.min(imgH - size, Math.max(0, (imgH * k / 2 - y.get() - circle / 2) / k));
    const rendered = await ImageManipulator.manipulate(uri).crop({ originX, originY, width: size, height: size }).resize({ width: OUTPUT }).renderAsync();
    const { uri: cropped } = await rendered.saveAsync({ format: SaveFormat.JPEG, compress: 0.85 });
    update({ photo: cropped });
    if (next) router.replace(next as never);
    else router.back();
  };

  return (
    <View style={styles.page}>
      <View style={styles.header}>
        <Pressable accessibilityRole="button" accessibilityLabel="Retour" onPress={() => router.back()} style={styles.round}>
          <Icon name="back" size={20} color={theme.colors.text} />
        </Pressable>
        <Text style={styles.title}>Recadre ta photo</Text>
      </View>

      <View style={styles.stage} onLayout={(e) => setStage({ w: e.nativeEvent.layout.width, h: e.nativeEvent.layout.height })}>
        {stage && (
          <>
            <GestureDetector gesture={gesture}>
              <Animated.View style={[StyleSheet.absoluteFill, styles.center, imageStyle]}>
                <Image source={{ uri }} style={{ width: imgW * base, height: imgH * base }} accessibilityIgnoresInvertColors />
              </Animated.View>
            </GestureDetector>
            <Svg width={stage.w} height={stage.h} pointerEvents="none" style={StyleSheet.absoluteFill}>
              <Defs>
                <Mask id="hole">
                  <Rect width={stage.w} height={stage.h} fill="white" />
                  <Circle cx={stage.w / 2} cy={stage.h / 2} r={circle / 2} fill="black" />
                </Mask>
              </Defs>
              <Rect width={stage.w} height={stage.h} fill="rgba(5,26,31,0.7)" mask="url(#hole)" />
              <Circle cx={stage.w / 2} cy={stage.h / 2} r={circle / 2 - 1.5} stroke={theme.colors.text} strokeWidth={3} fill="none" />
            </Svg>
          </>
        )}
      </View>

      <Text style={styles.hint}>Glisse et pince pour cadrer ton visage.</Text>
      <View style={styles.buttons}>
        <View style={styles.flex}>
          <Button variant="secondary" onPress={() => router.back()}>Annuler</Button>
        </View>
        <View style={styles.flex}>
          <Button inactive={!stage || saving} onPress={validate}>Valider</Button>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create((theme, rt) => ({
  page: { flex: 1, backgroundColor: theme.colors.screen, paddingTop: rt.insets.top + 12, paddingBottom: rt.insets.bottom + 16, paddingHorizontal: 20, gap: 12 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  round: { width: 44, height: 44, borderRadius: 22, borderWidth: 1.5, borderColor: theme.colors.cardBorder, backgroundColor: theme.colors.card, alignItems: 'center', justifyContent: 'center' },
  title: { fontFamily: theme.fonts.title, fontSize: 26, color: theme.colors.text },
  stage: { flex: 1, borderRadius: 24, overflow: 'hidden', backgroundColor: '#051A1F' },
  center: { alignItems: 'center', justifyContent: 'center' },
  hint: { fontFamily: theme.fonts.text, fontSize: 14, color: theme.colors.softText, textAlign: 'center' },
  buttons: { flexDirection: 'row', gap: 12 },
  flex: { flex: 1 },
}));
