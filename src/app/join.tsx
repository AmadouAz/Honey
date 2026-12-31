import { router } from 'expo-router';
import { useState } from 'react';

import { Button, CoupleCard, Field, TextLink } from '@/components/honey-ui';
import { Body, H1, Page } from '@/components/page';
import { useAppState } from '@/state';

export default function Join() {
  const { update } = useAppState();
  const [name, setName] = useState('');
  const [code, setCode] = useState('');
  const [error, setError] = useState<string>();
  const proceed = () => {
    if (!name.trim()) return setError('Entre ton prénom pour continuer');
    if (code.replace(/\s/g, '').length < 10) return setError('Entre le code d’invitation à 10 caractères');
    update({ firstName: name.trim(), joinCode: code.replace(/\s/g, '').toUpperCase() });
    router.push('/account');
  };
  return (
    <Page
      back={false}
      footer={
        <>
          <Button onPress={proceed}>Rejoindre</Button>
          <TextLink onPress={() => router.replace('/')}>Ce n’est pas pour moi</TextLink>
        </>
      }>
      <CoupleCard background="path" title="Toi & ton partenaire" />
      <H1>Ton partenaire t’invite sur Honey</H1>
      <Body>Entre le code qu’il t’a envoyé pour rejoindre votre espace à deux.</Body>
      <Field label="Ton prénom" placeholder="Ex. Koffi" value={name} onChangeText={(t) => { setName(t); setError(undefined); }} />
      <Field label="Code d’invitation" placeholder="Ex. 7K2QF9AB3C" autoCapitalize="characters" autoCorrect={false} value={code} onChangeText={(t) => { setCode(t); setError(undefined); }} error={error} />
    </Page>
  );
}
