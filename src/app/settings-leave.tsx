import { router } from 'expo-router';
import { useUnistyles } from 'react-native-unistyles';

import { Button } from '@/components/honey-ui';
import { Body, H1, Illus, Page } from '@/components/page';
import { useAppState } from '@/state';

export default function Leave() {
  const { amour } = useAppState();
  const { theme } = useUnistyles();
  return (
    <Page
      centre
      pied={
        <>
          <Button onPress={() => router.back()}>💛 Rester ensemble</Button>
          <Button variante="secondaire" couleur={theme.colors.rose} onPress={() => router.replace('/settings-end')}>
            Oui, quitter la relation
          </Button>
        </>
      }>
      <Illus nom="coeurBrise" taille={140} />
      <H1 centre>Tu es sûr(e) ?</H1>
      <Body centre>Quitter la relation supprimera vos souvenirs, vos dates et vos réponses, pour vous deux. {amour} sera prévenu.</Body>
    </Page>
  );
}
