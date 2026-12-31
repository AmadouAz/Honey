import { Text, View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import { DateField, Toggle, Tag } from '@/components/honey-ui';
import { isoFromFr, daysUntil } from '@/state';

type Props = {
  value: string;
  onValue: (v: string) => void;
  everyYear: boolean;
  onEveryYear: (v: boolean) => void;
  reminder: boolean;
  onReminder: (v: boolean) => void;
  error?: string;
};

/** Date field + "ago / upcoming" hint + the two toggles. */
export function WhenFields({ value, onValue, everyYear, onEveryYear, reminder, onReminder, error }: Props) {
  const iso = isoFromFr(value);
  const j = iso ? daysUntil(iso) : undefined;
  return (
    <View style={{ gap: 12 }}>
      <DateField label="Date" value={value} onChange={onValue} error={error} />
      {j !== undefined && (
        <View style={styles.row}>
          {j > 0 && <Tag>À venir</Tag>}
          <Text style={styles.compact}>{j > 0 ? `Dans ${j} jours` : j === 0 ? 'Aujourd’hui' : `Il y a ${-j} jours`}</Text>
        </View>
      )}
      <Toggle label="Chaque année" value={everyYear} onChange={onEveryYear} />
      <Toggle label="Me le rappeler 1 semaine avant" value={reminder} onChange={onReminder} />
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  compact: { fontFamily: theme.fonts.text, fontSize: 14, color: theme.colors.softText },
}));
