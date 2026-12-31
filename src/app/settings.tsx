import { router } from 'expo-router';
import { useState } from 'react';
import { Modal, Pressable, Text, View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import { Button, SettingRow, TextLink, LeaveRelationship } from '@/components/honey-ui';
import { Page } from '@/components/page';
import { AvatarPhoto } from '@/components/photo';
import { useAppState } from '@/state';

export default function Settings() {
  const { prenom, amour } = useAppState();
  const [feuille, setFeuille] = useState(false);
  return (
    <Page
      titre="Réglages"
      pied={
        <>
          <Button variante="secondaire" onPress={() => setFeuille(true)}>
            Se déconnecter
          </Button>
          <LeaveRelationship onPress={() => router.push('/settings-leave')} />
        </>
      }>
      <View style={styles.profil}>
        <AvatarPhoto taille={56} lettre={prenom[0]} />
        <View>
          <Text style={styles.nom}>{prenom}</Text>
          <Text style={styles.petit}>En couple avec {amour}</Text>
        </View>
      </View>
      <SettingRow emoji="✏️" onPress={() => router.push('/settings-name')}>Changer de nom</SettingRow>
      <SettingRow emoji="📷" onPress={() => router.push('/settings-photo')}>Changer de photo</SettingRow>
      <SettingRow emoji="📄" onPress={() => router.push('/settings-terms')}>Conditions d’utilisation</SettingRow>

      <Modal visible={feuille} transparent animationType="slide" onRequestClose={() => setFeuille(false)}>
        <Pressable accessibilityLabel="Fermer" style={styles.voile} onPress={() => setFeuille(false)} />
        <View style={styles.feuille}>
          <View style={styles.poignee} />
          <Text style={styles.titreFeuille}>Te déconnecter ?</Text>
          <Text style={styles.petit}>Tu pourras te reconnecter quand tu veux. Vos souvenirs restent en sécurité.</Text>
          <Button
            onPress={() => {
              setFeuille(false);
              router.dismissAll();
              router.replace('/');
            }}>
            Se déconnecter
          </Button>
          <TextLink onPress={() => setFeuille(false)}>Annuler</TextLink>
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
