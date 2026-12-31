import { router } from 'expo-router';
import { useState } from 'react';

import { Button, DateField } from '@/components/honey-ui';
import { Body, H1, Page } from '@/components/page';
import { dateFr, isoFromFr, useAppState } from '@/state';

export default function Since() {
  const { since, update } = useAppState();
  const [value, setValue] = useState(dateFr(since));
  const [error, setError] = useState<string>();
  const proceed = () => {
    const iso = isoFromFr(value);
    if (!iso) return setError('Entre une date au format jj/mm/aaaa');
    update({ since: iso });
    router.push('/question');
  };
  return (
    <Page pinFooter step={[3, 3]} footer={<Button onPress={proceed}>Continuer</Button>}>
      <H1>📖 Votre histoire</H1>
      <Body>Depuis quand êtes-vous ensemble ?</Body>
      <DateField label="Ensemble depuis" value={value} onChange={(t) => { setValue(t); setError(undefined); }} error={error} />
      {!error && <Body compact>Pour compter vos jours ensemble. Tu peux le changer plus tard.</Body>}
    </Page>
  );
}
