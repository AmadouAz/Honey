import { router, useLocalSearchParams } from 'expo-router';

import { Button, DrawingView } from '@/components/honey-ui';
import { Page } from '@/components/page';
import { useAppState } from '@/state';

/** Hello detail (Memories) or opened from the notification (?notif=1). */
export default function HelloReceived() {
  const { id, notification } = useLocalSearchParams<{ id?: string; notification?: string }>();
  const { hellos, love } = useAppState();
  const c = hellos.find((x) => x.id === id);
  const title = notification ? 'Awa pense à toi' : c?.direction === 'sent' ? `Envoyé à ${love}` : `Reçu de ${love}`;
  const under = notification ? 'Awa t’a envoyé un dessin · à l’instant' : c?.when;
  return (
    <Page
      title={title}
      subtitle={under}
      footer={
        <>
          <Button onPress={() => router.back()}>💛 Envoyer un cœur</Button>
          <Button variant="secondary" onPress={() => router.push('/hello')}>
            ✏️ Répondre par un dessin
          </Button>
        </>
      }>
      <DrawingView strokes={c?.strokes} />
    </Page>
  );
}
