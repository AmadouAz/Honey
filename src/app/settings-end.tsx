import { router } from 'expo-router';

import { Button } from '@/components/honey-ui';
import { Body, H1, Illus, Page } from '@/components/page';
import { useAppState } from '@/state';

export default function End() {
  const { amour, maj } = useAppState();
  return (
    <Page
      retour={false}
      centre
      pied={
        <Button
          onPress={() => {
            maj({ lie: false, dates: [], coucous: [] });
            router.dismissAll();
            router.replace('/');
          }}>
          Revenir au début
        </Button>
      }>
      <Illus nom="coeurBrise" taille={140} />
      <H1 centre>C’est fini pour vous deux</H1>
      <Body centre>Votre espace a été supprimé et {amour} en a été informé. Tu pourras inviter quelqu’un d’autre quand tu seras prêt(e).</Body>
    </Page>
  );
}
