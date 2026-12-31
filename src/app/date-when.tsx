import { router } from 'expo-router';
import { useState } from 'react';

import { Button } from '@/components/honey-ui';
import { WhenFields } from '@/components/date-form';
import { Body, H1, Page } from '@/components/page';
import { dateFr, isoFromFr, useAppState } from '@/state';

export default function DateWhen() {
  const { draft, dates, addDate } = useAppState();
  const [value, setValue] = useState(draft.date ? dateFr(draft.date) : '');
  const [everyYear, setEveryYear] = useState(true);
  const [reminder, setReminder] = useState(true);
  const [error, setError] = useState<string>();
  const save = () => {
    const iso = isoFromFr(value);
    if (!iso) return setError('Entre une date au format jj/mm/aaaa');
    const first = dates.length === 0;
    addDate({ id: String(Date.now()), type: draft.type ?? 'anniversaire', emoji: draft.emoji ?? '🎂', name: draft.name ?? 'Notre anniversaire', date: iso, everyYear, reminder });
    if (first) router.replace('/date-success');
    else router.dismissTo('/us');
  };
  return (
    <Page step={[3, 3]} footer={<Button onPress={save}>Enregistrer</Button>}>
      <H1>C’est quand ?</H1>
      <Body>Une date passée ou à venir : les deux marchent.</Body>
      <WhenFields value={value} onValue={(v) => { setValue(v); setError(undefined); }} everyYear={everyYear} onEveryYear={setEveryYear} reminder={reminder} onReminder={setReminder} error={error} />
    </Page>
  );
}
