import { Image } from 'expo-image';
import { router } from 'expo-router';
import { Text, View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import { Button } from '@/components/honey-ui';

export default function Welcome() {
  return (
    <View style={styles.ecran}>
      <Image source={require('../../assets/images/welcome-couple.jpg')} contentFit="cover" accessibilityLabel="Un couple enlacé en contre-jour" style={styles.photo} />
      <View style={styles.voile} />
      <View style={styles.contenu}>
        <View style={{ flex: 1 }} />
        <Text style={styles.marque}>Honey</Text>
        <Text style={styles.accroche}>Un peu plus proches, chaque jour.</Text>
        <View style={{ height: 40 }} />
        <View style={styles.actions}>
          <Button onPress={() => router.push('/first-name')}>Commencer maintenant</Button>
          <Button variante="secondaire" onPress={() => router.push('/join')}>
            J’ai le code de mon partenaire
          </Button>
          <View style={styles.connexion}>
            <Text style={styles.accroche16}>Tu as déjà un compte ?</Text>
            <Text accessibilityRole="link" onPress={() => router.replace('/home')} style={styles.lien}>
              Se connecter
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create((theme, rt) => ({
  ecran: { flex: 1, backgroundColor: theme.colors.ecran },
  // Photo en entier (2:3), calée en haut ; le voile la fond dans la couleur d'écran
  photo: { position: 'absolute', top: 0, left: 0, right: 0, aspectRatio: 2 / 3 },
  // Voile de lisibilité : transparent en haut, couleur d'écran en bas
  voile: {
    ...StyleSheet.absoluteFillObject,
    experimental_backgroundImage: `linear-gradient(180deg, ${theme.colors.ecran}00 0%, ${theme.colors.ecran}80 40%, ${theme.colors.ecran} 65%, ${theme.colors.ecran} 100%)`,
  },
  contenu: { flex: 1, paddingHorizontal: 24, paddingTop: rt.insets.top + 24, paddingBottom: rt.insets.bottom + 28, gap: 8, alignItems: 'center' },
  marque: { fontFamily: theme.fonts.titre, fontSize: 44, letterSpacing: 0.5, color: theme.colors.miel },
  accroche: { fontFamily: theme.fonts.texte, fontSize: 18, textAlign: 'center', color: theme.colors.texteDoux },
  actions: { alignSelf: 'stretch', gap: 12 },
  connexion: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 6, minHeight: 48 },
  accroche16: { fontFamily: theme.fonts.texte, fontSize: 16, color: theme.colors.texteDoux },
  lien: { fontFamily: theme.fonts.texteGras, fontSize: 16, color: theme.colors.lien, textDecorationLine: 'underline' },
}));
