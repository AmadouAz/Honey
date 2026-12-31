import { router, useLocalSearchParams } from 'expo-router';

import { Bouton, DessinVue } from '@/components/honey-ui';
import { Page } from '@/components/page';
import { useEtat } from '@/etat';

/** Détail d'un coucou (Souvenirs) ou ouverture depuis la notification (?notif=1). */
export default function CoucouRecu() {
  const { id, notif } = useLocalSearchParams<{ id?: string; notif?: string }>();
  const { coucous, amour } = useEtat();
  const c = coucous.find((x) => x.id === id);
  const titre = notif ? 'Awa pense à toi' : c?.sens === 'envoye' ? `Envoyé à ${amour}` : `Reçu de ${amour}`;
  const sous = notif ? 'Awa t’a envoyé un dessin · à l’instant' : c?.quand;
  return (
    <Page
      titre={titre}
      sousTitre={sous}
      pied={
        <>
          <Bouton onPress={() => router.back()}>💛 Envoyer un cœur</Bouton>
          <Bouton variante="secondaire" onPress={() => router.push('/coucou')}>
            ✏️ Répondre par un dessin
          </Bouton>
        </>
      }>
      <DessinVue traits={c?.traits} />
    </Page>
  );
}
