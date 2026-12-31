import { router } from 'expo-router';
import { Text, View } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';

import { Icon } from '@/components/icon';
import { Button, TextLink } from '@/components/honey-ui';
import { Body, H1, Illus, Page } from '@/components/page';

export default function Offline() {
  const { theme } = useUnistyles();
  return (
    <Page
      center
      footer={
        <>
          <Button onPress={() => router.back()}>Réessayer maintenant</Button>
          <TextLink onPress={() => router.dismissTo('/home')}>Retour à l’accueil</TextLink>
        </>
      }>
      <Illus name="dizzyPot" size={190} />
      <H1 center>Le réseau fait une pause</H1>
      <Body center>Pas de souci : ton « tu me manques » partira tout seul dès que le réseau revient.</Body>
      <View style={styles.card}>
        <Icon name="clock" size={22} color={theme.colors.linkColor} />
        <View>
          <Text style={styles.title}>En attente d’envoi</Text>
          <Text style={styles.compact}>Tu me manques, 18 h 42</Text>
        </View>
      </View>
    </Page>
  );
}

const styles = StyleSheet.create((theme) => ({
  card: { flexDirection: 'row', alignItems: 'center', gap: 12, alignSelf: 'stretch', padding: 14, borderRadius: 18, borderWidth: 1.5, borderColor: theme.colors.cardBorder, backgroundColor: theme.colors.card },
  title: { fontFamily: theme.fonts.boldText, fontSize: 16, color: theme.colors.text },
  compact: { fontFamily: theme.fonts.text, fontSize: 14, color: theme.colors.softText },
}));
