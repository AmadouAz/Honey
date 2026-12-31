import { router } from 'expo-router';
import { useUnistyles } from 'react-native-unistyles';

import { Bouton } from '@/components/honey-ui';
import { Corps, H1, Illus, Page } from '@/components/page';
import { useEtat } from '@/etat';

export default function Quitter() {
  const { amour } = useEtat();
  const { theme } = useUnistyles();
  return (
    <Page
      centre
      pied={
        <>
          <Bouton onPress={() => router.back()}>💛 Rester ensemble</Bouton>
          <Bouton variante="secondaire" couleur={theme.colors.rose} onPress={() => router.replace('/reglages-fin')}>
            Oui, quitter la relation
          </Bouton>
        </>
      }>
      <Illus nom="coeurBrise" taille={140} />
      <H1 centre>Tu es sûr(e) ?</H1>
      <Corps centre>Quitter la relation supprimera vos souvenirs, vos dates et vos réponses, pour vous deux. {amour} sera prévenu.</Corps>
    </Page>
  );
}
