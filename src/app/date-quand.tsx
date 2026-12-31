import { router } from 'expo-router';
import { useState } from 'react';

import { Bouton } from '@/components/honey-ui';
import { ChampsQuand } from '@/components/formulaire-date';
import { Corps, H1, Page } from '@/components/page';
import { dateFr, isoDepuisFr, useEtat } from '@/etat';

export default function DateQuand() {
  const { brouillon, dates, ajouterDate } = useEtat();
  const [valeur, setValeur] = useState(brouillon.date ? dateFr(brouillon.date) : '');
  const [chaqueAnnee, setChaqueAnnee] = useState(true);
  const [rappel, setRappel] = useState(true);
  const [erreur, setErreur] = useState<string>();
  const enregistrer = () => {
    const iso = isoDepuisFr(valeur);
    if (!iso) return setErreur('Entre une date au format jj/mm/aaaa');
    const premiere = dates.length === 0;
    ajouterDate({ id: String(Date.now()), type: brouillon.type ?? 'anniversaire', emoji: brouillon.emoji ?? '🎂', nom: brouillon.nom ?? 'Notre anniversaire', date: iso, chaqueAnnee, rappel });
    if (premiere) router.replace('/date-succes');
    else router.dismissTo('/nous');
  };
  return (
    <Page etape={[3, 3]} pied={<Bouton onPress={enregistrer}>Enregistrer</Bouton>}>
      <H1>C’est quand ?</H1>
      <Corps>Une date passée ou à venir : les deux marchent.</Corps>
      <ChampsQuand valeur={valeur} onValeur={(v) => { setValeur(v); setErreur(undefined); }} chaqueAnnee={chaqueAnnee} onChaqueAnnee={setChaqueAnnee} rappel={rappel} onRappel={setRappel} erreur={erreur} />
    </Page>
  );
}
