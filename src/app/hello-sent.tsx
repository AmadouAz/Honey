import { router } from 'expo-router';

import { Button, TextLink } from '@/components/honey-ui';
import { Body, H1, Illus, Page } from '@/components/page';
import { useAppState } from '@/state';

export default function HelloSent() {
  const { amour } = useAppState();
  return (
    <Page
      retour={false}
      centre
      pied={
        <>
          <Button variante="secondaire" onPress={() => router.dismissTo('/home')}>
            Retour à l’accueil
          </Button>
          <TextLink onPress={() => router.replace('/hello')}>En envoyer un autre</TextLink>
        </>
      }>
      <Illus nom="avion" taille={190} />
      <H1 centre>C’est parti !</H1>
      <Body centre>Ton petit signe est en route. {amour} va sentir une douce vibration.</Body>
    </Page>
  );
}
