import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import { Button, Field, Badge } from '@/components/honey-ui';
import { WhenFields } from '@/components/date-form';
import { Page } from '@/components/page';
import { dateFr, isoFromFr, DATE_TYPES, useAppState } from '@/state';

export default function DateEdit() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { dates, addDate, removeDate } = useAppState();
  const d = dates.find((x) => x.id === id);
  const [type, setType] = useState(d?.type ?? 'anniversaire');
  const [name, setName] = useState(d?.name ?? '');
  const [value, setValue] = useState(d ? dateFr(d.date) : '');
  const [everyYear, setEveryYear] = useState(d?.everyYear ?? true);
  const [reminder, setReminder] = useState(d?.reminder ?? true);
  const [error, setError] = useState<string>();
  if (!d) return null;
  const save = () => {
    const iso = isoFromFr(value);
    if (!iso) return setError('Entre une date au format jj/mm/aaaa');
    const t = DATE_TYPES.find((x) => x.id === type)!;
    addDate({ ...d, type, emoji: t.emoji, name: name.trim() || t.name, date: iso, everyYear, reminder });
    router.back();
  };
  return (
    <Page
      title="Modifier la date"
      footer={
        <>
          <Button onPress={save}>Enregistrer</Button>
          <Pressable
            accessibilityRole="button"
            onPress={() => {
              removeDate(d.id);
              router.back();
            }}
            style={styles.remove}>
            <Text style={styles.removeText}>Retirer cette date</Text>
          </Pressable>
        </>
      }>
      <Text style={styles.label}>Type de date</Text>
      <View style={styles.badges}>
        {DATE_TYPES.map((t) => (
          <Badge key={t.id} chosen={type === t.id} onPress={() => setType(t.id)}>
            {`${t.emoji} ${t.name}`}
          </Badge>
        ))}
      </View>
      <Field label="Nom" value={name} onChangeText={setName} />
      <WhenFields value={value} onValue={(v) => { setValue(v); setError(undefined); }} everyYear={everyYear} onEveryYear={setEveryYear} reminder={reminder} onReminder={setReminder} error={error} />
    </Page>
  );
}

const styles = StyleSheet.create((theme) => ({
  label: { fontFamily: theme.fonts.boldText, fontSize: 16, color: theme.colors.text },
  badges: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  remove: { minHeight: 48, alignItems: 'center', justifyContent: 'center' },
  removeText: { fontFamily: theme.fonts.boldText, fontSize: 16, color: theme.colors.rose, textDecorationLine: 'underline' },
}));
