import { router } from 'expo-router';

import { Button, TextLink } from '@/components/honey-ui';
import { Body, H1, Illus, Page } from '@/components/page';
import { useAppState } from '@/state';

export default function InvitationSent() {
  const { love, uppercase } = useAppState();
  const end = () => {
    uppercase({ linked: false });
    router.replace('/home');
  };
  return (
    <Page
      back={false}
      center
      footer={
        <>
          <Button onPress={end}>Oui, me prévenir</Button>
          <TextLink onPress={end}>Plus tard</TextLink>
        </>
      }>
      <Illus name="envelope" size={220} />
      <H1 center>Invitation envoyée !</H1>
      <Body center>Active les notifications pour savoir dès que {love} arrive et répond.</Body>
    </Page>
  );
}
