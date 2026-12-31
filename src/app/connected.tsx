import { router } from 'expo-router';

import { Button, CoupleCard } from '@/components/honey-ui';
import { Body, H1, Page } from '@/components/page';
import { useAppState } from '@/state';

export default function Connected() {
  const { firstName, love } = useAppState();
  return (
    <Page back={false} footer={<Button onPress={() => router.push('/notifications')}>Continuer</Button>}>
      <CoupleCard background="warm" title={`${love} & ${firstName}`} />
      <H1 center>{love} et {firstName}, vous êtes reliés !</H1>
      <Body center>Votre série commence aujourd’hui. Chaque jour, une question vous attend tous les deux.</Body>
    </Page>
  );
}
