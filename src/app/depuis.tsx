import { router } from 'expo-router';
import { useState } from 'react';

import { Bouton, ChampDate } from '@/components/honey-ui';
import { Corps, H1, Page } from '@/components/page';
import { dateFr, isoDepuisFr, useEtat } from '@/etat';

export default function Depuis() {
  const { depuis, maj } = useEtat();
  const [valeur, setValeur] = useState(dateFr(depuis));
  const [erreur, setErreur] = useState<string>();
  const continuer = () => {
    const iso = isoDepuisFr(valeur);
    if (!iso) return setErreur('Entre une date au format jj/mm/aaaa');
    maj({ depuis: iso });
    router.push('/question');
  };
  return (
    <Page etape={[3, 3]} pied={<Bouton onPress={continuer}>Continuer</Bouton>}>
      <H1>📖 Votre histoire</H1>
      <Corps>Depuis quand êtes-vous ensemble ?</Corps>
      <ChampDate label="Ensemble depuis" valeur={valeur} onChange={(t) => { setValeur(t); setErreur(undefined); }} erreur={erreur} />
      {!erreur && <Corps petit>Pour compter vos jours ensemble. Tu peux le changer plus tard.</Corps>}
    </Page>
  );
}
