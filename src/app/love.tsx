import { router } from 'expo-router';
import { useState } from 'react';

import { Button, Field } from '@/components/honey-ui';
import { Body, H1, Page } from '@/components/page';
import { useAppState } from '@/state';

export default function Love() {
  const { love, update } = useAppState();
  const [value, setValue] = useState(love);
  const [error, setError] = useState<string>();
  const proceed = () => {
    if (!value.trim()) return setError('Entre un prénom pour continuer');
    update({ love: value.trim() });
    router.push('/since');
  };
  return (
    <Page pinFooter step={[2, 3]} footer={<Button onPress={proceed}>Continuer</Button>}>
      <H1>💞 Et ton amour ?</H1>
      <Body>Comment s’appelle ta moitié ?</Body>
      <Field label="Le prénom de ton amour" placeholder="Ex. Koffi" value={value} onChangeText={(t) => { setValue(t); setError(undefined); }} error={error} autoFocus returnKeyType="next" onSubmitEditing={proceed} />
    </Page>
  );
}
