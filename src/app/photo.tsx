import { router } from 'expo-router';

import { AvatarPhoto, useChoixPhoto } from '@/components/photo';
import { Bouton, Lien } from '@/components/honey-ui';
import { Corps, H1, Page } from '@/components/page';
import { useEtat } from '@/etat';

export default function Photo() {
  const { amour } = useEtat();
  const choix = useChoixPhoto();
  const suite = (ok: boolean) => ok && router.push('/inviter');
  return (
    <Page
      centre
      pied={
        <>
          <Bouton icone="camera" onPress={async () => suite(await choix.prendre())}>
            Prendre une photo
          </Bouton>
          <Bouton variante="secondaire" icone="galerie" onPress={async () => suite(await choix.galerie())}>
            Choisir dans la galerie
          </Bouton>
          <Lien onPress={() => router.push('/inviter')}>Plus tard</Lien>
        </>
      }>
      <AvatarPhoto />
      <H1 centre>Ajoute ta photo</H1>
      <Corps centre>{amour} la verra sur votre accueil. Tu peux la changer plus tard.</Corps>
    </Page>
  );
}
