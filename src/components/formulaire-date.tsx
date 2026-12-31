import { Text, View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import { ChampDate, Interrupteur, Tag } from '@/components/honey-ui';
import { isoDepuisFr, joursJusqua } from '@/etat';

type Props = {
  valeur: string;
  onValeur: (v: string) => void;
  chaqueAnnee: boolean;
  onChaqueAnnee: (v: boolean) => void;
  rappel: boolean;
  onRappel: (v: boolean) => void;
  erreur?: string;
};

/** Champ date + indication « il y a / à venir » + les deux interrupteurs. */
export function ChampsQuand({ valeur, onValeur, chaqueAnnee, onChaqueAnnee, rappel, onRappel, erreur }: Props) {
  const iso = isoDepuisFr(valeur);
  const j = iso ? joursJusqua(iso) : undefined;
  return (
    <View style={{ gap: 12 }}>
      <ChampDate label="Date" valeur={valeur} onChange={onValeur} erreur={erreur} />
      {j !== undefined && (
        <View style={styles.ligne}>
          {j > 0 && <Tag>À venir</Tag>}
          <Text style={styles.petit}>{j > 0 ? `Dans ${j} jours` : j === 0 ? 'Aujourd’hui' : `Il y a ${-j} jours`}</Text>
        </View>
      )}
      <Interrupteur label="Chaque année" valeur={chaqueAnnee} onChange={onChaqueAnnee} />
      <Interrupteur label="Me le rappeler 1 semaine avant" valeur={rappel} onChange={onRappel} />
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  ligne: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  petit: { fontFamily: theme.fonts.texte, fontSize: 14, color: theme.colors.texteDoux },
}));
