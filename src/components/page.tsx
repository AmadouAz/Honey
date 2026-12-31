import { Image } from 'expo-image';
import { router } from 'expo-router';
import type { ReactNode } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';

import { Icone } from '@/components/icone';
import { Progression, Retour } from '@/components/honey-ui';

const ILLUS = {
  enveloppe: require('../../assets/images/illus/enveloppe.png'),
  appareil: require('../../assets/images/illus/appareil.png'),
  avion: require('../../assets/images/illus/avion.png'),
  coeurs: require('../../assets/images/illus/coeurs.png'),
  potEtourdi: require('../../assets/images/illus/pot-etourdi.png'),
  potJoie: require('../../assets/images/illus/pot-joie.png'),
  coeurBrise: require('../../assets/images/illus/coeur-brise.png'),
};

export function Illus({ nom, taille = 150 }: { nom: keyof typeof ILLUS; taille?: number }) {
  return <Image source={ILLUS[nom]} contentFit="contain" style={{ width: taille, height: taille }} accessibilityIgnoresInvertColors />;
}

type PageProps = {
  children?: ReactNode;
  /** Titre dans l'entête avec bouton retour rond (Réglages, Nous…) */
  titre?: string;
  sousTitre?: string;
  /** Barre de progression des parcours */
  etape?: [number, number];
  /** Bouton retour simple (par défaut) */
  retour?: boolean;
  /** Centre le contenu verticalement et horizontalement */
  centre?: boolean;
  /** Action principale, collée en bas de l'écran */
  pied?: ReactNode;
  /** Pas de padding horizontal (listes pleine largeur) */
  sansMarge?: boolean;
  /** false pendant un geste (dessin) pour bloquer le défilement */
  defile?: boolean;
};

export function Page({ children, titre, sousTitre, etape, retour = true, centre, pied, sansMarge, defile = true }: PageProps) {
  const { theme } = useUnistyles();
  return (
    <View style={styles.page}>
      {titre ? (
        <View style={styles.entete}>
          {retour && (
            <Pressable accessibilityRole="button" accessibilityLabel="Retour" onPress={() => router.back()} style={styles.rond}>
              <Icone nom="retour" taille={20} couleur={theme.colors.texte} />
            </Pressable>
          )}
          <View style={{ flex: 1 }}>
            <Text style={styles.titreEntete}>{titre}</Text>
            {sousTitre && <Text style={styles.sousTitre}>{sousTitre}</Text>}
          </View>
        </View>
      ) : (
        <View style={styles.enteteSimple}>{retour && <Retour onPress={() => router.back()} />}</View>
      )}
      {etape && (
        <View style={styles.progression}>
          <Progression etape={etape[0]} total={etape[1]} />
        </View>
      )}
      <ScrollView
        scrollEnabled={defile}
        keyboardShouldPersistTaps="handled"
        automaticallyAdjustKeyboardInsets
        contentContainerStyle={[styles.contenu, !sansMarge && styles.marge, centre && styles.centre]}>
        {children}
        {pied && <View style={styles.pied}>{pied}</View>}
      </ScrollView>
    </View>
  );
}

export const textes = StyleSheet.create((theme) => ({
  h1: { fontFamily: theme.fonts.titre, fontSize: 28, lineHeight: 32, color: theme.colors.texte },
  h1Centre: { textAlign: 'center' },
  corps: { fontFamily: theme.fonts.texte, fontSize: 17, lineHeight: 25, color: theme.colors.texteDoux },
  petit: { fontFamily: theme.fonts.texte, fontSize: 14, lineHeight: 20, color: theme.colors.texteDoux },
}));

export function H1({ children, centre }: { children: ReactNode; centre?: boolean }) {
  return <Text accessibilityRole="header" style={[textes.h1, centre && textes.h1Centre]}>{children}</Text>;
}
export function Corps({ children, centre, petit }: { children: ReactNode; centre?: boolean; petit?: boolean }) {
  return <Text style={[petit ? textes.petit : textes.corps, centre && textes.h1Centre]}>{children}</Text>;
}

const styles = StyleSheet.create((theme, rt) => ({
  page: { flex: 1, backgroundColor: theme.colors.ecran, paddingTop: rt.insets.top },
  enteteSimple: { minHeight: 56, paddingHorizontal: 12, justifyContent: 'center' },
  entete: { minHeight: 64, paddingHorizontal: 20, flexDirection: 'row', alignItems: 'center', gap: 12 },
  rond: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: theme.colors.bordCarte,
    backgroundColor: theme.colors.carte,
    alignItems: 'center',
    justifyContent: 'center',
  },
  titreEntete: { fontFamily: theme.fonts.titre, fontSize: 24, color: theme.colors.texte },
  sousTitre: { fontFamily: theme.fonts.texte, fontSize: 14, color: theme.colors.texteDoux },
  progression: { paddingHorizontal: 24 },
  contenu: { flexGrow: 1, paddingTop: 20, paddingBottom: rt.insets.bottom + 28, gap: 12 },
  marge: { paddingHorizontal: 24 },
  centre: { alignItems: 'center' },
  pied: { marginTop: 'auto', paddingTop: 24, gap: 8, alignSelf: 'stretch' },
}));
