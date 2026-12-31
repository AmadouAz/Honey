import { router } from 'expo-router';
import { useState } from 'react';

import { Button } from '@/components/honey-ui';
import { WhenFields } from '@/components/date-form';
import { Body, H1, Page } from '@/components/page';
import { dateFr, isoDepuisFr, useAppState } from '@/state';

export default function DateWhen() {
  const { brouillon, dates, ajouterDate } = useAppState();
  const [valeur, setValeur] = useState(brouillon.date ? dateFr(brouillon.date) : '');
  const [chaqueAnnee, setChaqueAnnee] = useState(true);
  const [rappel, setRappel] = useState(true);
  const [erreur, setErreur] = useState<string>();
  const enregistrer = () => {
    const iso = isoDepuisFr(valeur);
    if (!iso) return setErreur('Entre une date au format jj/mm/aaaa');
    const premiere = dates.length === 0;
    ajouterDate({ id: String(Date.now()), type: brouillon.type ?? 'anniversaire', emoji: brouillon.emoji ?? '🎂', nom: brouillon.nom ?? 'Notre anniversaire', date: iso, chaqueAnnee, rappel });
    if (premiere) router.replace('/date-success');
    else router.dismissTo('/us');
  };
  return (
    <Page etape={[3, 3]} pied={<Button onPress={enregistrer}>Enregistrer</Button>}>
      <H1>C’est quand ?</H1>
      <Body>Une date passée ou à venir : les deux marchent.</Body>
      <WhenFields valeur={valeur} onValeur={(v) => { setValeur(v); setErreur(undefined); }} chaqueAnnee={chaqueAnnee} onChaqueAnnee={setChaqueAnnee} rappel={rappel} onRappel={setRappel} erreur={erreur} />
    </Page>
  );
}
