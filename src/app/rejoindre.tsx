import { router } from 'expo-router';
import { useState } from 'react';

import { Bouton, CarteCouple, Champ, Lien } from '@/components/honey-ui';
import { Corps, H1, Page } from '@/components/page';
import { useEtat } from '@/etat';

export default function Rejoindre() {
  const { maj } = useEtat();
  const [valeur, setValeur] = useState('');
  const [erreur, setErreur] = useState<string>();
  return (
    <Page
      retour={false}
      pied={
        <>
          <Bouton
            onPress={() => {
              if (!valeur.trim()) return setErreur('Entre ton prénom pour continuer');
              maj({ prenom: valeur.trim(), amour: 'Awa', lie: true });
              router.push('/relies');
            }}>
            Rejoindre Awa
          </Bouton>
          <Lien onPress={() => router.replace('/')}>Ce n’est pas pour moi</Lien>
        </>
      }>
      <CarteCouple fond="chemin" titre="Toi & Awa" />
      <H1>Awa t’invite sur Honey</H1>
      <Corps>Awa a déjà répondu à votre première question. Rejoins Awa pour découvrir sa réponse.</Corps>
      <Champ label="Ton prénom" placeholder="Ex. Koffi" value={valeur} onChangeText={(t) => { setValeur(t); setErreur(undefined); }} erreur={erreur} />
    </Page>
  );
}
