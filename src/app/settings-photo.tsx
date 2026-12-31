import { router } from 'expo-router';

import { Bouton } from '@/components/honey-ui';
import { Corps, Page } from '@/components/page';
import { AvatarPhoto, useChoixPhoto } from '@/components/photo';
import { useEtat } from '@/etat';

export default function ReglagesPhoto() {
  const { prenom, amour } = useEtat();
  const choix = useChoixPhoto();
  return (
    <Page
      titre="Changer de photo"
      centre
      pied={
        <>
          <Bouton variante="secondaire" onPress={() => choix.prendre()}>
            📷 Prendre une photo
          </Bouton>
          <Bouton variante="secondaire" onPress={() => choix.galerie()}>
            🖼️ Choisir dans la galerie
          </Bouton>
          <Bouton onPress={() => router.back()}>Enregistrer</Bouton>
        </>
      }>
      <AvatarPhoto lettre={prenom[0]} />
      <Corps petit centre>{amour} la verra sur ton profil.</Corps>
    </Page>
  );
}
