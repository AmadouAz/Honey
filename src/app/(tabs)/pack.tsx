import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withRepeat, withSequence, withTiming } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';

import { Icon } from '@/components/icon';
import { QuizBanner, Button, QuizCard, CardStack } from '@/components/honey-ui';
import { PACKS } from '@/quiz';
import { useAppState } from '@/state';

type Phase = 'choix' | 'envoyee' | 'resultat';

/** The card pulses when both answers match, shakes when they don't. */
function Reveal({ same, children }: { same: boolean; children: React.ReactNode }) {
  const x = useSharedValue(0);
  const scaleFactor = useSharedValue(1);
  useEffect(() => {
    if (same) scaleFactor.value = withRepeat(withSequence(withTiming(1.03, { duration: 500 }), withTiming(1, { duration: 500 })), 3, true);
    else x.value = withSequence(withTiming(-10, { duration: 60 }), withRepeat(withTiming(10, { duration: 100 }), 5, true), withTiming(0, { duration: 60 }));
  }, [same, x, scaleFactor]);
  const style = useAnimatedStyle(() => ({ transform: [{ translateX: x.value }, { scale: scaleFactor.value }] }));
  return <Animated.View style={[{ flex: 1 }, style]}>{children}</Animated.View>;
}

export default function Pack() {
  const { pack: id = 'entre-nous', koffi } = useLocalSearchParams<{ pack?: string; koffi?: string }>();
  const { love } = useAppState();
  const { theme } = useUnistyles();
  const pack = PACKS.find((p) => p.id === id) ?? PACKS[0];
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<Phase>('choix');
  const [choice, setChoice] = useState(0);
  const [loveAnswer, setLoveAnswer] = useState(1);
  const card = pack.cards[index % pack.cards.length];
  // The card comes from the partner: it waits for an answer, then the result shows right away.
  const received = koffi === '1' && index === 0;

  const choose = (i: number) => {
    setChoice(i);
    setLoveAnswer(Math.random() < 0.5 ? i : 1 - i);
    setPhase(received ? 'resultat' : 'envoyee');
  };
  useEffect(() => {
    if (phase !== 'envoyee') return;
    const t = setTimeout(() => setPhase('resultat'), 2500);
    return () => clearTimeout(t);
  }, [phase]);

  const next = () => {
    setIndex((i) => i + 1);
    setPhase('choix');
  };
  const cards = useMemo(
    () =>
      pack.cards.slice(index % pack.cards.length).concat(pack.cards.slice(0, index % pack.cards.length)).map((c, k) => (
        <QuizCard
          key={`${index}-${k}`}
          large
          question={c.question}
          answers={c.answers}
          onChoose={choose}
          header={received && k === 0 ? <QuizBanner title={`${love} t’a envoyé cette carte`} text="Ne le laisse pas en vu" tone="honey" /> : undefined}
        />
      )),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [index, pack, received, love],
  );
  const same = choice === loveAnswer;

  return (
    <SafeAreaView edges={['top']} style={styles.screen}>
      <View style={styles.header}>
        <Pressable accessibilityRole="button" accessibilityLabel="Retour" onPress={() => router.navigate('/quiz')} style={styles.round}>
          <Icon name="back" size={20} color={theme.colors.text} />
        </Pressable>
        <View>
          <Text style={styles.title}>{pack.title}</Text>
          <Text style={styles.under}>Une carte, deux choix.</Text>
        </View>
      </View>

      <View style={styles.zone}>
        {phase === 'choix' && <CardStack full cards={cards} />}
        {phase === 'envoyee' && <View style={styles.waiting} />}
        {phase === 'resultat' && (
          <Reveal key={`${index}-${same}`} same={same}>
            <QuizCard
              large
              cardState={same ? 'same' : 'different'}
              question={card.question}
              answers={card.answers}
              choice={choice}
              koffi={loveAnswer}
              header={<QuizBanner title={same ? 'Pareil !' : 'Pas pareil !'} text={same ? 'Vous avez choisi la même chose' : 'Chacun son choix'} tone={same ? 'aqua' : 'honey'} />}
            />
          </Reveal>
        )}
      </View>

      <View style={styles.lower}>
        {phase === 'choix' && <Text style={styles.clue}>{received ? `${love} attend ta réponse.` : '←  Glisse pour passer  →'}</Text>}
        {phase === 'envoyee' && <Text style={styles.clue}>Réponse envoyée. {love} la verra quand il aura répondu.</Text>}
        {phase === 'resultat' && (
          <>
            <Text style={styles.clue}>{same ? 'Vous vous connaissez bien.' : 'On en parle ?'}</Text>
            <Button onPress={next}>Carte suivante</Button>
          </>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create((theme) => ({
  screen: { flex: 1, backgroundColor: theme.colors.screen },
  header: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 20, paddingVertical: 12 },
  round: { width: 40, height: 40, borderRadius: 20, borderWidth: 1.5, borderColor: theme.colors.cardBorder, backgroundColor: theme.colors.card, alignItems: 'center', justifyContent: 'center' },
  title: { fontFamily: theme.fonts.title, fontSize: 24, color: theme.colors.text },
  under: { fontFamily: theme.fonts.text, fontSize: 14, color: theme.colors.softText },
  zone: { flex: 1, paddingHorizontal: 20, paddingVertical: 8 },
  waiting: { flex: 1, borderRadius: 28, borderWidth: 1.5, borderColor: theme.colors.cardBorder, backgroundColor: theme.colors.card, opacity: 0.6 },
  lower: { paddingHorizontal: 20, paddingBottom: 16, gap: 10, alignItems: 'stretch', minHeight: 60 },
  clue: { fontFamily: theme.fonts.text, fontSize: 14, textAlign: 'center', color: theme.colors.softText },
}));
