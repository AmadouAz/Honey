import { router } from 'expo-router';
import { useState } from 'react';

import { Button, Field } from '@/components/honey-ui';
import { Body, Page } from '@/components/page';
import { useAppState } from '@/state';

export default function SettingsName() {
  const { prenom, amour, maj } = useAppState();
  const [valeur, setValeur] = useState(prenom);
  const [erreur, setErreur] = useState<string>();
  const enregistrer = () => {
    if (!valeur.trim()) return setErreur('Entre ton prénom pour continuer');
    maj({ prenom: valeur.trim() });
    router.back();
  };
  return (
    <Page titre="Changer de nom" pied={<Button onPress={enregistrer}>Enregistrer</Button>}>
      <Field label="Ton prénom" value={valeur} onChangeText={(t) => { setValeur(t); setErreur(undefined); }} erreur={erreur} autoFocus />
      <Body petit>{amour} verra ton nouveau prénom tout de suite.</Body>
    </Page>
  );
}
