import { Text, View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import { Corps, Page } from '@/components/page';

const ARTICLES: [string, string][] = [
  ['1. Le service', 'Honey est une application pour deux personnes. Elle sert à partager des moments, des questions et des petits signes avec la personne que tu as invitée.'],
  ['2. Ton compte', 'Tu es responsable de ton compte et de ce que tu y partages. Ton prénom et ta photo sont visibles par ton partenaire.'],
  ['3. Tes données', 'Tes réponses, dessins et dates restent privés entre vous deux. Quitter la relation les supprime pour vous deux.'],
  ['4. Nous contacter', 'Une question sur ces conditions ? Écris-nous depuis l’application, nous te répondons vite.'],
];

export default function Conditions() {
  return (
    <Page titre="Conditions d’utilisation">
      <Corps petit>Dernière mise à jour : 1 décembre 2026</Corps>
      {ARTICLES.map(([titre, texte]) => (
        <View key={titre} style={styles.carte}>
          <Text style={styles.titre}>{titre}</Text>
          <Text style={styles.texte}>{texte}</Text>
        </View>
      ))}
    </Page>
  );
}

const styles = StyleSheet.create((theme) => ({
  carte: { gap: 6, padding: 16, borderRadius: 22, borderWidth: 1.5, borderColor: theme.colors.bordCarte, backgroundColor: theme.colors.carte },
  titre: { fontFamily: theme.fonts.texteGras, fontSize: 16, color: theme.colors.texte },
  texte: { fontFamily: theme.fonts.texte, fontSize: 15, lineHeight: 21, color: theme.colors.texteDoux },
}));
