import { router } from 'expo-router';
import { useRef, useState } from 'react';
import { Text } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import { Button, Drawing } from '@/components/honey-ui';
import { Body, H1, Page } from '@/components/page';
import { useAppState, type Trait } from '@/state';

export default function Hello() {
  const { amour, ajouterCoucou } = useAppState();
  const [actif, setActif] = useState(false);
  const traits = useRef<Trait[]>([]);
  const envoyer = () => {
    const maintenant = new Date();
    ajouterCoucou({ id: String(maintenant.getTime()), sens: 'envoye', jour: 'Aujourd’hui', heure: maintenant.toTimeString().slice(0, 5), quand: 'À l’instant', traits: traits.current });
    router.replace({ pathname: '/hello-send', params: { traits: JSON.stringify(traits.current) } });
  };
  return (
    <Page
      defile={!actif}
      pied={
        <>
          <Button icone="coeur" onPress={envoyer}>
            {`Envoyer à ${amour}`}
          </Button>
          <Text style={styles.petit}>{amour} recevra une notification et une petite vibration.</Text>
        </>
      }>
      <H1>Un petit signe pour {amour}</H1>
      <Body>Dessine un petit mot doux. Son téléphone vibrera doucement.</Body>
      <Drawing onActif={setActif} onTraits={(t) => (traits.current = t)} />
    </Page>
  );
}

const styles = StyleSheet.create((theme) => ({
  petit: { fontFamily: theme.fonts.texte, fontSize: 14, lineHeight: 20, color: theme.colors.texteDoux },
}));
