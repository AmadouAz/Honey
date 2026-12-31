import { Text } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import { Body, H1, Illus, Page } from '@/components/page';
import { useSignIn } from '@/components/sign-in-buttons';

/** Sign-in for people who already have an account (no onboarding steps). */
export default function SignIn() {
  const { buttons, error } = useSignIn({ createCouple: false });
  return (
    <Page
      center
      footer={
        <>
          {buttons}
          {!!error && <Text style={styles.error}>{error}</Text>}
          <Text style={styles.mentions}>En continuant, tu acceptes les conditions d’utilisation et la politique de confidentialité.</Text>
        </>
      }>
      <Illus name="hearts" size={150} />
      <H1 center>Contents de te revoir</H1>
      <Body center>Connecte-toi pour retrouver votre espace et vos petits mots doux.</Body>
    </Page>
  );
}

const styles = StyleSheet.create((theme) => ({
  error: { fontFamily: theme.fonts.text, fontSize: 14, lineHeight: 20, color: theme.colors.error },
  mentions: { fontFamily: theme.fonts.text, fontSize: 14, lineHeight: 20, color: theme.colors.softText, marginTop: 4 },
}));
