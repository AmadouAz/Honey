import { router } from 'expo-router';

import { Button, CoupleCard } from '@/components/honey-ui';
import { Body, H1, Page } from '@/components/page';
import { useAppState } from '@/state';

export default function Connected() {
  const { prenom, amour } = useAppState();
  return (
    <Page retour={false} pied={<Button onPress={() => router.push('/notifications')}>Continuer</Button>}>
      <CoupleCard fond="chaleureux" titre={`${amour} & ${prenom}`} />
      <H1 centre>{amour} et {prenom}, vous êtes reliés !</H1>
      <Body centre>Votre série commence aujourd’hui. Chaque jour, une question vous attend tous les deux.</Body>
    </Page>
  );
}
