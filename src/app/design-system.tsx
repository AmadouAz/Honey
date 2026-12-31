import { useState, type ReactNode } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';

import {
  CoupleAvatars,
  CardBanner,
  BottomBar,
  TopBar,
  Button,
  RoundButton,
  CoupleCard,
  InvitationCard,
  ProfileCard,
  QuestionCard,
  QuizCard,
  Field,
  Drawing,
  ImportantDate,
  SettingRow,
  TextLink,
  NotificationCard,
  PackCard,
  Badge,
  CardStack,
  NextDate,
  Progress,
  LeaveRelationship,
  Back,
  Memory,
  Stat,
  Tag,
  type TabName,
} from '@/components/honey-ui';

const COLORS = [
  'screen', 'card', 'bar', 'cardBorder', 'honey', 'honeyLight', 'teal', 'aqua', 'rose',
  'text', 'softText', 'onHoney', 'brown', 'honeyPressed', 'error',
] as const;

const TYPOGRAPHY: [string, number, 'title' | 'text' | 'boldText', string][] = [
  ['Titre/Marque 44', 44, 'title', 'Honey'],
  ['Titre/H1 30', 30, 'title', 'Awa et Koffi, vous êtes reliés !'],
  ['Titre/H2 28', 28, 'title', 'Faisons connaissance'],
  ['Titre/H3 22', 22, 'title', "Koffi n'a pas encore rejoint"],
  ['Bouton/Principal 18', 18, 'title', 'Commencer maintenant'],
  ['Corps/Texte 17', 17, 'text', 'Votre série commence aujourd’hui. Chaque jour, une question vous attend tous les deux.'],
  ['Corps/Petit 15', 15, 'text', 'Koffi la verra après avoir répondu.'],
  ['Corps/Légende 14', 14, 'text', 'Étape 1 sur 3'],
  ['Corps/Label gras 16', 16, 'boldText', 'Ton prénom'],
];

export default function DesignSystem() {
  const { theme } = useUnistyles();
  const [badge, setBadge] = useState(true);
  const [tab, setTab] = useState<TabName>('home');
  const [quiz, setQuiz] = useState(0);
  const [drawn, setDrawn] = useState(false);

  return (
    <SafeAreaView edges={['top']} style={styles.screen}>
      <ScrollView scrollEnabled={!drawn} contentContainerStyle={styles.content}>
        <Text style={styles.brand}>Design system</Text>

        <Section title="Couleurs">
          <View style={styles.grid}>
            {COLORS.map((name) => (
              <View key={name} style={styles.badgeColor}>
                <View style={[styles.sample, { backgroundColor: theme.colors[name] }]} />
                <Text style={styles.colorName}>{name}</Text>
                <Text style={styles.compact}>{theme.colors[name]}</Text>
              </View>
            ))}
          </View>
        </Section>

        <Section title="Typographie">
          {TYPOGRAPHY.map(([name, size, font, example]) => (
            <View key={name} style={{ gap: 2 }}>
              <Text style={styles.compact}>
                {name} · {font === 'title' ? 'Fredoka' : 'Atkinson'} {size}
              </Text>
              <Text style={{ fontFamily: theme.fonts[font], fontSize: size, color: theme.colors.text }}>{example}</Text>
            </View>
          ))}
          <TextLink>Plus tard</TextLink>
        </Section>

        <Section title="Boutons : 3 types × 3 états">
          <Button>Libellé du bouton</Button>
          <Button inactive>Libellé du bouton</Button>
          <Button variant="secondary">Libellé du bouton</Button>
          <Button variant="secondary" inactive>
            Libellé du bouton
          </Button>
          <View style={styles.rowGroup}>
            <TextLink>Lien</TextLink>
            <TextLink inactive>Lien</TextLink>
          </View>
        </Section>

        <Section title="Champ de saisie : 5 états">
          <Field label="Ton prénom" placeholder="Ex. Awa" />
          <Field label="Ton prénom" defaultValue="Awa" />
          <Field label="Ton prénom" placeholder="Ex. Awa" error="Entre un prénom pour continuer" />
          <Field label="Ton prénom" placeholder="Ex. Awa" editable={false} />
        </Section>

        <Section title="Pastilles de choix et tags">
          <View style={styles.rowGroup}>
            <Badge chosen={!badge} onPress={() => setBadge(false)}>
              Je pense à toi
            </Badge>
            <Badge chosen={badge} onPress={() => setBadge(true)}>
              Je pense à toi
            </Badge>
          </View>
          <View style={styles.rowGroup}>
            <Tag>Question du jour</Tag>
            <Tag type="aqua">Ensemble depuis 412 jours</Tag>
            <Tag type="rose">Pareil !</Tag>
          </View>
        </Section>

        <Section title="Cartes">
          <CoupleCard background="warm" />
          <CoupleCard background="night" />
          <CoupleCard background="path" />
          <CoupleCard background="circle" />
          <QuestionCard question="Quel petit geste de Koffi te fait toujours sourire ?" note="Koffi la verra après avoir répondu." />
          <NextDate days="167" title="✈️ Voyage à Lisbonne" date="14 juin 2027" />
          <InvitationCard />
          <NotificationCard />
        </Section>

        <Section title="Navigation">
          <View style={styles.bars}>
            <BottomBar active={tab} onChange={setTab} />
          </View>
          <TopBar firstName="Awa" />
          <Back />
          <Progress step={1} total={3} />
        </Section>

        <Section title="Profil et réglages">
          <View style={styles.rowGroup}>
            <CoupleAvatars />
            <RoundButton icon="settings" label="Réglages" />
          </View>
          <ProfileCard firstName="Awa" status="En couple avec Koffi" progress={0.7} />
          <SettingRow emoji="✏️">Changer de nom</SettingRow>
          <Button variant="secondary">Se déconnecter</Button>
          <LeaveRelationship />
        </Section>

        <Section title="Listes et données">
          <ImportantDate dayName="12" monthLabel="janv." title="Notre anniversaire" delay="dans 12 jours" color="honey" />
          <ImportantDate dayName="03" monthLabel="avr." title="Anniversaire de Koffi" delay="dans 3 mois" color="rose" />
          <Button variant="secondary">+ Ajouter une date</Button>
          <View style={styles.rowGroup}>
            <Stat value="12" label="jours de série" />
            <Stat value="48" label="cartes jouées" color="teal" />
            <Stat value="68 %" label="pareilles" color="rose" />
          </View>
          <Memory direction="received" title="Reçu de Koffi" detail="Un dessin · 21:42" />
          <Memory direction="sent" title="Envoyé à Koffi" detail="Un dessin · 18:05" />
          <PackCard emoji="💬" title="Entre nous" detail="Vos goûts, vos manies" counter="4 / 12" />
          <PackCard emoji="✈️" title="Rêves & projets" detail="Demain, à deux" isNew />
          <CardBanner title="Koffi t'a envoyé une carte" text="Ne le laisse pas sans réponse" />
        </Section>

        <Section title="Dessin et actions">
          <Drawing onActive={setDrawn} />
          <Button icon="heart">Envoyer à Koffi</Button>
        </Section>

        <Section title="Cartes de quiz">
          <QuizCard question="Tu préfères un dîner en tête-à-tête ou une sortie improvisée ?" answers={['Dîner à deux', 'Sortie improvisée']} />
          <QuizCard cardState={quiz === 0 ? 'default' : 'chosen'} onChoose={() => setQuiz(1)} question="Tu préfères un dîner en tête-à-tête ou une sortie improvisée ?" answers={['Dîner à deux', 'Sortie improvisée']} />
          <QuizCard cardState="same" question="Tu préfères un dîner en tête-à-tête ou une sortie improvisée ?" answers={['Dîner à deux', 'Sortie improvisée']} />
          <QuizCard cardState="different" question="Tu préfères un dîner en tête-à-tête ou une sortie improvisée ?" answers={['Dîner à deux', 'Sortie improvisée']} />
          <CardStack
            cards={[
              <QuizCard key="1" question="Tu préfères un dîner en tête-à-tête ou une sortie improvisée ?" answers={['Dîner à deux', 'Sortie improvisée']} />,
              <QuizCard key="2" question="Plutôt mer ou montagne pour nos prochaines vacances ?" answers={['La mer', 'La montagne']} />,
              <QuizCard key="3" question="Un film à la maison ou une soirée dehors ?" answers={['Film à la maison', 'Soirée dehors']} />,
            ]}
          />
        </Section>
      </ScrollView>
    </SafeAreaView>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {children}
    </View>
  );
}

const styles = StyleSheet.create((theme, rt) => ({
  screen: { flex: 1, backgroundColor: theme.colors.screen },
  content: { padding: 20, paddingBottom: rt.insets.bottom + 40, gap: 28 },
  brand: { fontFamily: theme.fonts.title, fontSize: 44, color: theme.colors.honey },
  section: { gap: 14 },
  sectionTitle: { fontFamily: theme.fonts.title, fontSize: 22, color: theme.colors.text },
  compact: { fontFamily: theme.fonts.text, fontSize: 14, color: theme.colors.softText },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  badgeColor: { width: '30%', flexGrow: 1, gap: 4 },
  sample: { height: 56, borderRadius: 18, borderWidth: 1.5, borderColor: theme.colors.cardBorder },
  colorName: { fontFamily: theme.fonts.boldText, fontSize: 14, color: theme.colors.text },
  rowGroup: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 10 },
  bars: { paddingTop: 30 },
}));
