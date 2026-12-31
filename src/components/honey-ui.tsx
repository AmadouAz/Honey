import { Image } from 'expo-image';
import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { Pressable, Switch, Text, TextInput, View, type TextInputProps } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { scheduleOnRN } from 'react-native-worklets';
import Animated, { useAnimatedStyle, useReducedMotion, useSharedValue, withDelay, withRepeat, withSequence, withTiming } from 'react-native-reanimated';
import Svg, { Path } from 'react-native-svg';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';

import { Icon, type IconName } from '@/components/icon';
import { useAppState, type Stroke } from '@/state';

const useColors = () => useUnistyles().theme.colors;

/* ---------- Buttons ---------- */

/** Apple logo, tinted with the text color (Apple allows the white-with-outline style). */
export function AppleLogo({ size = 20 }: { size?: number }) {
  const c = useColors();
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" accessibilityElementsHidden>
      <Path fill={c.linkColor} d="M16.37 1.43c0 1.14-.46 2.22-1.2 3.01-.8.86-2.1 1.52-3.15 1.43-.13-1.1.42-2.27 1.14-3.03.8-.85 2.18-1.48 3.21-1.41zM20.5 17.1c-.55 1.27-.81 1.84-1.52 2.96-.99 1.57-2.39 3.52-4.12 3.54-1.54.01-1.94-1-4.03-.99-2.09.01-2.53 1.01-4.07.99-1.73-.02-3.05-1.78-4.04-3.35C.01 15.9-.28 10.9 1.43 8.27c1.21-1.87 3.12-2.96 4.92-2.96 1.83 0 2.98 1.01 4.5 1.01 1.47 0 2.36-1.01 4.49-1.01 1.6 0 3.29.87 4.5 2.38-3.95 2.17-3.31 7.8.66 9.41z" />
    </Svg>
  );
}

/** Official multicolor Google "G" mark. */
export function GoogleLogo({ size = 20 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 48 48" accessibilityElementsHidden>
      <Path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
      <Path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
      <Path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
      <Path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
    </Svg>
  );
}

type ButtonProps = {
  children: string;
  onPress?: () => void;
  variant?: 'primary' | 'secondary';
  icon?: IconName;
  /** Custom element before the label (e.g. a brand logo that must keep its colors) */
  leading?: ReactNode;
  inactive?: boolean;
  /** Overrides the outline and text color (destructive actions) */
  color?: string;
};

export function Button({ children, onPress, variant = 'primary', icon: icon, leading, inactive, color }: ButtonProps) {
  styles.useVariants({ variant });
  const c = useColors();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: !!inactive }}
      disabled={inactive}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        pressed && (variant === 'primary' ? styles.primaryButtonPressed : styles.secondaryButtonPressed),
        inactive && (variant === 'primary' ? styles.primaryButtonOff : styles.secondaryButtonOff),
        color ? { borderColor: color } : undefined,
      ]}>
      {leading}
      {icon && <Icon name={icon} size={18} color={variant === 'primary' ? c.onHoney : c.linkColor} />}
      <Text style={[styles.buttonText, color ? { color } : undefined]}>{children}</Text>
    </Pressable>
  );
}

export function TextLink({ children, onPress, inactive }: { children: string; onPress?: () => void; inactive?: boolean }) {
  return (
    <Pressable
      accessibilityRole="link"
      disabled={inactive}
      onPress={onPress}
      style={({ pressed }) => [styles.linkColor, pressed && { opacity: 0.6 }, inactive && { opacity: 0.3 }]}>
      <Text style={styles.linkText}>{children}</Text>
    </Pressable>
  );
}

/* ---------- Field: default, focus, filled, error, disabled ---------- */

export function Field({ label, error, editable = true, ...rest }: TextInputProps & { label: string; error?: string }) {
  const [focus, setFocus] = useState(false);
  const c = useColors();
  return (
    <View style={!editable && { opacity: 0.45 }}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        {...rest}
        editable={editable}
        accessibilityLabel={label}
        placeholderTextColor={c.softText}
        onFocus={() => setFocus(true)}
        onBlur={() => setFocus(false)}
        style={[styles.field, focus && styles.fieldFocus, !!error && styles.fieldError]}
      />
      {!!error && <Text style={styles.error}>{error}</Text>}
    </View>
  );
}

export function Toggle({ label, value, onChange }: { label: string; value: boolean; onChange: (v: boolean) => void }) {
  const c = useColors();
  return (
    <View style={[styles.row, { justifyContent: 'space-between', minHeight: 48 }]}>
      <Text style={styles.cardTitle}>{label}</Text>
      <Switch
        accessibilityLabel={label}
        value={value}
        onValueChange={onChange}
        trackColor={{ false: c.cardBorder, true: c.aqua }}
        thumbColor={value ? c.teal : c.softText}
      />
    </View>
  );
}

export function DateField({ label, value, onChange, error }: { label: string; value: string; onChange: (v: string) => void; error?: string }) {
  const c = useColors();
  // dd/mm/yyyy mask: keep only the digits and insert the "/".
  const mask = (t: string) => {
    const n = t.replace(/\D/g, '').slice(0, 8);
    return [n.slice(0, 2), n.slice(2, 4), n.slice(4)].filter(Boolean).join('/');
  };
  return (
    <View>
      <Text style={styles.label}>{label}</Text>
      <View>
        <TextInput
          value={value}
          onChangeText={(t) => onChange(mask(t))}
          keyboardType="number-pad"
          placeholder="jj/mm/aaaa"
          placeholderTextColor={c.softText}
          accessibilityLabel={label}
          style={[styles.field, !!error && styles.fieldError]}
        />
        <View pointerEvents="none" style={styles.fieldIcon}>
          <Icon name="calendar" size={20} color={c.linkColor} />
        </View>
      </View>
      {!!error && <Text style={styles.error}>{error}</Text>}
    </View>
  );
}

/* ---------- Choice badge and tags ---------- */

export function Badge({ children, chosen, onPress }: { children: string; chosen?: boolean; onPress?: () => void }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected: !!chosen }}
      onPress={onPress}
      style={[styles.badge, chosen && styles.badgeChosen]}>
      <Text style={[styles.badgeText, chosen && styles.badgeTextChosen]}>{children}</Text>
    </Pressable>
  );
}

export function Tag({ children, type = 'honey' }: { children: string; type?: 'honey' | 'aqua' | 'rose' }) {
  return (
    <View style={[styles.tag, styles[`tag_${type}`]]}>
      <Text style={[styles.tagText, styles[`tagText_${type}`]]}>{children}</Text>
    </View>
  );
}

/* ---------- Cards ---------- */

export function Avatar({ letter, color, size = 40, photo }: { letter?: string; color: 'honey' | 'aqua'; size?: number; photo?: string }) {
  const c = useColors();
  const honey = color === 'honey';
  return (
    <View
      style={[
        styles.avatar,
        { width: size, height: size, borderRadius: size / 2, backgroundColor: honey ? '#FFE3A3' : '#DDF1EE' },
      ]}>
      {photo ? (
        <Image source={{ uri: photo }} style={{ width: size, height: size }} />
      ) : letter ? (
        <Text style={[styles.avatarLetter, { fontSize: size * 0.4, color: honey ? c.brown : c.teal }]}>{letter}</Text>
      ) : (
        <Icon name="profile" size={size * 0.55} color={honey ? '#4A3608' : c.teal} />
      )}
    </View>
  );
}

export function CoupleAvatars({ size = 40, letters = true }: { size?: number; letters?: boolean }) {
  const { firstName, love, photo } = useAppState();
  return (
    <View style={styles.avatars}>
      <Avatar size={size} color="honey" photo={photo} letter={letters ? firstName[0]?.toUpperCase() : undefined} />
      <View style={{ marginLeft: -size * 0.25 }}>
        <Avatar size={size} color="aqua" letter={letters ? love[0]?.toUpperCase() : undefined} />
      </View>
    </View>
  );
}

const LIGHT_BACKGROUNDS = {
  warm: require('../../assets/images/couple/chaleureux.jpg'),
  night: require('../../assets/images/couple/nocturne.jpg'),
  path: require('../../assets/images/couple/chemin.jpg'),
  circle: require('../../assets/images/couple/cercle.jpg'),
};
const DARK_BACKGROUNDS = {
  warm: require('../../assets/images/couple-dark/chaleureux.jpg'),
  night: require('../../assets/images/couple-dark/nocturne.jpg'),
  path: require('../../assets/images/couple-dark/chemin.jpg'),
  circle: require('../../assets/images/couple-dark/cercle.jpg'),
};

/** Floats gently: rises and falls in a loop, each bubble with its own offset. */
function Float({ delay = 0, amplitude = 5, duration = 2200, style, children }: { delay?: number; amplitude?: number; duration?: number; style?: object; children: ReactNode }) {
  const y = useSharedValue(0);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (reduced) return;
    y.value = withDelay(
      delay,
      withRepeat(withSequence(withTiming(-amplitude, { duration }), withTiming(amplitude, { duration })), -1, true),
    );
  }, [reduced, delay, amplitude, duration, y]);
  const animated = useAnimatedStyle(() => ({ transform: [{ translateY: y.value }] }));
  return <Animated.View style={[style, animated]}>{children}</Animated.View>;
}

function Bubble({ background, color, style, delay, photo }: { background: string; color: string; style: object; delay: number; photo?: string }) {
  return (
    <Float delay={delay} amplitude={6} style={[styles.bubble, { backgroundColor: background }, style]}>
      {photo ? <Image source={{ uri: photo }} style={{ width: 86, height: 86, borderRadius: 43 }} /> : <Icon name="profile" size={40} color={color} />}
    </Float>
  );
}

export function CoupleCard({ background = 'warm', title = 'Toi & Koffi' }: { background?: keyof typeof LIGHT_BACKGROUNDS; title?: string }) {
  const { theme, rt } = useUnistyles();
  const c = theme.colors;
  const backgrounds = rt.colorScheme === 'light' ? LIGHT_BACKGROUNDS : DARK_BACKGROUNDS;
  const { photo } = useAppState();
  return (
    <View style={styles.couple}>
      <Image source={backgrounds[background]} contentFit="cover" style={StyleSheet.absoluteFill} />
      <Text style={styles.coupleTitle}>{title}</Text>
      <View style={styles.coupleGroup}>
        <Bubble background="#FFE7B8" color="#7A4E00" delay={0} photo={photo} style={{ left: 0, top: 25 }} />
        <Bubble background="#DDF3EF" color="#0B5563" delay={700} style={{ left: 58, top: 28 }} />
        <Float delay={300} amplitude={4} style={{ position: 'absolute', left: 53, top: 0 }}>
          <Icon name="heart" size={30} color={c.rose} />
        </Float>
        <Float delay={900} amplitude={4} style={{ position: 'absolute', left: 34, top: 4 }}>
          <Icon name="heart" size={18} color={c.honey} />
        </Float>
        <Float delay={1500} amplitude={4} style={{ position: 'absolute', left: 91, top: 8 }}>
          <Icon name="heart" size={20} color={c.honey} />
        </Float>
      </View>
    </View>
  );
}

export function QuestionCard({ question, note, onPress }: { question: string; note: string; onPress?: () => void }) {
  const c = useColors();
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={[styles.card, { gap: 8 }]}>
      <View style={{ alignSelf: 'flex-start' }}>
        <Tag>Question du jour</Tag>
      </View>
      <Text style={styles.cardTitle}>{question}</Text>
      <View style={styles.centeredRow}>
        <Icon name="lock" size={14} color={c.linkColor} />
        <Text style={styles.compact}>{note}</Text>
      </View>
    </Pressable>
  );
}

export function NextDate({ days, title, date, onPress }: { days: string; title: string; date: string; onPress?: () => void }) {
  const c = useColors();
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={[styles.card, styles.row]}>
      <View style={[styles.date, { backgroundColor: c.honeyTint, width: 52 }]}>
        <Text style={[styles.dateDay, { color: c.honeyText }]}>{days}</Text>
        <Text style={[styles.dateMonth, { color: c.honeyText }]}>jours</Text>
      </View>
      <View style={{ flex: 1 }}>
        <Text style={styles.cardTitle}>{title}</Text>
        <Text style={styles.compact}>{date}</Text>
      </View>
      <Icon name="chevron" size={18} color={c.softText} />
    </Pressable>
  );
}

export function InvitationCard({ onPress }: { onPress?: () => void }) {
  return (
    <View style={[styles.card, { gap: 6 }]}>
      <Text style={styles.cardTitle}>Koffi n’a pas encore rejoint</Text>
      <Text style={styles.text}>On te prévient dès que Koffi arrive.</Text>
      <View style={{ marginTop: 8 }}>
        <Button icon="send" onPress={onPress}>
          Renvoyer le lien
        </Button>
      </View>
    </View>
  );
}

export function NotificationCard({ title = 'Awa pense à toi', text = 'T’a envoyé un petit dessin', rightSide, onPress }: { title?: string; text?: string; rightSide?: ReactNode; onPress?: () => void }) {
  const c = useColors();
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={[styles.card, styles.row, { borderWidth: 1, padding: 10 }]}>
      <View style={styles.notificationIcon}>
        <Icon name="heart" size={16} color={c.onHoney} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={styles.caption}>HONEY · maintenant</Text>
        <Text style={styles.cardTitle}>{title}</Text>
        <Text style={styles.compact}>{text}</Text>
      </View>
      {rightSide ?? <Icon name="heart" size={30} color={c.rose} />}
    </Pressable>
  );
}

/* ---------- Navigation ---------- */

export type TabName = 'home' | 'memories' | 'us' | 'quiz';
const TABS: [TabName, string, IconName][] = [
  ['home', 'Accueil', 'house'],
  ['memories', 'Souvenirs', 'gallery'],
  ['us', 'Nous', 'heartOutline'],
  ['quiz', 'Quiz', 'quiz'],
];

export function BottomBar({ active, onChange, onHeart }: { active: TabName; onChange?: (o: TabName) => void; onHeart?: () => void }) {
  const c = useColors();
  const tab = ([id, name, icon]: (typeof TABS)[number]) => (
    <Pressable key={id} accessibilityRole="tab" accessibilityState={{ selected: active === id }} onPress={() => onChange?.(id)} style={styles.tab}>
      <View style={[styles.tabPill, active === id && styles.activeTab]}>
        <Icon name={icon} size={20} color={active === id ? c.linkColor : c.text} />
      </View>
      <Text style={[styles.tabName, active === id && styles.activeTabName]}>{name}</Text>
    </Pressable>
  );
  return (
    <View style={styles.bottomBar}>
      {TABS.slice(0, 2).map(tab)}
      <View style={styles.tab} />
      {TABS.slice(2).map(tab)}
      <Pressable accessibilityRole="button" accessibilityLabel="Tu me manques" onPress={onHeart} style={styles.centerHeart}>
        <Icon name="heart" size={26} color={c.onHoney} />
      </Pressable>
    </View>
  );
}

export function TopBar({ firstName, onProfile, onNotifications }: { firstName: string; onProfile?: () => void; onNotifications?: () => void }) {
  const c = useColors();
  return (
    <View style={[styles.row, { justifyContent: 'space-between' }]}>
      <View style={styles.row}>
        <RoundButton icon="profile" label="Profil" onPress={onProfile} />
        <Text style={styles.greeting}>
          {new Date().getHours() < 18 ? 'Bonjour' : 'Bonsoir'} {firstName}
        </Text>
      </View>
      <RoundButton icon="bell" label="Notifications" color={c.honey} onPress={onNotifications} />
    </View>
  );
}

export function Back({ onPress }: { onPress?: () => void }) {
  const c = useColors();
  return (
    <Pressable accessibilityRole="button" accessibilityLabel="Retour" onPress={onPress} style={styles.back}>
      <Icon name="back" size={24} color={c.text} />
    </Pressable>
  );
}

export function Progress({ step, total }: { step: number; total: number }) {
  return (
    <View style={styles.row}>
      <View style={styles.track}>
        <View style={[styles.fillColor, { width: `${(step / total) * 100}%` }]} />
      </View>
      <Text style={styles.caption}>
        Étape {step} sur {total}
      </Text>
    </View>
  );
}

/* ---------- Profile and settings ---------- */

export function RoundButton({ icon: icon, color, onPress, label }: { icon: IconName; color?: string; onPress?: () => void; label?: string }) {
  const c = useColors();
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={label ?? icon} onPress={onPress} style={styles.round}>
      <Icon name={icon} size={18} color={color ?? c.linkColor} />
    </Pressable>
  );
}

export function ProfileCard({ firstName, status, progress }: { firstName: string; status: string; progress: number }) {
  return (
    <View style={{ gap: 10 }}>
      <View style={[styles.card, styles.row]}>
        <View style={styles.photo} />
        <View>
          <Text style={styles.cardTitle}>{firstName}</Text>
          <Text style={styles.caption}>{status}</Text>
        </View>
      </View>
      <View style={styles.track}>
        <View style={[styles.fillColor, { width: `${progress * 100}%` }]} />
      </View>
    </View>
  );
}

export function SettingRow({ emoji, children, onPress }: { emoji: string; children: string; onPress?: () => void }) {
  const c = useColors();
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={[styles.card, styles.row, { minHeight: 52, paddingVertical: 8 }]}>
      <Text>{emoji}</Text>
      <Text style={[styles.cardTitle, { flex: 1 }]}>{children}</Text>
      <Icon name="chevron" size={16} color={c.softText} />
    </Pressable>
  );
}

export function LeaveRelationship({ onPress }: { onPress?: () => void }) {
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={styles.leave}>
      <Text style={styles.leaveText}>💔 Quitter la relation</Text>
    </Pressable>
  );
}

/* ---------- Lists and data ---------- */

export function ImportantDate({ dayName, monthLabel, title, delay, color, onPress }: { dayName: string; monthLabel: string; title: string; delay: string; color: 'honey' | 'rose'; onPress?: () => void }) {
  const c = useColors();
  const background = color === 'honey' ? c.honeyTint : c.roseTint;
  const text = color === 'honey' ? c.honeyText : c.roseText;
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={[styles.card, styles.row]}>
      <View style={[styles.date, { backgroundColor: background }]}>
        <Text style={[styles.dateDay, { color: text }]}>{dayName}</Text>
        <Text style={[styles.dateMonth, { color: text }]}>{monthLabel}</Text>
      </View>
      <View>
        <Text style={styles.cardTitle}>{title}</Text>
        <Text style={styles.compact}>{delay}</Text>
      </View>
    </Pressable>
  );
}

export function Stat({ value, label, color = 'honey' }: { value: string; label: string; color?: 'honey' | 'teal' | 'rose' }) {
  const c = useColors();
  const tint = { honey: c.honeyText, teal: c.linkColor, rose: c.rose }[color];
  return (
    <View style={[styles.card, styles.stat]}>
      <Text style={[styles.statValue, { color: tint }]}>{value}</Text>
      <Text style={styles.caption}>{label}</Text>
    </View>
  );
}

export function Memory({ direction, title, detail, onPress, strokes }: { direction: 'received' | 'sent'; title: string; detail: string; onPress?: () => void; strokes?: Stroke[] }) {
  const c = useColors();
  return (
    <View style={styles.row}>
      <View style={[styles.point, { backgroundColor: direction === 'received' ? c.aqua : c.honey }]} />
      <Pressable accessibilityRole="button" onPress={onPress} style={[styles.card, styles.row, { flex: 1 }]}>
        <View style={styles.thumbnail}>
          <MiniDrawing size={32} />
        </View>
        <View>
          <Text style={styles.cardTitle}>{title}</Text>
          <Text style={styles.compact}>{detail}</Text>
        </View>
      </Pressable>
    </View>
  );
}

export function PackCard({ title, detail, counter, isNew, emoji, onPress }: { title: string; detail: string; counter?: string; isNew?: boolean; emoji: string; onPress?: () => void }) {
  const c = useColors();
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={[styles.card, styles.row]}>
      <View style={[styles.thumbnail, { backgroundColor: c.aquaTint, borderWidth: 0 }]}>
        <Text style={{ fontSize: 24 }}>{emoji}</Text>
      </View>
      <View style={{ flex: 1 }}>
        <Text style={styles.cardTitle}>{title}</Text>
        <Text style={styles.compact}>{detail}</Text>
      </View>
      {counter && (
        <View style={[styles.tag, { backgroundColor: c.aquaTint }]}>
          <Text style={[styles.tagText, { color: c.linkColor }]}>{counter}</Text>
        </View>
      )}
      {isNew && (
        <View style={[styles.tag, { backgroundColor: c.honey }]}>
          <Text style={[styles.tagText, { color: c.onHoney }]}>Nouveau</Text>
        </View>
      )}
    </Pressable>
  );
}

export function CardBanner({ title, text, onPress }: { title: string; text: string; onPress?: () => void }) {
  const c = useColors();
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={[styles.banner, styles.row]}>
      <View style={{ flex: 1 }}>
        <Text style={[styles.cardTitle, { color: c.honeyText }]}>{title}</Text>
        <Text style={[styles.compact, { color: c.honeyText }]}>{text}</Text>
      </View>
      <Icon name="chevron" size={18} color={c.honey} />
    </Pressable>
  );
}

/* ---------- Drawing and actions ---------- */

function MiniDrawing({ size }: { size: number }) {
  const c = useColors();
  return (
    <Svg width={size} height={size} viewBox="0 0 64 64">
      <Path d="M32 48S14 37 14 24a9 9 0 0 1 18-5 9 9 0 0 1 18 5c0 13-18 24-18 24z" fill="none" stroke={c.rose} strokeWidth={3} strokeLinejoin="round" />
      <Path d="M8 54q12-8 24-2t24-4" fill="none" stroke={c.honey} strokeWidth={3} strokeLinecap="round" />
    </Svg>
  );
}

const WIDTH = 312;
const HEIGHT = WIDTH;

// Sample drawing from Figma (312×330 frame)
export const SAMPLE: Stroke[] = [
  { d: 'M156 228C110 195 92 165 100 140C108 112 144 108 156 134C168 108 204 112 212 140C220 165 202 195 156 228Z', color: 0, thickness: 7 },
  { d: 'M54 245Q90 225 130 238T258 233', color: 1, thickness: 6 },
  { d: 'M226 91Q228 109 246 111Q228 113 226 131Q224 113 206 111Q224 109 226 91Z', color: 4, thickness: 5 },
  { d: 'M78 95Q79 106 91 108Q79 110 78 121Q77 110 65 108Q77 106 78 95Z', color: 1, thickness: 4 },
];


/** Drawing area: square board, palette, undo and eraser. */
export function Drawing({ onActive, onStrokes }: { onActive?: (active: boolean) => void; onStrokes?: (t: Stroke[]) => void }) {
  const c = useColors();
  const [strokes, setStrokes] = useState<Stroke[]>(SAMPLE);
  const [color, setColor] = useState(0);
  const [eraser, setEraser] = useState(false);
  const [layoutWidth, setLayoutWidth] = useState(WIDTH);
  const palette = [c.rose, c.honey, c.honeyLight, c.aqua, c.teal, c.brown];
  // The eraser repaints with the board's white background.
  const tint = (t: Stroke) => (t.color < 0 ? '#FFFFFF' : palette[t.color]);

  useEffect(() => onStrokes?.(strokes), [strokes, onStrokes]);

  // The stroke in progress is always the last in the list, so undo removes it like the others.
  const panGesture = useMemo(() => {
    const point = (x: number, y: number) => {
      const k = WIDTH / layoutWidth;
      return `${(x * k).toFixed(1)} ${(y * k).toFixed(1)}`;
    };
    return Gesture.Pan()
      .runOnJS(true)
      .minDistance(0)
      .onBegin((e) => {
        const p = point(e.x, e.y);
        setStrokes((t) => [...t, { d: `M${p} L${p}`, color: eraser ? -1 : color, thickness: eraser ? 22 : 7 }]);
        onActive?.(true);
      })
      .onUpdate((e) => {
        setStrokes((t) => t.map((tr, i) => (i === t.length - 1 ? { ...tr, d: `${tr.d} L${point(e.x, e.y)}` } : tr)));
      })
      .onFinalize(() => onActive?.(false));
  }, [color, eraser, layoutWidth, onActive]);

  return (
    <View style={styles.drawing}>
      <View style={styles.row}>
        <RoundButton icon="undo" label="Annuler" onPress={() => setStrokes((t) => t.slice(0, -1))} />
        <RoundButton icon="eraser" label="Gomme" color={eraser ? c.honey : undefined} onPress={() => setEraser((g) => !g)} />
      </View>
      <View style={styles.row}>
        {palette.map((col, i) => (
          <Pressable
            key={i}
            accessibilityRole="radio"
            accessibilityLabel={`Couleur ${i + 1}`}
            accessibilityState={{ selected: color === i && !eraser }}
            onPress={() => {
              setColor(i);
              setEraser(false);
            }}
            hitSlop={6}
            style={[styles.honeyPot, { backgroundColor: col }, color === i && !eraser && { borderWidth: 3, borderColor: c.text }]}
          />
        ))}
      </View>
      <View style={styles.board} onLayout={(e) => setLayoutWidth(e.nativeEvent.layout.width)}>
        <Svg width="100%" height="100%" viewBox={`0 0 ${WIDTH} ${HEIGHT}`}>
          {strokes.map((t, i) => (
            <Path key={i} d={t.d} fill="none" stroke={tint(t)} strokeWidth={t.thickness} strokeLinecap="round" strokeLinejoin="round" />
          ))}
        </Svg>
        <GestureDetector gesture={panGesture}>
          <View style={StyleSheet.absoluteFill} />
        </GestureDetector>
      </View>
    </View>
  );
}

/** Displays a drawing (strokes) without making it editable. */
export function DrawingView({ strokes = SAMPLE }: { strokes?: Stroke[] }) {
  const c = useColors();
  const palette = [c.rose, c.honey, c.honeyLight, c.aqua, c.teal, c.brown];
  return (
    <View style={styles.board}>
      <Svg width="100%" height="100%" viewBox={`0 0 ${WIDTH} ${HEIGHT}`}>
        {strokes.map((t, i) => (
          <Path key={i} d={t.d} fill="none" stroke={t.color < 0 ? '#FFFFFF' : palette[t.color]} strokeWidth={t.thickness} strokeLinecap="round" strokeLinejoin="round" />
        ))}
      </Svg>
    </View>
  );
}

/** Banner inside a quiz card: "Same!", "Koffi sent you this card"… */
export function QuizBanner({ title, text, tone }: { title: string; text: string; tone: 'honey' | 'aqua' }) {
  const c = useColors();
  const background = tone === 'honey' ? c.honey : c.aqua;
  return (
    <View style={[styles.quizBanner, { backgroundColor: background }]}>
      <Icon name="gallery" size={20} color={c.onHoney} />
      <View style={{ flex: 1 }}>
        <Text style={[styles.cardTitle, { color: c.onHoney, fontSize: 14 }]}>{title}</Text>
        <Text style={[styles.compact, { color: c.onHoney }]}>{text}</Text>
      </View>
    </View>
  );
}

/* ---------- Quiz cards ---------- */

export type QuizCardState = 'default' | 'chosen' | 'same' | 'different';

export function QuizCard({ cardState = 'default', question, answers, onChoose, header, large, choice = 0, koffi = 1 }: { cardState?: QuizCardState; question: string; answers: [string, string]; onChoose?: (i: number) => void; header?: ReactNode; large?: boolean; choice?: number; koffi?: number }) {
  const c = useColors();
  const tag = header ?? (cardState === 'same' ? <Tag type="aqua">Pareil !</Tag> : cardState === 'different' ? <TagDifferent /> : <Tag>Entre nous</Tag>);
  const filled = { backgroundColor: c.aqua, borderColor: c.linkColor };
  const pale = { opacity: 0.45 };
  const answer = (i: number) => {
    let extra: object = {};
    let text = answers[i];
    if (cardState === 'chosen' || cardState === 'same') extra = i === choice ? filled : pale;
    if (cardState === 'different') {
      extra = i === choice ? filled : { backgroundColor: c.honeyTint, borderColor: c.honey };
      text = (i === choice ? 'Toi · ' : 'Koffi · ') + text;
    }
    const onFilled = (cardState === 'chosen' || cardState === 'same' || cardState === 'different') && i === choice;
    return (
      <Pressable key={i} accessibilityRole="button" onPress={() => onChoose?.(i)} style={[styles.answer, extra]}>
        <Text style={[styles.answerText, cardState === 'different' && i === koffi && { color: c.honeyText }, onFilled && { color: c.onHoney }]}>{text}</Text>
      </Pressable>
    );
  };
  return (
    <View style={[styles.quizCard, large && { paddingVertical: 28, flex: 1, justifyContent: 'center' }, cardState === 'same' && { borderColor: c.linkColor, borderWidth: 2.5 }, cardState === 'different' && { borderColor: c.honey, borderWidth: 2.5 }]}>
      {tag}
      <Svg width={56} height={56} viewBox="0 0 56 56">
        <Path d="M8 22a18 16 0 0 1 36 0 18 16 0 0 1-22 15L10 46l4-11A16 16 0 0 1 8 22z" fill={c.honeyTint} stroke={c.honey} strokeWidth={3} strokeLinejoin="round" />
        <Path d="M26 32s-9-5-9-11a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 6-9 11-9 11z" fill={c.rose} />
      </Svg>
      <Text style={styles.quizQuestion}>{question}</Text>
      <View style={{ alignSelf: 'stretch', gap: 10, marginTop: 8 }}>
        {answer(0)}
        {answer(1)}
      </View>
    </View>
  );
}

function TagDifferent() {
  const c = useColors();
  return (
    <View style={[styles.tag, { backgroundColor: c.honey }]}>
      <Text style={[styles.tagText, { color: c.onHoney }]}>Pas pareil !</Text>
    </View>
  );
}

const SWIPE_THRESHOLD = 90;

/** Card stack: swipe the top card left or right to move to the next one. */
export function CardStack({ cards, full }: { cards: ReactNode[]; full?: boolean }) {
  const [index, setIndex] = useState(0);
  const x = useSharedValue(0);
  const layoutWidth = useSharedValue(360);
  const next = () => {
    setIndex((i) => (i + 1) % cards.length);
    x.value = 0;
  };
  const panGesture = Gesture.Pan()
    .activeOffsetX([-12, 12])
    .onUpdate((e) => {
      x.value = e.translationX;
    })
    .onEnd((e) => {
      if (Math.abs(e.translationX) > SWIPE_THRESHOLD || Math.abs(e.velocityX) > 800) {
        const direction = e.translationX > 0 ? 1 : -1;
        x.value = withTiming(direction * layoutWidth.value, { duration: 200 }, (done) => {
          if (done) scheduleOnRN(next);
        });
      } else {
        x.value = withTiming(0, { duration: 180 });
      }
    });
  const above = useAnimatedStyle(() => ({
    transform: [{ translateX: x.value }, { rotate: `${x.value / 40}deg` }],
  }));
  const below = useAnimatedStyle(() => ({
    transform: [{ scale: 0.94 + Math.min(Math.abs(x.value) / 1000, 0.06) }, { translateY: 12 }],
  }));
  return (
    <View style={[{ paddingBottom: 18 }, full && { flex: 1 }]} onLayout={(e) => (layoutWidth.value = e.nativeEvent.layout.width)}>
      {cards.length > 1 && (
        <Animated.View style={[StyleSheet.absoluteFill, { bottom: 18 }, below]} pointerEvents="none">
          {cards[(index + 1) % cards.length]}
        </Animated.View>
      )}
      <GestureDetector gesture={panGesture}>
        <Animated.View style={[full && { flex: 1 }, above]}>{cards[index]}</Animated.View>
      </GestureDetector>
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  /* text */
  text: { fontFamily: theme.fonts.text, fontSize: 15, lineHeight: 20, color: theme.colors.softText },
  greeting: { fontFamily: theme.fonts.text, fontSize: 17, color: theme.colors.softText },
  compact: { fontFamily: theme.fonts.text, fontSize: 14, color: theme.colors.softText },
  caption: { fontFamily: theme.fonts.text, fontSize: 14, color: theme.colors.softText },
  label: { fontFamily: theme.fonts.boldText, fontSize: 16, color: theme.colors.text, marginBottom: 6 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  centeredRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },

  /* buttons */
  button: {
    minHeight: 56,
    paddingHorizontal: 22,
    borderRadius: theme.radius.button,
    borderWidth: 2,
    flexDirection: 'row',
    gap: 10,
    alignItems: 'center',
    justifyContent: 'center',
    variants: {
      variant: {
        primary: { backgroundColor: theme.colors.honey, borderColor: 'transparent' },
        secondary: { backgroundColor: 'transparent', borderColor: theme.colors.linkColor },
      },
    },
  },
  primaryButtonPressed: { backgroundColor: theme.colors.honeyPressed },
  secondaryButtonPressed: { backgroundColor: theme.colors.aquaTint },
  primaryButtonOff: { opacity: 0.4 },
  secondaryButtonOff: { opacity: 0.4 },
  buttonText: {
    fontFamily: theme.fonts.title,
    fontSize: 18,
    variants: {
      variant: { primary: { color: theme.colors.onHoney }, secondary: { color: theme.colors.linkColor } },
    },
  },
  linkColor: { minHeight: 48, paddingHorizontal: 8, alignItems: 'center', justifyContent: 'center' },
  linkText: { fontFamily: theme.fonts.boldText, fontSize: 16, color: theme.colors.linkColor, textDecorationLine: 'underline' },

  /* field */
  field: {
    minHeight: 52,
    paddingHorizontal: 16,
    borderRadius: theme.radius.field,
    borderWidth: 2,
    borderColor: theme.colors.fieldBorder,
    backgroundColor: theme.colors.field,
    fontFamily: theme.fonts.text,
    fontSize: 17,
    color: theme.colors.text,
  },
  fieldIcon: { position: 'absolute', right: 14, top: 0, bottom: 0, justifyContent: 'center' },
  fieldFocus: { borderWidth: 3 },
  fieldError: { borderColor: theme.colors.error },
  error: { fontFamily: theme.fonts.text, fontSize: 14, color: theme.colors.error, marginTop: 6 },

  /* badges, tags */
  badge: {
    minHeight: 40,
    paddingHorizontal: 16,
    borderRadius: theme.radius.pill,
    borderWidth: 2,
    borderColor: theme.colors.linkColor,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeChosen: { backgroundColor: theme.colors.honey, borderColor: theme.colors.honey },
  badgeText: { fontFamily: theme.fonts.text, fontSize: 15, color: theme.colors.text },
  badgeTextChosen: { fontFamily: theme.fonts.boldText, color: theme.colors.onHoney },
  tag: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: theme.radius.pill, alignSelf: 'flex-start' },
  tagText: { fontFamily: theme.fonts.boldText, fontSize: 14 },
  tag_honey: { backgroundColor: theme.colors.honeyTint },
  tag_aqua: { backgroundColor: theme.colors.tagAqua },
  tag_rose: { backgroundColor: theme.colors.roseTint },
  tagText_honey: { color: theme.colors.honeyText },
  tagText_aqua: { color: theme.colors.tagAquaText },
  tagText_rose: { color: theme.colors.roseText },

  /* cards */
  card: {
    padding: 16,
    borderRadius: theme.radius.card,
    borderWidth: 1.5,
    borderColor: theme.colors.cardBorder,
    backgroundColor: theme.colors.card,
  },
  cardTitle: { fontFamily: theme.fonts.boldText, fontSize: 16, color: theme.colors.text },
  avatar: { alignItems: 'center', overflow: 'hidden', justifyContent: 'center' },
  avatarLetter: { fontFamily: theme.fonts.title },
  avatars: { flexDirection: 'row', alignItems: 'center' },
  couple: {
    alignSelf: 'stretch',
    height: 213,
    borderRadius: 24,
    borderWidth: 2,
    borderColor: theme.colors.linkColor,
    backgroundColor: theme.colors.couple,
    overflow: 'hidden',
    alignItems: 'center',
    paddingTop: 24,
    gap: 10,
  },
  coupleTitle: { fontFamily: theme.fonts.title, fontSize: 26, lineHeight: 31, color: theme.colors.text },
  coupleGroup: { width: 144, height: 116 },
  bubble: {
    position: 'absolute',
    width: 86,
    height: 86,
    borderRadius: 43,
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 8 14 rgba(0,15,20,0.45)',
  },
  date: { width: 44, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  dateDay: { fontFamily: theme.fonts.title, fontSize: 16, lineHeight: 18 },
  dateMonth: { fontFamily: theme.fonts.text, fontSize: 14, lineHeight: 14 },
  notificationIcon: { width: 36, height: 36, borderRadius: 10, backgroundColor: theme.colors.honey, alignItems: 'center', justifyContent: 'center' },

  /* navigation */
  bottomBar: {
    flexDirection: 'row',
    height: 72,
    backgroundColor: theme.colors.bar,
    alignItems: 'flex-end',
    paddingBottom: 8,
    paddingHorizontal: 8,
  },
  tab: { flex: 1, alignItems: 'center', gap: 2, minHeight: 48 },
  tabPill: { width: 56, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  activeTab: { backgroundColor: theme.colors.aquaTint },
  tabName: { fontFamily: theme.fonts.text, fontSize: 14, color: theme.colors.softText },
  activeTabName: { fontFamily: theme.fonts.boldText, color: theme.colors.linkColor },
  centerHeart: {
    position: 'absolute',
    top: -26,
    alignSelf: 'center',
    left: '50%',
    marginLeft: -30,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: theme.colors.honey,
    borderWidth: 4,
    borderColor: theme.colors.bar,
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 4 12 rgba(244,165,28,0.45)',
  },
  back: { width: 48, height: 48, alignItems: 'center', justifyContent: 'center' },
  track: { flex: 1, height: 8, borderRadius: 4, backgroundColor: theme.colors.cardBorder, overflow: 'hidden' },
  fillColor: { height: '100%', borderRadius: 4, backgroundColor: theme.colors.aqua },

  /* profile */
  round: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: theme.colors.cardBorder,
    backgroundColor: theme.colors.card,
    alignItems: 'center',
    justifyContent: 'center',
  },
  photo: { width: 48, height: 48, borderRadius: 24, backgroundColor: theme.colors.onHoney },
  leave: { minHeight: 48, alignItems: 'center', justifyContent: 'center' },
  leaveText: { fontFamily: theme.fonts.boldText, fontSize: 15, color: theme.colors.rose },

  /* lists */
  stat: { flex: 1, paddingVertical: 10, paddingHorizontal: 12 },
  statValue: { fontFamily: theme.fonts.title, fontSize: 24 },
  point: { width: 14, height: 14, borderRadius: 7 },
  thumbnail: {
    width: 44,
    height: 44,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: theme.colors.cardBorder,
    backgroundColor: theme.colors.screen,
    alignItems: 'center',
    justifyContent: 'center',
  },
  banner: {
    padding: 14,
    borderRadius: theme.radius.card,
    borderWidth: 2,
    borderColor: theme.colors.honey,
    backgroundColor: theme.colors.honeyTint,
  },

  /* drawing */
  board: {
    alignSelf: 'stretch',
    aspectRatio: 1,
    borderRadius: 24,
    borderWidth: 2,
    borderColor: theme.colors.cardBorder,
    backgroundColor: '#FFFFFF',
    overflow: 'hidden',
  },
  drawing: { gap: 14 },
  honeyPot: { width: 36, height: 36, borderRadius: 18 },
  quizBanner: { alignSelf: 'stretch', flexDirection: 'row', alignItems: 'center', gap: 10, padding: 10, borderRadius: 14 },

  /* quiz */
  quizCard: {
    padding: 16,
    borderRadius: theme.radius.card,
    borderWidth: 1.5,
    borderColor: theme.colors.cardBorder,
    backgroundColor: theme.colors.card,
    alignItems: 'center',
    gap: 10,
  },
  quizQuestion: { fontFamily: theme.fonts.title, fontSize: 20, lineHeight: 26, textAlign: 'center', color: theme.colors.text },
  answer: {
    minHeight: 48,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: theme.colors.linkColor,
    backgroundColor: theme.colors.aquaTint,
    alignItems: 'center',
    justifyContent: 'center',
  },
  answerText: { fontFamily: theme.fonts.boldText, fontSize: 16, color: theme.colors.text },
  stackShadow: {
    height: 10,
    marginHorizontal: 12,
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
    backgroundColor: theme.colors.cardBorder,
    opacity: 0.6,
  },
}));
