import { router } from 'expo-router';

import { Button } from '@/components/honey-ui';
import { Body, Page } from '@/components/page';
import { AvatarPhoto, usePhotoPicker } from '@/components/photo';
import { useAppState } from '@/state';

export default function SettingsPhoto() {
  const { prenom, amour } = useAppState();
  const choix = usePhotoPicker();
  return (
    <Page
      titre="Changer de photo"
      centre
      pied={
        <>
          <Button variante="secondaire" onPress={() => choix.prendre()}>
            📷 Prendre une photo
          </Button>
          <Button variante="secondaire" onPress={() => choix.galerie()}>
            🖼️ Choisir dans la galerie
          </Button>
          <Button onPress={() => router.back()}>Enregistrer</Button>
        </>
      }>
      <AvatarPhoto lettre={prenom[0]} />
      <Body petit centre>{amour} la verra sur ton profil.</Body>
    </Page>
  );
}
