import { router } from 'expo-router';
import { useState } from 'react';
import { Modal, Pressable, Text, View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import { Bouton, LigneReglage, Lien, QuitterRelation } from '@/components/honey-ui';
import { Page } from '@/components/page';
import { AvatarPhoto } from '@/components/photo';
import { useEtat } from '@/etat';

export default function Reglages() {
  const { prenom, amour } = useEtat();
  const [feuille, setFeuille] = useState(false);
  return (
    <Page
      titre="Réglages"
      pied={
        <>
          <Bouton variante="secondaire" onPress={() => setFeuille(true)}>
            Se déconnecter
          </Bouton>
          <QuitterRelation onPress={() => router.push('/reglages-quitter')} />
        </>
      }>
      <View style={styles.profil}>
        <AvatarPhoto taille={56} lettre={prenom[0]} />
        <View>
          <Text style={styles.nom}>{prenom}</Text>
          <Text style={styles.petit}>En couple avec {amour}</Text>
        </View>
      </View>
      <LigneReglage emoji="✏️" onPress={() => router.push('/reglages-nom')}>Changer de nom</LigneReglage>
      <LigneReglage emoji="📷" onPress={() => router.push('/reglages-photo')}>Changer de photo</LigneReglage>
      <LigneReglage emoji="📄" onPress={() => router.push('/reglages-conditions')}>Conditions d’utilisation</LigneReglage>

      <Modal visible={feuille} transparent animationType="slide" onRequestClose={() => setFeuille(false)}>
        <Pressable accessibilityLabel="Fermer" style={styles.voile} onPress={() => setFeuille(false)} />
        <View style={styles.feuille}>
          <View style={styles.poignee} />
          <Text style={styles.titreFeuille}>Te déconnecter ?</Text>
          <Text style={styles.petit}>Tu pourras te reconnecter quand tu veux. Vos souvenirs restent en sécurité.</Text>
          <Bouton
            onPress={() => {
              setFeuille(false);
              router.dismissAll();
              router.replace('/');
            }}>
            Se déconnecter
          </Bouton>
          <Lien onPress={() => setFeuille(false)}>Annuler</Lien>
        </View>
      </Modal>
    </Page>
  );
}

const styles = StyleSheet.create((theme, rt) => ({
  profil: { flexDirection: 'row', alignItems: 'center', gap: 14, padding: 16, borderRadius: 22, borderWidth: 1.5, borderColor: theme.colors.bordCarte, backgroundColor: theme.colors.carte },
  nom: { fontFamily: theme.fonts.titre, fontSize: 22, color: theme.colors.texte },
  petit: { fontFamily: theme.fonts.texte, fontSize: 14, lineHeight: 20, color: theme.colors.texteDoux },
  voile: { flex: 1, backgroundColor: 'rgba(0,0,0,0.45)' },
  feuille: { gap: 12, padding: 24, paddingBottom: rt.insets.bottom + 20, borderTopLeftRadius: 28, borderTopRightRadius: 28, backgroundColor: theme.colors.carte, alignItems: 'stretch' },
  poignee: { alignSelf: 'center', width: 40, height: 4, borderRadius: 2, backgroundColor: theme.colors.bordCarte },
  titreFeuille: { fontFamily: theme.fonts.titre, fontSize: 24, color: theme.colors.texte },
}));
