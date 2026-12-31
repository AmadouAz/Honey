import { router } from 'expo-router';
import { useState } from 'react';

import { Button, Field } from '@/components/honey-ui';
import { Body, Page } from '@/components/page';
import { useAppState } from '@/state';

export default function SettingsName() {
  const { firstName, love, uppercase } = useAppState();
  const [value, setValue] = useState(firstName);
  const [error, setError] = useState<string>();
  const save = () => {
    if (!value.trim()) return setError('Entre ton prénom pour continuer');
    uppercase({ firstName: value.trim() });
    router.back();
  };
  return (
    <Page title="Changer de nom" footer={<Button onPress={save}>Enregistrer</Button>}>
      <Field label="Ton prénom" value={value} onChangeText={(t) => { setValue(t); setError(undefined); }} error={error} autoFocus />
      <Body compact>{love} verra ton nouveau prénom tout de suite.</Body>
    </Page>
  );
}
