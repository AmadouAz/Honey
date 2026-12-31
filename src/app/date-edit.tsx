import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import { Bouton, Champ, Pastille } from '@/components/honey-ui';
import { ChampsQuand } from '@/components/formulaire-date';
import { Page } from '@/components/page';
import { dateFr, isoDepuisFr, TYPES_DATE, useEtat } from '@/etat';

export default function DateModifier() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { dates, ajouterDate, retirerDate } = useEtat();
  const d = dates.find((x) => x.id === id);
  const [type, setType] = useState(d?.type ?? 'anniversaire');
  const [nom, setNom] = useState(d?.nom ?? '');
  const [valeur, setValeur] = useState(d ? dateFr(d.date) : '');
  const [chaqueAnnee, setChaqueAnnee] = useState(d?.chaqueAnnee ?? true);
  const [rappel, setRappel] = useState(d?.rappel ?? true);
  const [erreur, setErreur] = useState<string>();
  if (!d) return null;
  const enregistrer = () => {
    const iso = isoDepuisFr(valeur);
    if (!iso) return setErreur('Entre une date au format jj/mm/aaaa');
    const t = TYPES_DATE.find((x) => x.id === type)!;
    ajouterDate({ ...d, type, emoji: t.emoji, nom: nom.trim() || t.nom, date: iso, chaqueAnnee, rappel });
    router.back();
  };
  return (
    <Page
      titre="Modifier la date"
      pied={
        <>
          <Bouton onPress={enregistrer}>Enregistrer</Bouton>
          <Pressable
            accessibilityRole="button"
            onPress={() => {
              retirerDate(d.id);
              router.back();
            }}
            style={styles.retirer}>
            <Text style={styles.retirerTexte}>Retirer cette date</Text>
          </Pressable>
        </>
      }>
      <Text style={styles.label}>Type de date</Text>
      <View style={styles.pastilles}>
        {TYPES_DATE.map((t) => (
          <Pastille key={t.id} choisi={type === t.id} onPress={() => setType(t.id)}>
            {`${t.emoji} ${t.nom}`}
          </Pastille>
        ))}
      </View>
      <Champ label="Nom" value={nom} onChangeText={setNom} />
      <ChampsQuand valeur={valeur} onValeur={(v) => { setValeur(v); setErreur(undefined); }} chaqueAnnee={chaqueAnnee} onChaqueAnnee={setChaqueAnnee} rappel={rappel} onRappel={setRappel} erreur={erreur} />
    </Page>
  );
}

const styles = StyleSheet.create((theme) => ({
  label: { fontFamily: theme.fonts.texteGras, fontSize: 16, color: theme.colors.texte },
  pastilles: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  retirer: { minHeight: 48, alignItems: 'center', justifyContent: 'center' },
  retirerTexte: { fontFamily: theme.fonts.texteGras, fontSize: 16, color: theme.colors.rose, textDecorationLine: 'underline' },
}));
