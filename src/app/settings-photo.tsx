import { router } from 'expo-router';

import { Button } from '@/components/honey-ui';
import { Body, Page } from '@/components/page';
import { AvatarPhoto, usePhotoPicker } from '@/components/photo';
import { useAppState } from '@/state';

export default function SettingsPhoto() {
  const { firstName, love } = useAppState();
  const choice = usePhotoPicker();
  return (
    <Page
      title="Changer de photo"
      center
      footer={
        <>
          <Button variant="secondary" onPress={() => choice.take()}>
            📷 Prendre une photo
          </Button>
          <Button variant="secondary" onPress={() => choice.gallery()}>
            🖼️ Choisir dans la galerie
          </Button>
          <Button onPress={() => router.back()}>Enregistrer</Button>
        </>
      }>
      <AvatarPhoto letter={firstName[0]} />
      <Body compact center>{love} la verra sur ton profil.</Body>
    </Page>
  );
}
