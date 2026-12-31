import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withRepeat, withSequence, withTiming } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';

import { Icone } from '@/components/icone';
import { BandeauQuiz, Bouton, CarteQuiz, PileCartes } from '@/components/honey-ui';
import { PACKS } from '@/quiz';
import { useEtat } from '@/etat';

type Phase = 'choix' | 'envoyee' | 'resultat';

/** La carte pulse quand c'est pareil, se secoue quand ce ne l'est pas. */
function Anime({ pareil, children }: { pareil: boolean; children: React.ReactNode }) {
  const x = useSharedValue(0);
  const echelle = useSharedValue(1);
  useEffect(() => {
    if (pareil) echelle.value = withRepeat(withSequence(withTiming(1.03, { duration: 500 }), withTiming(1, { duration: 500 })), 3, true);
    else x.value = withSequence(withTiming(-10, { duration: 60 }), withRepeat(withTiming(10, { duration: 100 }), 5, true), withTiming(0, { duration: 60 }));
  }, [pareil, x, echelle]);
  const style = useAnimatedStyle(() => ({ transform: [{ translateX: x.value }, { scale: echelle.value }] }));
  return <Animated.View style={[{ flex: 1 }, style]}>{children}</Animated.View>;
}

export default function Pack() {
  const { pack: id = 'entre-nous', koffi } = useLocalSearchParams<{ pack?: string; koffi?: string }>();
  const { amour } = useEtat();
  const { theme } = useUnistyles();
  const pack = PACKS.find((p) => p.id === id) ?? PACKS[0];
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<Phase>('choix');
  const [choix, setChoix] = useState(0);
  const [reponseAmour, setReponseAmour] = useState(1);
  const carte = pack.cartes[index % pack.cartes.length];
  // La carte vient de l'amour : elle attend une réponse, puis le résultat tombe tout de suite.
  const recue = koffi === '1' && index === 0;

  const choisir = (i: number) => {
    setChoix(i);
    setReponseAmour(Math.random() < 0.5 ? i : 1 - i);
    setPhase(recue ? 'resultat' : 'envoyee');
  };
  useEffect(() => {
    if (phase !== 'envoyee') return;
    const t = setTimeout(() => setPhase('resultat'), 2500);
    return () => clearTimeout(t);
  }, [phase]);

  const suivante = () => {
    setIndex((i) => i + 1);
    setPhase('choix');
  };
  const cartes = useMemo(
    () =>
      pack.cartes.slice(index % pack.cartes.length).concat(pack.cartes.slice(0, index % pack.cartes.length)).map((c, k) => (
        <CarteQuiz
          key={`${index}-${k}`}
          grande
          question={c.question}
          reponses={c.reponses}
          onChoisir={choisir}
          entete={recue && k === 0 ? <BandeauQuiz titre={`${amour} t’a envoyé cette carte`} texte="Ne le laisse pas en vu" ton="honey" /> : undefined}
        />
      )),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [index, pack, recue, amour],
  );
  const pareil = choix === reponseAmour;

  return (
    <SafeAreaView edges={['top']} style={styles.ecran}>
      <View style={styles.entete}>
        <Pressable accessibilityRole="button" accessibilityLabel="Retour" onPress={() => router.navigate('/quiz')} style={styles.rond}>
          <Icone nom="retour" taille={20} couleur={theme.colors.texte} />
        </Pressable>
        <View>
          <Text style={styles.titre}>{pack.titre}</Text>
          <Text style={styles.sous}>Une carte, deux choix.</Text>
        </View>
      </View>

      <View style={styles.zone}>
        {phase === 'choix' && <PileCartes plein cartes={cartes} />}
        {phase === 'envoyee' && <View style={styles.attente} />}
        {phase === 'resultat' && (
          <Anime key={`${index}-${pareil}`} pareil={pareil}>
            <CarteQuiz
              grande
              etat={pareil ? 'pareil' : 'pasPareil'}
              question={carte.question}
              reponses={carte.reponses}
              choix={choix}
              koffi={reponseAmour}
              entete={<BandeauQuiz titre={pareil ? 'Pareil !' : 'Pas pareil !'} texte={pareil ? 'Vous avez choisi la même chose' : 'Chacun son choix'} ton={pareil ? 'aqua' : 'honey'} />}
            />
          </Anime>
        )}
      </View>

      <View style={styles.bas}>
        {phase === 'choix' && <Text style={styles.indice}>{recue ? `${amour} attend ta réponse.` : '←  Glisse pour passer  →'}</Text>}
        {phase === 'envoyee' && <Text style={styles.indice}>Réponse envoyée. {amour} la verra quand il aura répondu.</Text>}
        {phase === 'resultat' && (
          <>
            <Text style={styles.indice}>{pareil ? 'Vous vous connaissez bien.' : 'On en parle ?'}</Text>
            <Bouton onPress={suivante}>Carte suivante</Bouton>
          </>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create((theme) => ({
  ecran: { flex: 1, backgroundColor: theme.colors.ecran },
  entete: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 20, paddingVertical: 12 },
  rond: { width: 40, height: 40, borderRadius: 20, borderWidth: 1.5, borderColor: theme.colors.bordCarte, backgroundColor: theme.colors.carte, alignItems: 'center', justifyContent: 'center' },
  titre: { fontFamily: theme.fonts.titre, fontSize: 24, color: theme.colors.texte },
  sous: { fontFamily: theme.fonts.texte, fontSize: 14, color: theme.colors.texteDoux },
  zone: { flex: 1, paddingHorizontal: 20, paddingVertical: 8 },
  attente: { flex: 1, borderRadius: 28, borderWidth: 1.5, borderColor: theme.colors.bordCarte, backgroundColor: theme.colors.carte, opacity: 0.6 },
  bas: { paddingHorizontal: 20, paddingBottom: 16, gap: 10, alignItems: 'stretch', minHeight: 60 },
  indice: { fontFamily: theme.fonts.texte, fontSize: 14, textAlign: 'center', color: theme.colors.texteDoux },
}));
