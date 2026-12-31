import { router } from 'expo-router';
import { useUnistyles } from 'react-native-unistyles';

import { Button } from '@/components/honey-ui';
import { Body, H1, Illus, Page } from '@/components/page';
import { useAppState } from '@/state';

export default function Leave() {
  const { love, leaveCouple } = useAppState();
  const { theme } = useUnistyles();
  return (
    <Page
      center
      footer={
        <>
          <Button onPress={() => router.back()}>💛 Rester ensemble</Button>
          <Button variant="secondary" color={theme.colors.rose} onPress={async () => {
              await leaveCouple();
              router.replace('/settings-end');
            }}>
            Oui, quitter la relation
          </Button>
        </>
      }>
      <Illus name="brokenHeart" size={140} />
      <H1 center>Tu es sûr(e) ?</H1>
      <Body center>Quitter la relation supprimera vos souvenirs, vos dates et vos réponses, pour vous deux. {love} sera prévenu.</Body>
    </Page>
  );
}
