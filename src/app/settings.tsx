import { router } from 'expo-router';
import { useState } from 'react';
import { Modal, Pressable, Text, View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import { Button, SettingRow, TextLink, LeaveRelationship } from '@/components/honey-ui';
import { Page } from '@/components/page';
import { useAuth } from '@/auth';
import { AvatarPhoto } from '@/components/photo';
import { useAppState } from '@/state';

export default function Settings() {
  const { firstName, love } = useAppState();
  const { signOut } = useAuth();
  const [sheet, setSheet] = useState(false);
  return (
    <Page
      title="Réglages"
      footer={
        <>
          <Button variant="secondary" onPress={() => setSheet(true)}>
            Se déconnecter
          </Button>
          <LeaveRelationship onPress={() => router.push('/settings-leave')} />
        </>
      }>
      <View style={styles.profile}>
        <AvatarPhoto size={56} letter={firstName[0]} />
        <View>
          <Text style={styles.name}>{firstName}</Text>
          <Text style={styles.compact}>En couple avec {love}</Text>
        </View>
      </View>
      <SettingRow emoji="✏️" onPress={() => router.push('/settings-name')}>Changer de nom</SettingRow>
      <SettingRow emoji="📷" onPress={() => router.push('/settings-photo')}>Changer de photo</SettingRow>
      <SettingRow emoji="📄" onPress={() => router.push('/settings-terms')}>Conditions d’utilisation</SettingRow>

      <Modal visible={sheet} transparent animationType="slide" onRequestClose={() => setSheet(false)}>
        <Pressable accessibilityLabel="Fermer" style={styles.veil} onPress={() => setSheet(false)} />
        <View style={styles.sheet}>
          <View style={styles.handle} />
          <Text style={styles.sheetTitle}>Te déconnecter ?</Text>
          <Text style={styles.compact}>Tu pourras te reconnecter quand tu veux. Vos souvenirs restent en sécurité.</Text>
          <Button
            onPress={async () => {
              setSheet(false);
              await signOut();
              router.dismissAll();
              router.replace('/');
            }}>
            Se déconnecter
          </Button>
          <TextLink onPress={() => setSheet(false)}>Annuler</TextLink>
        </View>
      </Modal>
    </Page>
  );
}

const styles = StyleSheet.create((theme, rt) => ({
  profile: { flexDirection: 'row', alignItems: 'center', gap: 14, padding: 16, borderRadius: 22, borderWidth: 1.5, borderColor: theme.colors.cardBorder, backgroundColor: theme.colors.card },
  name: { fontFamily: theme.fonts.title, fontSize: 22, color: theme.colors.text },
  compact: { fontFamily: theme.fonts.text, fontSize: 14, lineHeight: 20, color: theme.colors.softText },
  veil: { flex: 1, backgroundColor: 'rgba(0,0,0,0.45)' },
  sheet: { gap: 12, padding: 24, paddingBottom: rt.insets.bottom + 20, borderTopLeftRadius: 28, borderTopRightRadius: 28, backgroundColor: theme.colors.card, alignItems: 'stretch' },
  handle: { alignSelf: 'center', width: 40, height: 4, borderRadius: 2, backgroundColor: theme.colors.cardBorder },
  sheetTitle: { fontFamily: theme.fonts.title, fontSize: 24, color: theme.colors.text },
}));
