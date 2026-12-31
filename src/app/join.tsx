import { router } from 'expo-router';
import { useState } from 'react';

import { Button, CoupleCard, Field, TextLink } from '@/components/honey-ui';
import { Body, H1, Page } from '@/components/page';
import { useAppState } from '@/state';

export default function Join() {
  const { maj } = useAppState();
  const [valeur, setValeur] = useState('');
  const [erreur, setErreur] = useState<string>();
  return (
    <Page
      retour={false}
      pied={
        <>
          <Button
            onPress={() => {
              if (!valeur.trim()) return setErreur('Entre ton prénom pour continuer');
              maj({ prenom: valeur.trim(), amour: 'Awa', lie: true });
              router.push('/connected');
            }}>
            Rejoindre Awa
          </Button>
          <TextLink onPress={() => router.replace('/')}>Ce n’est pas pour moi</TextLink>
        </>
      }>
      <CoupleCard fond="chemin" titre="Toi & Awa" />
      <H1>Awa t’invite sur Honey</H1>
      <Body>Awa a déjà répondu à votre première question. Rejoins Awa pour découvrir sa réponse.</Body>
      <Field label="Ton prénom" placeholder="Ex. Koffi" value={valeur} onChangeText={(t) => { setValeur(t); setErreur(undefined); }} erreur={erreur} />
    </Page>
  );
}
