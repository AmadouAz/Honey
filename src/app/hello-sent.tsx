import { router } from 'expo-router';

import { Button, TextLink } from '@/components/honey-ui';
import { Body, H1, Illus, Page } from '@/components/page';
import { useAppState } from '@/state';

export default function HelloSent() {
  const { love } = useAppState();
  return (
    <Page
      back={false}
      center
      footer={
        <>
          <Button variant="secondary" onPress={() => router.dismissTo('/home')}>
            Retour à l’accueil
          </Button>
          <TextLink onPress={() => router.replace('/hello')}>En envoyer un autre</TextLink>
        </>
      }>
      <Illus name="plane" size={190} />
      <H1 center>C’est parti !</H1>
      <Body center>Ton petit signe est en route. {love} va sentir une douce vibration.</Body>
    </Page>
  );
}
