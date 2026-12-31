import { router } from 'expo-router';
import { useRef, useState } from 'react';
import { Text } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import { Button, Drawing } from '@/components/honey-ui';
import { Body, H1, Page } from '@/components/page';
import { useAppState, type Stroke } from '@/state';

export default function Hello() {
  const { love, addHello } = useAppState();
  const [active, setActive] = useState(false);
  const strokes = useRef<Stroke[]>([]);
  const send = () => {
    const now = new Date();
    addHello({ id: String(now.getTime()), direction: 'sent', dayName: 'Aujourd’hui', hour: now.toTimeString().slice(0, 5), when: 'À l’instant', strokes: strokes.current });
    router.replace({ pathname: '/hello-send', params: { strokes: JSON.stringify(strokes.current) } });
  };
  return (
    <Page
      scrollable={!active}
      footer={
        <>
          <Button icon="heart" onPress={send}>
            {`Envoyer à ${love}`}
          </Button>
          <Text style={styles.compact}>{love} recevra une notification et une petite vibration.</Text>
        </>
      }>
      <H1>Un petit signe pour {love}</H1>
      <Body>Dessine un petit mot doux. Son téléphone vibrera doucement.</Body>
      <Drawing onActive={setActive} onStrokes={(t) => (strokes.current = t)} />
    </Page>
  );
}

const styles = StyleSheet.create((theme) => ({
  compact: { fontFamily: theme.fonts.text, fontSize: 14, lineHeight: 20, color: theme.colors.softText },
}));
