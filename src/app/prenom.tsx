import { router } from 'expo-router';
import { useState } from 'react';

import { Bouton, Champ } from '@/components/honey-ui';
import { Corps, H1, Page } from '@/components/page';
import { useEtat } from '@/etat';

export default function Prenom() {
  const { prenom, maj } = useEtat();
  const [valeur, setValeur] = useState(prenom);
  const [erreur, setErreur] = useState<string>();
  const continuer = () => {
    if (!valeur.trim()) return setErreur('Entre ton prénom pour continuer');
    maj({ prenom: valeur.trim() });
    router.push('/amour');
  };
  return (
    <Page etape={[1, 3]} pied={<Bouton onPress={continuer}>Continuer</Bouton>}>
      <H1>📇 Faisons connaissance</H1>
      <Corps>Commençons par ton prénom.</Corps>
      <Champ label="Ton prénom" placeholder="Ex. Awa" value={valeur} onChangeText={(t) => { setValeur(t); setErreur(undefined); }} erreur={erreur} autoFocus returnKeyType="next" onSubmitEditing={continuer} textContentType="givenName" />
    </Page>
  );
}
