import { router } from 'expo-router';
import { useState } from 'react';

import { Button, Field } from '@/components/honey-ui';
import { Body, H1, Page } from '@/components/page';
import { useAppState } from '@/state';

export default function FirstName() {
  const { firstName, update } = useAppState();
  const [value, setValue] = useState(firstName);
  const [error, setError] = useState<string>();
  const proceed = () => {
    if (!value.trim()) return setError('Entre ton prénom pour continuer');
    update({ firstName: value.trim() });
    router.push('/love');
  };
  return (
    <Page pinFooter step={[1, 3]} footer={<Button onPress={proceed}>Continuer</Button>}>
      <H1>📇 Faisons connaissance</H1>
      <Body>Commençons par ton prénom.</Body>
      <Field label="Ton prénom" placeholder="Ex. Awa" value={value} onChangeText={(t) => { setValue(t); setError(undefined); }} error={error} autoFocus returnKeyType="next" onSubmitEditing={proceed} textContentType="givenName" />
    </Page>
  );
}
