import { Image } from 'expo-image';
import { Redirect, router } from 'expo-router';
import { Text, View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import { useAuth } from '@/auth';
import { Button } from '@/components/honey-ui';
import { useAppState } from '@/state';

export default function Welcome() {
  const { session } = useAuth();
  const { ready, inCouple } = useAppState();
  if (session) return ready ? <Redirect href={inCouple ? '/home' : '/first-name'} /> : null;
  return (
    <View style={styles.screen}>
      <Image source={require('../../assets/images/welcome-couple.jpg')} contentFit="cover" accessibilityLabel="Un couple enlacé en contre-jour" style={styles.photo} />
      <View style={styles.veil} />
      <View style={styles.content}>
        <View style={{ flex: 1 }} />
        <Text style={styles.brand}>Honey</Text>
        <Text style={styles.tagline}>Un peu plus proches, chaque jour.</Text>
        <View style={{ height: 40 }} />
        <View style={styles.actions}>
          <Button onPress={() => router.push('/first-name')}>Commencer maintenant</Button>
          <Button variant="secondary" onPress={() => router.push('/join')}>
            J’ai le code de mon partenaire
          </Button>
          <View style={styles.signIn}>
            <Text style={styles.tagline16}>Tu as déjà un compte ?</Text>
            <Text accessibilityRole="link" onPress={() => router.push('/sign-in')} style={styles.linkColor}>
              Se connecter
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create((theme, rt) => ({
  screen: { flex: 1, backgroundColor: theme.colors.screen },
  // Full photo (2:3), pinned to the top; the veil blends it into the screen color
  photo: { position: 'absolute', top: 0, left: 0, right: 0, aspectRatio: 2 / 3 },
  // Readability veil: transparent at the top, screen color at the bottom
  veil: {
    ...StyleSheet.absoluteFillObject,
    experimental_backgroundImage: `linear-gradient(180deg, ${theme.colors.screen}00 0%, ${theme.colors.screen}80 40%, ${theme.colors.screen} 65%, ${theme.colors.screen} 100%)`,
  },
  content: { flex: 1, paddingHorizontal: 24, paddingTop: rt.insets.top + 24, paddingBottom: rt.insets.bottom + 28, gap: 8, alignItems: 'center' },
  brand: { fontFamily: theme.fonts.title, fontSize: 44, letterSpacing: 0.5, color: theme.colors.honey },
  tagline: { fontFamily: theme.fonts.text, fontSize: 18, textAlign: 'center', color: theme.colors.softText },
  actions: { alignSelf: 'stretch', gap: 12 },
  signIn: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 6, minHeight: 48 },
  tagline16: { fontFamily: theme.fonts.text, fontSize: 16, color: theme.colors.softText },
  linkColor: { fontFamily: theme.fonts.boldText, fontSize: 16, color: theme.colors.linkColor, textDecorationLine: 'underline' },
}));
