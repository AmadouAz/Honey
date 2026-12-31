import { router } from 'expo-router';

import { Button, TextLink } from '@/components/honey-ui';
import { Body, H1, Illus, Page } from '@/components/page';
import { useAppState } from '@/state';

export default function InvitationSent() {
  const { amour, maj } = useAppState();
  const fin = () => {
    maj({ lie: false });
    router.replace('/home');
  };
  return (
    <Page
      retour={false}
      centre
      pied={
        <>
          <Button onPress={fin}>Oui, me prévenir</Button>
          <TextLink onPress={fin}>Plus tard</TextLink>
        </>
      }>
      <Illus nom="enveloppe" taille={220} />
      <H1 centre>Invitation envoyée !</H1>
      <Body centre>Active les notifications pour savoir dès que {amour} arrive et répond.</Body>
    </Page>
  );
}
