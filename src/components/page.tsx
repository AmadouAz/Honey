import { Image } from 'expo-image';
import { router } from 'expo-router';
import { type ReactNode, useEffect, useState } from 'react';
import { Keyboard, KeyboardAvoidingView, Platform, Pressable, ScrollView, Text, View } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';

import { Icon } from '@/components/icon';
import { Progress, Back } from '@/components/honey-ui';

const ILLUSTRATIONS = {
  envelope: require('../../assets/images/illus/enveloppe.png'),
  device: require('../../assets/images/illus/appareil.png'),
  plane: require('../../assets/images/illus/avion.png'),
  hearts: require('../../assets/images/illus/coeurs.png'),
  twoHearts: require('../../assets/images/illus/two-hearts.png'),
  dizzyPot: require('../../assets/images/illus/pot-etourdi.png'),
  joyfulPot: require('../../assets/images/illus/pot-joie.png'),
  brokenHeart: require('../../assets/images/illus/coeur-brise.png'),
};

export function Illus({ name, size = 150 }: { name: keyof typeof ILLUSTRATIONS; size?: number }) {
  return <Image source={ILLUSTRATIONS[name]} contentFit="contain" style={{ width: size, height: size }} accessibilityIgnoresInvertColors />;
}

type PageProps = {
  children?: ReactNode;
  /** Title in the header with a round back button (Settings, Us…) */
  title?: string;
  subtitle?: string;
  /** Progress bar for multi-step flows */
  step?: [number, number];
  /** Simple back button (default) */
  back?: boolean;
  /** Centers the content vertically and horizontally */
  center?: boolean;
  /** Primary action, pinned to the bottom of the screen */
  footer?: ReactNode;
  /** No horizontal padding (full-width lists) */
  noMargin?: boolean;
  /** false during a gesture (drawing) to block scrolling */
  scrollable?: boolean;
  /** Pins the footer above the keyboard instead of scrolling with the content */
  pinFooter?: boolean;
};

function useKeyboardVisible() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const show = Keyboard.addListener(Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow', () => setVisible(true));
    const hide = Keyboard.addListener(Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide', () => setVisible(false));
    return () => { show.remove(); hide.remove(); };
  }, []);
  return visible;
}

export function Page({ children, title, subtitle, step, back = true, center, footer, noMargin, scrollable = true, pinFooter }: PageProps) {
  const { theme } = useUnistyles();
  const keyboardVisible = useKeyboardVisible();
  return (
    <KeyboardAvoidingView style={styles.page} enabled={pinFooter} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      {title ? (
        <View style={styles.header}>
          {back && (
            <Pressable accessibilityRole="button" accessibilityLabel="Retour" onPress={() => router.back()} style={styles.round}>
              <Icon name="back" size={20} color={theme.colors.text} />
            </Pressable>
          )}
          <View style={{ flex: 1 }}>
            <Text style={styles.headerTitle}>{title}</Text>
            {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
          </View>
        </View>
      ) : (
        <View style={styles.simpleHeader}>{back && <Back onPress={() => router.back()} />}</View>
      )}
      {step && (
        <View style={styles.progress}>
          <Progress step={step[0]} total={step[1]} />
        </View>
      )}
      <ScrollView
        scrollEnabled={scrollable}
        keyboardShouldPersistTaps="handled"
        automaticallyAdjustKeyboardInsets={!pinFooter}
        contentContainerStyle={[styles.content, !noMargin && styles.margin, center && styles.center]}>
        {children}
        {footer && !pinFooter && <View style={styles.footer}>{footer}</View>}
      </ScrollView>
      {footer && pinFooter && <View style={[styles.pinnedFooter, !noMargin && styles.margin, keyboardVisible && styles.pinnedFooterKeyboard]}>{footer}</View>}
    </KeyboardAvoidingView>
  );
}

export const texts = StyleSheet.create((theme) => ({
  h1: { fontFamily: theme.fonts.title, fontSize: 28, lineHeight: 32, color: theme.colors.text },
  h1Centered: { textAlign: 'center' },
  body: { fontFamily: theme.fonts.text, fontSize: 17, lineHeight: 25, color: theme.colors.softText },
  compact: { fontFamily: theme.fonts.text, fontSize: 14, lineHeight: 20, color: theme.colors.softText },
}));

export function H1({ children, center }: { children: ReactNode; center?: boolean }) {
  return <Text accessibilityRole="header" style={[texts.h1, center && texts.h1Centered]}>{children}</Text>;
}
export function Body({ children, center, compact }: { children: ReactNode; center?: boolean; compact?: boolean }) {
  return <Text style={[compact ? texts.compact : texts.body, center && texts.h1Centered]}>{children}</Text>;
}

const styles = StyleSheet.create((theme, rt) => ({
  page: { flex: 1, backgroundColor: theme.colors.screen, paddingTop: rt.insets.top },
  simpleHeader: { minHeight: 56, paddingHorizontal: 12, justifyContent: 'center' },
  header: { minHeight: 64, paddingHorizontal: 20, flexDirection: 'row', alignItems: 'center', gap: 12 },
  round: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: theme.colors.cardBorder,
    backgroundColor: theme.colors.card,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: { fontFamily: theme.fonts.title, fontSize: 24, color: theme.colors.text },
  subtitle: { fontFamily: theme.fonts.text, fontSize: 14, color: theme.colors.softText },
  progress: { paddingHorizontal: 24 },
  content: { flexGrow: 1, paddingTop: 20, paddingBottom: rt.insets.bottom + 28, gap: 12 },
  margin: { paddingHorizontal: 24 },
  center: { alignItems: 'center' },
  pinnedFooter: { paddingTop: 12, paddingBottom: rt.insets.bottom + 16, gap: 8 },
  pinnedFooterKeyboard: { paddingBottom: 8 },
  footer: { marginTop: 'auto', paddingTop: 24, gap: 8, alignSelf: 'stretch' },
}));
