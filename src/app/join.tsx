import { router } from 'expo-router';
import { useState } from 'react';

import { Button, CoupleCard, Field, TextLink } from '@/components/honey-ui';
import { Body, H1, Page } from '@/components/page';
import { useAppState } from '@/state';

export default function Join() {
  const { uppercase } = useAppState();
  const [value, setValue] = useState('');
  const [error, setError] = useState<string>();
  return (
    <Page
      back={false}
      footer={
        <>
          <Button
            onPress={() => {
              if (!value.trim()) return setError('Entre ton prénom pour continuer');
              uppercase({ firstName: value.trim(), love: 'Awa', linked: true });
              router.push('/connected');
            }}>
            Rejoindre Awa
          </Button>
          <TextLink onPress={() => router.replace('/')}>Ce n’est pas pour moi</TextLink>
        </>
      }>
      <CoupleCard background="path" title="Toi & Awa" />
      <H1>Awa t’invite sur Honey</H1>
      <Body>Awa a déjà répondu à votre première question. Rejoins Awa pour découvrir sa réponse.</Body>
      <Field label="Ton prénom" placeholder="Ex. Koffi" value={value} onChangeText={(t) => { setValue(t); setError(undefined); }} error={error} />
    </Page>
  );
}
