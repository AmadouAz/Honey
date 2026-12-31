import { router, useLocalSearchParams } from 'expo-router';

import { Button, DrawingView } from '@/components/honey-ui';
import { Page } from '@/components/page';
import { useAppState } from '@/state';

/** Détail d'un coucou (Souvenirs) ou ouverture depuis la notification (?notif=1). */
export default function HelloReceived() {
  const { id, notif } = useLocalSearchParams<{ id?: string; notif?: string }>();
  const { coucous, amour } = useAppState();
  const c = coucous.find((x) => x.id === id);
  const titre = notif ? 'Awa pense à toi' : c?.sens === 'envoye' ? `Envoyé à ${amour}` : `Reçu de ${amour}`;
  const sous = notif ? 'Awa t’a envoyé un dessin · à l’instant' : c?.quand;
  return (
    <Page
      titre={titre}
      sousTitre={sous}
      pied={
        <>
          <Button onPress={() => router.back()}>💛 Envoyer un cœur</Button>
          <Button variante="secondaire" onPress={() => router.push('/hello')}>
            ✏️ Répondre par un dessin
          </Button>
        </>
      }>
      <DrawingView traits={c?.traits} />
    </Page>
  );
}
