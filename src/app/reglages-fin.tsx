import { router } from 'expo-router';

import { Bouton } from '@/components/honey-ui';
import { Corps, H1, Illus, Page } from '@/components/page';
import { useEtat } from '@/etat';

export default function Fin() {
  const { amour, maj } = useEtat();
  return (
    <Page
      retour={false}
      centre
      pied={
        <Bouton
          onPress={() => {
            maj({ lie: false, dates: [], coucous: [] });
            router.dismissAll();
            router.replace('/');
          }}>
          Revenir au début
        </Bouton>
      }>
      <Illus nom="coeurBrise" taille={140} />
      <H1 centre>C’est fini pour vous deux</H1>
      <Corps centre>Votre espace a été supprimé et {amour} en a été informé. Tu pourras inviter quelqu’un d’autre quand tu seras prêt(e).</Corps>
    </Page>
  );
}
