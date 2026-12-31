import { router } from 'expo-router';
import { useState } from 'react';

import { Button, Field } from '@/components/honey-ui';
import { Body, H1, Page } from '@/components/page';
import { useAppState } from '@/state';

export default function FirstName() {
  const { prenom, maj } = useAppState();
  const [valeur, setValeur] = useState(prenom);
  const [erreur, setErreur] = useState<string>();
  const continuer = () => {
    if (!valeur.trim()) return setErreur('Entre ton prénom pour continuer');
    maj({ prenom: valeur.trim() });
    router.push('/love');
  };
  return (
    <Page etape={[1, 3]} pied={<Button onPress={continuer}>Continuer</Button>}>
      <H1>📇 Faisons connaissance</H1>
      <Body>Commençons par ton prénom.</Body>
      <Field label="Ton prénom" placeholder="Ex. Awa" value={valeur} onChangeText={(t) => { setValeur(t); setErreur(undefined); }} erreur={erreur} autoFocus returnKeyType="next" onSubmitEditing={continuer} textContentType="givenName" />
    </Page>
  );
}
