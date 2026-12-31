import { router } from 'expo-router';
import { useState } from 'react';

import { Bouton, Champ } from '@/components/honey-ui';
import { Corps, H1, Page } from '@/components/page';
import { useEtat } from '@/etat';

export default function Amour() {
  const { amour, maj } = useEtat();
  const [valeur, setValeur] = useState(amour);
  const [erreur, setErreur] = useState<string>();
  const continuer = () => {
    if (!valeur.trim()) return setErreur('Entre un prénom pour continuer');
    maj({ amour: valeur.trim() });
    router.push('/depuis');
  };
  return (
    <Page etape={[2, 3]} pied={<Bouton onPress={continuer}>Continuer</Bouton>}>
      <H1>💞 Et ton amour ?</H1>
      <Corps>Comment s’appelle ta moitié ?</Corps>
      <Champ label="Le prénom de ton amour" placeholder="Ex. Koffi" value={valeur} onChangeText={(t) => { setValeur(t); setErreur(undefined); }} erreur={erreur} autoFocus returnKeyType="next" onSubmitEditing={continuer} />
    </Page>
  );
}
