import { router } from 'expo-router';

import { AvatarPhoto, usePhotoPicker } from '@/components/photo';
import { Button, TextLink } from '@/components/honey-ui';
import { Body, H1, Page } from '@/components/page';
import { useAppState } from '@/state';

export default function Photo() {
  const { love } = useAppState();
  const choice = usePhotoPicker();
  const nextStep = (ok: boolean) => ok && router.push('/invite');
  return (
    <Page
      center
      footer={
        <>
          <Button icon="camera" onPress={async () => nextStep(await choice.take())}>
            Prendre une photo
          </Button>
          <Button variant="secondary" icon="gallery" onPress={async () => nextStep(await choice.gallery())}>
            Choisir dans la galerie
          </Button>
          <TextLink onPress={() => router.push('/invite')}>Plus tard</TextLink>
        </>
      }>
      <AvatarPhoto />
      <H1 center>Ajoute ta photo</H1>
      <Body center>{love} la verra sur votre accueil. Tu peux la changer plus tard.</Body>
    </Page>
  );
}
