import { router } from 'expo-router';

import { AvatarPhoto, usePhotoPicker } from '@/components/photo';
import { Button, TextLink } from '@/components/honey-ui';
import { Body, H1, Page } from '@/components/page';
import { useAppState } from '@/state';

export default function Photo() {
  const { amour } = useAppState();
  const choix = usePhotoPicker();
  const suite = (ok: boolean) => ok && router.push('/invite');
  return (
    <Page
      centre
      pied={
        <>
          <Button icone="camera" onPress={async () => suite(await choix.prendre())}>
            Prendre une photo
          </Button>
          <Button variante="secondaire" icone="galerie" onPress={async () => suite(await choix.galerie())}>
            Choisir dans la galerie
          </Button>
          <TextLink onPress={() => router.push('/invite')}>Plus tard</TextLink>
        </>
      }>
      <AvatarPhoto />
      <H1 centre>Ajoute ta photo</H1>
      <Body centre>{amour} la verra sur votre accueil. Tu peux la changer plus tard.</Body>
    </Page>
  );
}
