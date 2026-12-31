import { router } from 'expo-router';
import { useState } from 'react';

import { Bouton, Champ } from '@/components/honey-ui';
import { Corps, Page } from '@/components/page';
import { useEtat } from '@/etat';

export default function ReglagesNom() {
  const { prenom, amour, maj } = useEtat();
  const [valeur, setValeur] = useState(prenom);
  const [erreur, setErreur] = useState<string>();
  const enregistrer = () => {
    if (!valeur.trim()) return setErreur('Entre ton prénom pour continuer');
    maj({ prenom: valeur.trim() });
    router.back();
  };
  return (
    <Page titre="Changer de nom" pied={<Bouton onPress={enregistrer}>Enregistrer</Bouton>}>
      <Champ label="Ton prénom" value={valeur} onChangeText={(t) => { setValeur(t); setErreur(undefined); }} erreur={erreur} autoFocus />
      <Corps petit>{amour} verra ton nouveau prénom tout de suite.</Corps>
    </Page>
  );
}
