import { router } from 'expo-router';
import { useState } from 'react';

import { Button, Field } from '@/components/honey-ui';
import { Body, H1, Page } from '@/components/page';
import { useAppState } from '@/state';

export default function Love() {
  const { amour, maj } = useAppState();
  const [valeur, setValeur] = useState(amour);
  const [erreur, setErreur] = useState<string>();
  const continuer = () => {
    if (!valeur.trim()) return setErreur('Entre un prénom pour continuer');
    maj({ amour: valeur.trim() });
    router.push('/since');
  };
  return (
    <Page etape={[2, 3]} pied={<Button onPress={continuer}>Continuer</Button>}>
      <H1>💞 Et ton amour ?</H1>
      <Body>Comment s’appelle ta moitié ?</Body>
      <Field label="Le prénom de ton amour" placeholder="Ex. Koffi" value={valeur} onChangeText={(t) => { setValeur(t); setErreur(undefined); }} erreur={erreur} autoFocus returnKeyType="next" onSubmitEditing={continuer} />
    </Page>
  );
}
