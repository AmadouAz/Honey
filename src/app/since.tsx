import { router } from 'expo-router';
import { useState } from 'react';

import { Button, DateField } from '@/components/honey-ui';
import { Body, H1, Page } from '@/components/page';
import { dateFr, isoDepuisFr, useAppState } from '@/state';

export default function Since() {
  const { depuis, maj } = useAppState();
  const [valeur, setValeur] = useState(dateFr(depuis));
  const [erreur, setErreur] = useState<string>();
  const continuer = () => {
    const iso = isoDepuisFr(valeur);
    if (!iso) return setErreur('Entre une date au format jj/mm/aaaa');
    maj({ depuis: iso });
    router.push('/question');
  };
  return (
    <Page etape={[3, 3]} pied={<Button onPress={continuer}>Continuer</Button>}>
      <H1>📖 Votre histoire</H1>
      <Body>Depuis quand êtes-vous ensemble ?</Body>
      <DateField label="Ensemble depuis" valeur={valeur} onChange={(t) => { setValeur(t); setErreur(undefined); }} erreur={erreur} />
      {!erreur && <Body petit>Pour compter vos jours ensemble. Tu peux le changer plus tard.</Body>}
    </Page>
  );
}
