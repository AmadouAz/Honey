import { router } from 'expo-router';

import { Bouton, Lien } from '@/components/honey-ui';
import { Corps, H1, Illus, Page } from '@/components/page';
import { useEtat } from '@/etat';

export default function CoucouEnvoye() {
  const { amour } = useEtat();
  return (
    <Page
      retour={false}
      centre
      pied={
        <>
          <Bouton variante="secondaire" onPress={() => router.dismissTo('/accueil')}>
            Retour à l’accueil
          </Bouton>
          <Lien onPress={() => router.replace('/coucou')}>En envoyer un autre</Lien>
        </>
      }>
      <Illus nom="avion" taille={190} />
      <H1 centre>C’est parti !</H1>
      <Corps centre>Ton petit signe est en route. {amour} va sentir une douce vibration.</Corps>
    </Page>
  );
}
