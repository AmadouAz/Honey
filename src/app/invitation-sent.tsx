import { router } from 'expo-router';

import { Bouton, Lien } from '@/components/honey-ui';
import { Corps, H1, Illus, Page } from '@/components/page';
import { useEtat } from '@/etat';

export default function InvitationEnvoyee() {
  const { amour, maj } = useEtat();
  const fin = () => {
    maj({ lie: false });
    router.replace('/accueil');
  };
  return (
    <Page
      retour={false}
      centre
      pied={
        <>
          <Bouton onPress={fin}>Oui, me prévenir</Bouton>
          <Lien onPress={fin}>Plus tard</Lien>
        </>
      }>
      <Illus nom="enveloppe" taille={220} />
      <H1 centre>Invitation envoyée !</H1>
      <Corps centre>Active les notifications pour savoir dès que {amour} arrive et répond.</Corps>
    </Page>
  );
}
