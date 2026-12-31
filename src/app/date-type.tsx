import { router } from 'expo-router';
import { View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import { Bouton, Pastille } from '@/components/honey-ui';
import { Corps, H1, Page } from '@/components/page';
import { TYPES_DATE, useEtat } from '@/etat';

export default function DateType() {
  const { brouillon, maj } = useEtat();
  const type = brouillon.type ?? 'anniversaire';
  const choisir = (t: (typeof TYPES_DATE)[number]) => maj({ brouillon: { ...brouillon, type: t.id, emoji: t.emoji, nom: brouillon.nom ?? (t.id === 'anniversaire' ? 'Notre anniversaire' : t.nom) } });
  return (
    <Page etape={[1, 3]} pied={<Bouton onPress={() => router.push('/date-nom')}>Continuer</Bouton>}>
      <H1>Quel type de date ?</H1>
      <Corps>Choisis ce que vous voulez fêter.</Corps>
      <View style={styles.pastilles}>
        {TYPES_DATE.map((t) => (
          <Pastille key={t.id} choisi={type === t.id} onPress={() => choisir(t)}>
            {`${t.emoji} ${t.nom}`}
          </Pastille>
        ))}
      </View>
    </Page>
  );
}

const styles = StyleSheet.create(() => ({ pastilles: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 } }));
