import { router } from 'expo-router';

import { Bouton, CarteCouple } from '@/components/honey-ui';
import { Corps, H1, Page } from '@/components/page';
import { useEtat } from '@/etat';

export default function Relies() {
  const { prenom, amour } = useEtat();
  return (
    <Page retour={false} pied={<Bouton onPress={() => router.push('/notifs')}>Continuer</Bouton>}>
      <CarteCouple fond="chaleureux" titre={`${amour} & ${prenom}`} />
      <H1 centre>{amour} et {prenom}, vous êtes reliés !</H1>
      <Corps centre>Votre série commence aujourd’hui. Chaque jour, une question vous attend tous les deux.</Corps>
    </Page>
  );
}
