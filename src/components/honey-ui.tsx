import { Image } from 'expo-image';
import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { Pressable, Switch, Text, TextInput, View, type TextInputProps } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { scheduleOnRN } from 'react-native-worklets';
import Animated, { useAnimatedStyle, useReducedMotion, useSharedValue, withDelay, withRepeat, withSequence, withTiming } from 'react-native-reanimated';
import Svg, { Path } from 'react-native-svg';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';

import { Icone, type IconeNom } from '@/components/icone';
import type { Trait } from '@/etat';

const useCouleurs = () => useUnistyles().theme.colors;

/* ---------- Boutons ---------- */

type BoutonProps = {
  children: string;
  onPress?: () => void;
  variante?: 'principal' | 'secondaire';
  icone?: IconeNom;
  desactive?: boolean;
  /** Remplace la couleur du contour et du texte (actions destructrices) */
  couleur?: string;
};

export function Bouton({ children, onPress, variante = 'principal', icone, desactive, couleur }: BoutonProps) {
  styles.useVariants({ variante });
  const c = useCouleurs();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: !!desactive }}
      disabled={desactive}
      onPress={onPress}
      style={({ pressed }) => [
        styles.bouton,
        pressed && (variante === 'principal' ? styles.boutonPrincipalAppuye : styles.boutonSecondaireAppuye),
        desactive && (variante === 'principal' ? styles.boutonPrincipalOff : styles.boutonSecondaireOff),
        couleur ? { borderColor: couleur } : undefined,
      ]}>
      {icone && <Icone nom={icone} taille={18} couleur={variante === 'principal' ? c.surMiel : c.lien} />}
      <Text style={[styles.boutonTexte, couleur ? { color: couleur } : undefined]}>{children}</Text>
    </Pressable>
  );
}

export function Lien({ children, onPress, desactive }: { children: string; onPress?: () => void; desactive?: boolean }) {
  return (
    <Pressable
      accessibilityRole="link"
      disabled={desactive}
      onPress={onPress}
      style={({ pressed }) => [styles.lien, pressed && { opacity: 0.6 }, desactive && { opacity: 0.3 }]}>
      <Text style={styles.lienTexte}>{children}</Text>
    </Pressable>
  );
}

/* ---------- Champ : défaut, focus, rempli, erreur, désactivé ---------- */

export function Champ({ label, erreur, editable = true, ...rest }: TextInputProps & { label: string; erreur?: string }) {
  const [focus, setFocus] = useState(false);
  const c = useCouleurs();
  return (
    <View style={!editable && { opacity: 0.45 }}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        {...rest}
        editable={editable}
        accessibilityLabel={label}
        placeholderTextColor={c.texteDoux}
        onFocus={() => setFocus(true)}
        onBlur={() => setFocus(false)}
        style={[styles.champ, focus && styles.champFocus, !!erreur && styles.champErreur]}
      />
      {!!erreur && <Text style={styles.erreur}>{erreur}</Text>}
    </View>
  );
}

export function Interrupteur({ label, valeur, onChange }: { label: string; valeur: boolean; onChange: (v: boolean) => void }) {
  const c = useCouleurs();
  return (
    <View style={[styles.ligne, { justifyContent: 'space-between', minHeight: 48 }]}>
      <Text style={styles.carteTitre}>{label}</Text>
      <Switch
        accessibilityLabel={label}
        value={valeur}
        onValueChange={onChange}
        trackColor={{ false: c.bordCarte, true: c.aqua }}
        thumbColor={valeur ? c.teal : c.texteDoux}
      />
    </View>
  );
}

export function ChampDate({ label, valeur, onChange, erreur }: { label: string; valeur: string; onChange: (v: string) => void; erreur?: string }) {
  const c = useCouleurs();
  // Masque jj/mm/aaaa : on ne garde que les chiffres et on place les « / ».
  const masque = (t: string) => {
    const n = t.replace(/\D/g, '').slice(0, 8);
    return [n.slice(0, 2), n.slice(2, 4), n.slice(4)].filter(Boolean).join('/');
  };
  return (
    <View>
      <Text style={styles.label}>{label}</Text>
      <View>
        <TextInput
          value={valeur}
          onChangeText={(t) => onChange(masque(t))}
          keyboardType="number-pad"
          placeholder="jj/mm/aaaa"
          placeholderTextColor={c.texteDoux}
          accessibilityLabel={label}
          style={[styles.champ, !!erreur && styles.champErreur]}
        />
        <View pointerEvents="none" style={styles.iconeChamp}>
          <Icone nom="calendrier" taille={20} couleur={c.lien} />
        </View>
      </View>
      {!!erreur && <Text style={styles.erreur}>{erreur}</Text>}
    </View>
  );
}

/* ---------- Pastille de choix et tags ---------- */

export function Pastille({ children, choisi, onPress }: { children: string; choisi?: boolean; onPress?: () => void }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected: !!choisi }}
      onPress={onPress}
      style={[styles.pastille, choisi && styles.pastilleChoisie]}>
      <Text style={[styles.pastilleTexte, choisi && styles.pastilleTexteChoisie]}>{children}</Text>
    </Pressable>
  );
}

export function Tag({ children, type = 'honey' }: { children: string; type?: 'honey' | 'aqua' | 'rose' }) {
  return (
    <View style={[styles.tag, styles[`tag_${type}`]]}>
      <Text style={[styles.tagTexte, styles[`tagTexte_${type}`]]}>{children}</Text>
    </View>
  );
}

/* ---------- Cartes ---------- */

export function Avatar({ lettre, couleur, taille = 40 }: { lettre?: string; couleur: 'honey' | 'aqua'; taille?: number }) {
  const c = useCouleurs();
  const honey = couleur === 'honey';
  return (
    <View
      style={[
        styles.avatar,
        { width: taille, height: taille, borderRadius: taille / 2, backgroundColor: honey ? '#FFE3A3' : '#DDF1EE' },
      ]}>
      {lettre ? (
        <Text style={[styles.avatarLettre, { fontSize: taille * 0.4, color: honey ? c.brun : c.teal }]}>{lettre}</Text>
      ) : (
        <Icone nom="profil" taille={taille * 0.55} couleur={honey ? '#4A3608' : c.teal} />
      )}
    </View>
  );
}

export function AvatarsCouple({ taille = 40, lettres = true }: { taille?: number; lettres?: boolean }) {
  return (
    <View style={styles.avatars}>
      <Avatar taille={taille} couleur="honey" lettre={lettres ? 'A' : undefined} />
      <View style={{ marginLeft: -taille * 0.25 }}>
        <Avatar taille={taille} couleur="aqua" lettre={lettres ? 'K' : undefined} />
      </View>
    </View>
  );
}

const FONDS_CLAIR = {
  chaleureux: require('../../assets/images/couple/chaleureux.jpg'),
  nocturne: require('../../assets/images/couple/nocturne.jpg'),
  chemin: require('../../assets/images/couple/chemin.jpg'),
  cercle: require('../../assets/images/couple/cercle.jpg'),
};
const FONDS_SOMBRE = {
  chaleureux: require('../../assets/images/couple-dark/chaleureux.jpg'),
  nocturne: require('../../assets/images/couple-dark/nocturne.jpg'),
  chemin: require('../../assets/images/couple-dark/chemin.jpg'),
  cercle: require('../../assets/images/couple-dark/cercle.jpg'),
};

/** Flotte doucement : monte et descend en boucle, chaque bulle avec son décalage. */
function Flotte({ delai = 0, amplitude = 5, duree = 2200, style, children }: { delai?: number; amplitude?: number; duree?: number; style?: object; children: ReactNode }) {
  const y = useSharedValue(0);
  const reduit = useReducedMotion();
  useEffect(() => {
    if (reduit) return;
    y.value = withDelay(
      delai,
      withRepeat(withSequence(withTiming(-amplitude, { duration: duree }), withTiming(amplitude, { duration: duree })), -1, true),
    );
  }, [reduit, delai, amplitude, duree, y]);
  const anime = useAnimatedStyle(() => ({ transform: [{ translateY: y.value }] }));
  return <Animated.View style={[style, anime]}>{children}</Animated.View>;
}

function Bulle({ fond, couleur, style, delai }: { fond: string; couleur: string; style: object; delai: number }) {
  return (
    <Flotte delai={delai} amplitude={6} style={[styles.bulle, { backgroundColor: fond }, style]}>
      <Icone nom="profil" taille={40} couleur={couleur} />
    </Flotte>
  );
}

export function CarteCouple({ fond = 'chaleureux', titre = 'Toi & Koffi' }: { fond?: keyof typeof FONDS_CLAIR; titre?: string }) {
  const { theme, rt } = useUnistyles();
  const c = theme.colors;
  const fonds = rt.colorScheme === 'light' ? FONDS_CLAIR : FONDS_SOMBRE;
  return (
    <View style={styles.couple}>
      <Image source={fonds[fond]} contentFit="cover" style={StyleSheet.absoluteFill} />
      <Text style={styles.coupleTitre}>{titre}</Text>
      <View style={styles.coupleGroupe}>
        <Bulle fond="#FFE7B8" couleur="#7A4E00" delai={0} style={{ left: 0, top: 25 }} />
        <Bulle fond="#DDF3EF" couleur="#0B5563" delai={700} style={{ left: 58, top: 28 }} />
        <Flotte delai={300} amplitude={4} style={{ position: 'absolute', left: 53, top: 0 }}>
          <Icone nom="coeur" taille={30} couleur={c.rose} />
        </Flotte>
        <Flotte delai={900} amplitude={4} style={{ position: 'absolute', left: 34, top: 4 }}>
          <Icone nom="coeur" taille={18} couleur={c.miel} />
        </Flotte>
        <Flotte delai={1500} amplitude={4} style={{ position: 'absolute', left: 91, top: 8 }}>
          <Icone nom="coeur" taille={20} couleur={c.miel} />
        </Flotte>
      </View>
    </View>
  );
}

export function CarteQuestion({ question, note, onPress }: { question: string; note: string; onPress?: () => void }) {
  const c = useCouleurs();
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={[styles.carte, { gap: 8 }]}>
      <View style={{ alignSelf: 'flex-start' }}>
        <Tag>Question du jour</Tag>
      </View>
      <Text style={styles.carteTitre}>{question}</Text>
      <View style={styles.ligneCentree}>
        <Icone nom="cadenas" taille={14} couleur={c.lien} />
        <Text style={styles.petit}>{note}</Text>
      </View>
    </Pressable>
  );
}

export function ProchaineDate({ jours, titre, date, onPress }: { jours: string; titre: string; date: string; onPress?: () => void }) {
  const c = useCouleurs();
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={[styles.carte, styles.ligne]}>
      <View style={[styles.date, { backgroundColor: c.mielTeinte, width: 52 }]}>
        <Text style={[styles.dateJour, { color: c.texteMiel }]}>{jours}</Text>
        <Text style={[styles.dateMois, { color: c.texteMiel }]}>jours</Text>
      </View>
      <View style={{ flex: 1 }}>
        <Text style={styles.carteTitre}>{titre}</Text>
        <Text style={styles.petit}>{date}</Text>
      </View>
      <Icone nom="chevron" taille={18} couleur={c.texteDoux} />
    </Pressable>
  );
}

export function CarteInvitation({ onPress }: { onPress?: () => void }) {
  return (
    <View style={[styles.carte, { gap: 6 }]}>
      <Text style={styles.carteTitre}>Koffi n’a pas encore rejoint</Text>
      <Text style={styles.texte}>On te prévient dès que Koffi arrive.</Text>
      <View style={{ marginTop: 8 }}>
        <Bouton icone="envoyer" onPress={onPress}>
          Renvoyer le lien
        </Bouton>
      </View>
    </View>
  );
}

export function Notification({ titre = 'Awa pense à toi', texte = 'T’a envoyé un petit dessin', droite, onPress }: { titre?: string; texte?: string; droite?: ReactNode; onPress?: () => void }) {
  const c = useCouleurs();
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={[styles.carte, styles.ligne, { borderWidth: 1, padding: 10 }]}>
      <View style={styles.notifIcone}>
        <Icone nom="coeur" taille={16} couleur={c.surMiel} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={styles.legende}>HONEY · maintenant</Text>
        <Text style={styles.carteTitre}>{titre}</Text>
        <Text style={styles.petit}>{texte}</Text>
      </View>
      {droite ?? <Icone nom="coeur" taille={30} couleur={c.rose} />}
    </Pressable>
  );
}

/* ---------- Navigation ---------- */

export type Onglet = 'accueil' | 'souvenirs' | 'nous' | 'quiz';
const ONGLETS: [Onglet, string, IconeNom][] = [
  ['accueil', 'Accueil', 'maison'],
  ['souvenirs', 'Souvenirs', 'galerie'],
  ['nous', 'Nous', 'coeurContour'],
  ['quiz', 'Quiz', 'quiz'],
];

export function BarreBas({ actif, onChange, onCoeur }: { actif: Onglet; onChange?: (o: Onglet) => void; onCoeur?: () => void }) {
  const c = useCouleurs();
  const onglet = ([id, nom, icone]: (typeof ONGLETS)[number]) => (
    <Pressable key={id} accessibilityRole="tab" accessibilityState={{ selected: actif === id }} onPress={() => onChange?.(id)} style={styles.onglet}>
      <View style={[styles.ongletPilule, actif === id && styles.ongletActif]}>
        <Icone nom={icone} taille={20} couleur={actif === id ? c.lien : c.texte} />
      </View>
      <Text style={[styles.ongletNom, actif === id && styles.ongletNomActif]}>{nom}</Text>
    </Pressable>
  );
  return (
    <View style={styles.barreBas}>
      {ONGLETS.slice(0, 2).map(onglet)}
      <View style={styles.onglet} />
      {ONGLETS.slice(2).map(onglet)}
      <Pressable accessibilityRole="button" accessibilityLabel="Tu me manques" onPress={onCoeur} style={styles.coeurCentre}>
        <Icone nom="coeur" taille={26} couleur={c.surMiel} />
      </Pressable>
    </View>
  );
}

export function BarreHaut({ prenom, onProfil, onNotifs }: { prenom: string; onProfil?: () => void; onNotifs?: () => void }) {
  const c = useCouleurs();
  return (
    <View style={[styles.ligne, { justifyContent: 'space-between' }]}>
      <View style={styles.ligne}>
        <BoutonRond icone="profil" label="Profil" onPress={onProfil} />
        <Text style={styles.salutation}>
          {new Date().getHours() < 18 ? 'Bonjour' : 'Bonsoir'} {prenom}
        </Text>
      </View>
      <BoutonRond icone="cloche" label="Notifications" couleur={c.miel} onPress={onNotifs} />
    </View>
  );
}

export function Retour({ onPress }: { onPress?: () => void }) {
  const c = useCouleurs();
  return (
    <Pressable accessibilityRole="button" accessibilityLabel="Retour" onPress={onPress} style={styles.retour}>
      <Icone nom="retour" taille={24} couleur={c.texte} />
    </Pressable>
  );
}

export function Progression({ etape, total }: { etape: number; total: number }) {
  return (
    <View style={styles.ligne}>
      <View style={styles.piste}>
        <View style={[styles.remplissage, { width: `${(etape / total) * 100}%` }]} />
      </View>
      <Text style={styles.legende}>
        Étape {etape} sur {total}
      </Text>
    </View>
  );
}

/* ---------- Profil et réglages ---------- */

export function BoutonRond({ icone, couleur, onPress, label }: { icone: IconeNom; couleur?: string; onPress?: () => void; label?: string }) {
  const c = useCouleurs();
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={label ?? icone} onPress={onPress} style={styles.rond}>
      <Icone nom={icone} taille={18} couleur={couleur ?? c.lien} />
    </Pressable>
  );
}

export function CarteProfil({ prenom, statut, progression }: { prenom: string; statut: string; progression: number }) {
  return (
    <View style={{ gap: 10 }}>
      <View style={[styles.carte, styles.ligne]}>
        <View style={styles.photo} />
        <View>
          <Text style={styles.carteTitre}>{prenom}</Text>
          <Text style={styles.legende}>{statut}</Text>
        </View>
      </View>
      <View style={styles.piste}>
        <View style={[styles.remplissage, { width: `${progression * 100}%` }]} />
      </View>
    </View>
  );
}

export function LigneReglage({ emoji, children, onPress }: { emoji: string; children: string; onPress?: () => void }) {
  const c = useCouleurs();
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={[styles.carte, styles.ligne, { minHeight: 52, paddingVertical: 8 }]}>
      <Text>{emoji}</Text>
      <Text style={[styles.carteTitre, { flex: 1 }]}>{children}</Text>
      <Icone nom="chevron" taille={16} couleur={c.texteDoux} />
    </Pressable>
  );
}

export function QuitterRelation({ onPress }: { onPress?: () => void }) {
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={styles.quitter}>
      <Text style={styles.quitterTexte}>💔 Quitter la relation</Text>
    </Pressable>
  );
}

/* ---------- Listes et données ---------- */

export function DateImportante({ jour, mois, titre, delai, couleur, onPress }: { jour: string; mois: string; titre: string; delai: string; couleur: 'honey' | 'rose'; onPress?: () => void }) {
  const c = useCouleurs();
  const fond = couleur === 'honey' ? c.mielTeinte : c.roseTeinte;
  const texte = couleur === 'honey' ? c.texteMiel : c.texteRose;
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={[styles.carte, styles.ligne]}>
      <View style={[styles.date, { backgroundColor: fond }]}>
        <Text style={[styles.dateJour, { color: texte }]}>{jour}</Text>
        <Text style={[styles.dateMois, { color: texte }]}>{mois}</Text>
      </View>
      <View>
        <Text style={styles.carteTitre}>{titre}</Text>
        <Text style={styles.petit}>{delai}</Text>
      </View>
    </Pressable>
  );
}

export function Statistique({ valeur, label, couleur = 'honey' }: { valeur: string; label: string; couleur?: 'honey' | 'teal' | 'rose' }) {
  const c = useCouleurs();
  const teinte = { honey: c.texteMiel, teal: c.lien, rose: c.rose }[couleur];
  return (
    <View style={[styles.carte, styles.stat]}>
      <Text style={[styles.statValeur, { color: teinte }]}>{valeur}</Text>
      <Text style={styles.legende}>{label}</Text>
    </View>
  );
}

export function Souvenir({ sens, titre, detail, onPress, traits }: { sens: 'recu' | 'envoye'; titre: string; detail: string; onPress?: () => void; traits?: Trait[] }) {
  const c = useCouleurs();
  return (
    <View style={styles.ligne}>
      <View style={[styles.point, { backgroundColor: sens === 'recu' ? c.aqua : c.miel }]} />
      <Pressable accessibilityRole="button" onPress={onPress} style={[styles.carte, styles.ligne, { flex: 1 }]}>
        <View style={styles.vignette}>
          <MiniDessin taille={32} />
        </View>
        <View>
          <Text style={styles.carteTitre}>{titre}</Text>
          <Text style={styles.petit}>{detail}</Text>
        </View>
      </Pressable>
    </View>
  );
}

export function PackCarte({ titre, detail, compteur, nouveau, emoji, onPress }: { titre: string; detail: string; compteur?: string; nouveau?: boolean; emoji: string; onPress?: () => void }) {
  const c = useCouleurs();
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={[styles.carte, styles.ligne]}>
      <View style={[styles.vignette, { backgroundColor: c.aquaTeinte, borderWidth: 0 }]}>
        <Text style={{ fontSize: 24 }}>{emoji}</Text>
      </View>
      <View style={{ flex: 1 }}>
        <Text style={styles.carteTitre}>{titre}</Text>
        <Text style={styles.petit}>{detail}</Text>
      </View>
      {compteur && (
        <View style={[styles.tag, { backgroundColor: c.aquaTeinte }]}>
          <Text style={[styles.tagTexte, { color: c.lien }]}>{compteur}</Text>
        </View>
      )}
      {nouveau && (
        <View style={[styles.tag, { backgroundColor: c.miel }]}>
          <Text style={[styles.tagTexte, { color: c.surMiel }]}>Nouveau</Text>
        </View>
      )}
    </Pressable>
  );
}

export function BanniereCarte({ titre, texte, onPress }: { titre: string; texte: string; onPress?: () => void }) {
  const c = useCouleurs();
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={[styles.banniere, styles.ligne]}>
      <View style={{ flex: 1 }}>
        <Text style={[styles.carteTitre, { color: c.texteMiel }]}>{titre}</Text>
        <Text style={[styles.petit, { color: c.texteMiel }]}>{texte}</Text>
      </View>
      <Icone nom="chevron" taille={18} couleur={c.miel} />
    </Pressable>
  );
}

/* ---------- Dessin et actions ---------- */

function MiniDessin({ taille }: { taille: number }) {
  const c = useCouleurs();
  return (
    <Svg width={taille} height={taille} viewBox="0 0 64 64">
      <Path d="M32 48S14 37 14 24a9 9 0 0 1 18-5 9 9 0 0 1 18 5c0 13-18 24-18 24z" fill="none" stroke={c.rose} strokeWidth={3} strokeLinejoin="round" />
      <Path d="M8 54q12-8 24-2t24-4" fill="none" stroke={c.miel} strokeWidth={3} strokeLinecap="round" />
    </Svg>
  );
}

const LARGEUR = 312;
const HAUTEUR = LARGEUR;

// Dessin d'exemple du Figma (repère 312×330)
export const EXEMPLE: Trait[] = [
  { d: 'M156 228C110 195 92 165 100 140C108 112 144 108 156 134C168 108 204 112 212 140C220 165 202 195 156 228Z', couleur: 0, epaisseur: 7 },
  { d: 'M54 245Q90 225 130 238T258 233', couleur: 1, epaisseur: 6 },
  { d: 'M226 91Q228 109 246 111Q228 113 226 131Q224 113 206 111Q224 109 226 91Z', couleur: 4, epaisseur: 5 },
  { d: 'M78 95Q79 106 91 108Q79 110 78 121Q77 110 65 108Q77 106 78 95Z', couleur: 1, epaisseur: 4 },
];


/** Zone de dessin : tableau carré, palette, annuler et gomme. */
export function Dessin({ onActif, onTraits }: { onActif?: (actif: boolean) => void; onTraits?: (t: Trait[]) => void }) {
  const c = useCouleurs();
  const [traits, setTraits] = useState<Trait[]>(EXEMPLE);
  const [couleur, setCouleur] = useState(0);
  const [gomme, setGomme] = useState(false);
  const [largeur, setLargeur] = useState(LARGEUR);
  const palette = [c.rose, c.miel, c.mielClair, c.aqua, c.teal, c.brun];
  // La gomme repeint avec le fond blanc du tableau.
  const teinte = (t: Trait) => (t.couleur < 0 ? '#FFFFFF' : palette[t.couleur]);

  useEffect(() => onTraits?.(traits), [traits, onTraits]);

  // Le trait en cours est toujours le dernier de la liste : annuler le retire donc comme les autres.
  const geste = useMemo(() => {
    const point = (x: number, y: number) => {
      const k = LARGEUR / largeur;
      return `${(x * k).toFixed(1)} ${(y * k).toFixed(1)}`;
    };
    return Gesture.Pan()
      .runOnJS(true)
      .minDistance(0)
      .onBegin((e) => {
        const p = point(e.x, e.y);
        setTraits((t) => [...t, { d: `M${p} L${p}`, couleur: gomme ? -1 : couleur, epaisseur: gomme ? 22 : 7 }]);
        onActif?.(true);
      })
      .onUpdate((e) => {
        setTraits((t) => t.map((tr, i) => (i === t.length - 1 ? { ...tr, d: `${tr.d} L${point(e.x, e.y)}` } : tr)));
      })
      .onFinalize(() => onActif?.(false));
  }, [couleur, gomme, largeur, onActif]);

  return (
    <View style={styles.dessin}>
      <View style={styles.ligne}>
        <BoutonRond icone="annuler" label="Annuler" onPress={() => setTraits((t) => t.slice(0, -1))} />
        <BoutonRond icone="gomme" label="Gomme" couleur={gomme ? c.miel : undefined} onPress={() => setGomme((g) => !g)} />
      </View>
      <View style={styles.ligne}>
        {palette.map((col, i) => (
          <Pressable
            key={i}
            accessibilityRole="radio"
            accessibilityLabel={`Couleur ${i + 1}`}
            accessibilityState={{ selected: couleur === i && !gomme }}
            onPress={() => {
              setCouleur(i);
              setGomme(false);
            }}
            hitSlop={6}
            style={[styles.pot, { backgroundColor: col }, couleur === i && !gomme && { borderWidth: 3, borderColor: c.texte }]}
          />
        ))}
      </View>
      <View style={styles.tableau} onLayout={(e) => setLargeur(e.nativeEvent.layout.width)}>
        <Svg width="100%" height="100%" viewBox={`0 0 ${LARGEUR} ${HAUTEUR}`}>
          {traits.map((t, i) => (
            <Path key={i} d={t.d} fill="none" stroke={teinte(t)} strokeWidth={t.epaisseur} strokeLinecap="round" strokeLinejoin="round" />
          ))}
        </Svg>
        <GestureDetector gesture={geste}>
          <View style={StyleSheet.absoluteFill} />
        </GestureDetector>
      </View>
    </View>
  );
}

/** Affiche un dessin (traits) sans le rendre modifiable. */
export function DessinVue({ traits = EXEMPLE }: { traits?: Trait[] }) {
  const c = useCouleurs();
  const palette = [c.rose, c.miel, c.mielClair, c.aqua, c.teal, c.brun];
  return (
    <View style={styles.tableau}>
      <Svg width="100%" height="100%" viewBox={`0 0 ${LARGEUR} ${HAUTEUR}`}>
        {traits.map((t, i) => (
          <Path key={i} d={t.d} fill="none" stroke={t.couleur < 0 ? '#FFFFFF' : palette[t.couleur]} strokeWidth={t.epaisseur} strokeLinecap="round" strokeLinejoin="round" />
        ))}
      </Svg>
    </View>
  );
}

/** Bandeau dans une carte de quiz : « Pareil ! », « Koffi t'a envoyé cette carte »… */
export function BandeauQuiz({ titre, texte, ton }: { titre: string; texte: string; ton: 'honey' | 'aqua' }) {
  const c = useCouleurs();
  const fond = ton === 'honey' ? c.miel : c.aqua;
  return (
    <View style={[styles.bandeauQuiz, { backgroundColor: fond }]}>
      <Icone nom="galerie" taille={20} couleur={c.surMiel} />
      <View style={{ flex: 1 }}>
        <Text style={[styles.carteTitre, { color: c.surMiel, fontSize: 14 }]}>{titre}</Text>
        <Text style={[styles.petit, { color: c.surMiel }]}>{texte}</Text>
      </View>
    </View>
  );
}

/* ---------- Cartes de quiz ---------- */

export type EtatQuiz = 'defaut' | 'choisie' | 'pareil' | 'pasPareil';

export function CarteQuiz({ etat = 'defaut', question, reponses, onChoisir, entete, grande, choix = 0, koffi = 1 }: { etat?: EtatQuiz; question: string; reponses: [string, string]; onChoisir?: (i: number) => void; entete?: ReactNode; grande?: boolean; choix?: number; koffi?: number }) {
  const c = useCouleurs();
  const tag = entete ?? (etat === 'pareil' ? <Tag type="aqua">Pareil !</Tag> : etat === 'pasPareil' ? <TagPasPareil /> : <Tag>Entre nous</Tag>);
  const rempli = { backgroundColor: c.aqua, borderColor: c.lien };
  const pale = { opacity: 0.45 };
  const reponse = (i: number) => {
    let extra: object = {};
    let texte = reponses[i];
    if (etat === 'choisie' || etat === 'pareil') extra = i === choix ? rempli : pale;
    if (etat === 'pasPareil') {
      extra = i === choix ? rempli : { backgroundColor: c.mielTeinte, borderColor: c.miel };
      texte = (i === choix ? 'Toi · ' : 'Koffi · ') + texte;
    }
    const surRempli = (etat === 'choisie' || etat === 'pareil' || etat === 'pasPareil') && i === choix;
    return (
      <Pressable key={i} accessibilityRole="button" onPress={() => onChoisir?.(i)} style={[styles.reponse, extra]}>
        <Text style={[styles.reponseTexte, etat === 'pasPareil' && i === koffi && { color: c.texteMiel }, surRempli && { color: c.surMiel }]}>{texte}</Text>
      </Pressable>
    );
  };
  return (
    <View style={[styles.carteQuiz, grande && { paddingVertical: 28, flex: 1, justifyContent: 'center' }, etat === 'pareil' && { borderColor: c.lien, borderWidth: 2.5 }, etat === 'pasPareil' && { borderColor: c.miel, borderWidth: 2.5 }]}>
      {tag}
      <Svg width={56} height={56} viewBox="0 0 56 56">
        <Path d="M8 22a18 16 0 0 1 36 0 18 16 0 0 1-22 15L10 46l4-11A16 16 0 0 1 8 22z" fill={c.mielTeinte} stroke={c.miel} strokeWidth={3} strokeLinejoin="round" />
        <Path d="M26 32s-9-5-9-11a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 6-9 11-9 11z" fill={c.rose} />
      </Svg>
      <Text style={styles.quizQuestion}>{question}</Text>
      <View style={{ alignSelf: 'stretch', gap: 10, marginTop: 8 }}>
        {reponse(0)}
        {reponse(1)}
      </View>
    </View>
  );
}

function TagPasPareil() {
  const c = useCouleurs();
  return (
    <View style={[styles.tag, { backgroundColor: c.miel }]}>
      <Text style={[styles.tagTexte, { color: c.surMiel }]}>Pas pareil !</Text>
    </View>
  );
}

const SEUIL_SWIPE = 90;

/** Pile de cartes : glisse la carte du dessus à gauche ou à droite pour passer à la suivante. */
export function PileCartes({ cartes, plein }: { cartes: ReactNode[]; plein?: boolean }) {
  const [index, setIndex] = useState(0);
  const x = useSharedValue(0);
  const largeur = useSharedValue(360);
  const suivante = () => {
    setIndex((i) => (i + 1) % cartes.length);
    x.value = 0;
  };
  const geste = Gesture.Pan()
    .activeOffsetX([-12, 12])
    .onUpdate((e) => {
      x.value = e.translationX;
    })
    .onEnd((e) => {
      if (Math.abs(e.translationX) > SEUIL_SWIPE || Math.abs(e.velocityX) > 800) {
        const sens = e.translationX > 0 ? 1 : -1;
        x.value = withTiming(sens * largeur.value, { duration: 200 }, (fini) => {
          if (fini) scheduleOnRN(suivante);
        });
      } else {
        x.value = withTiming(0, { duration: 180 });
      }
    });
  const dessus = useAnimatedStyle(() => ({
    transform: [{ translateX: x.value }, { rotate: `${x.value / 40}deg` }],
  }));
  const dessous = useAnimatedStyle(() => ({
    transform: [{ scale: 0.94 + Math.min(Math.abs(x.value) / 1000, 0.06) }, { translateY: 12 }],
  }));
  return (
    <View style={[{ paddingBottom: 18 }, plein && { flex: 1 }]} onLayout={(e) => (largeur.value = e.nativeEvent.layout.width)}>
      {cartes.length > 1 && (
        <Animated.View style={[StyleSheet.absoluteFill, { bottom: 18 }, dessous]} pointerEvents="none">
          {cartes[(index + 1) % cartes.length]}
        </Animated.View>
      )}
      <GestureDetector gesture={geste}>
        <Animated.View style={[plein && { flex: 1 }, dessus]}>{cartes[index]}</Animated.View>
      </GestureDetector>
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  /* texte */
  texte: { fontFamily: theme.fonts.texte, fontSize: 15, lineHeight: 20, color: theme.colors.texteDoux },
  salutation: { fontFamily: theme.fonts.texte, fontSize: 17, color: theme.colors.texteDoux },
  petit: { fontFamily: theme.fonts.texte, fontSize: 14, color: theme.colors.texteDoux },
  legende: { fontFamily: theme.fonts.texte, fontSize: 14, color: theme.colors.texteDoux },
  label: { fontFamily: theme.fonts.texteGras, fontSize: 16, color: theme.colors.texte, marginBottom: 6 },
  ligne: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  ligneCentree: { flexDirection: 'row', alignItems: 'center', gap: 6 },

  /* boutons */
  bouton: {
    minHeight: 56,
    paddingHorizontal: 22,
    borderRadius: theme.radius.bouton,
    borderWidth: 2,
    flexDirection: 'row',
    gap: 10,
    alignItems: 'center',
    justifyContent: 'center',
    variants: {
      variante: {
        principal: { backgroundColor: theme.colors.miel, borderColor: 'transparent' },
        secondaire: { backgroundColor: 'transparent', borderColor: theme.colors.lien },
      },
    },
  },
  boutonPrincipalAppuye: { backgroundColor: theme.colors.mielAppuye },
  boutonSecondaireAppuye: { backgroundColor: theme.colors.aquaTeinte },
  boutonPrincipalOff: { opacity: 0.4 },
  boutonSecondaireOff: { opacity: 0.4 },
  boutonTexte: {
    fontFamily: theme.fonts.titre,
    fontSize: 18,
    variants: {
      variante: { principal: { color: theme.colors.surMiel }, secondaire: { color: theme.colors.lien } },
    },
  },
  lien: { minHeight: 48, paddingHorizontal: 8, alignItems: 'center', justifyContent: 'center' },
  lienTexte: { fontFamily: theme.fonts.texteGras, fontSize: 16, color: theme.colors.lien, textDecorationLine: 'underline' },

  /* champ */
  champ: {
    minHeight: 52,
    paddingHorizontal: 16,
    borderRadius: theme.radius.champ,
    borderWidth: 2,
    borderColor: theme.colors.bordChamp,
    backgroundColor: theme.colors.champ,
    fontFamily: theme.fonts.texte,
    fontSize: 17,
    color: theme.colors.texte,
  },
  iconeChamp: { position: 'absolute', right: 14, top: 0, bottom: 0, justifyContent: 'center' },
  champFocus: { borderWidth: 3 },
  champErreur: { borderColor: theme.colors.erreur },
  erreur: { fontFamily: theme.fonts.texte, fontSize: 14, color: theme.colors.erreur, marginTop: 6 },

  /* pastilles, tags */
  pastille: {
    minHeight: 40,
    paddingHorizontal: 16,
    borderRadius: theme.radius.puce,
    borderWidth: 2,
    borderColor: theme.colors.lien,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pastilleChoisie: { backgroundColor: theme.colors.miel, borderColor: theme.colors.miel },
  pastilleTexte: { fontFamily: theme.fonts.texte, fontSize: 15, color: theme.colors.texte },
  pastilleTexteChoisie: { fontFamily: theme.fonts.texteGras, color: theme.colors.surMiel },
  tag: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: theme.radius.puce, alignSelf: 'flex-start' },
  tagTexte: { fontFamily: theme.fonts.texteGras, fontSize: 14 },
  tag_honey: { backgroundColor: theme.colors.mielTeinte },
  tag_aqua: { backgroundColor: theme.colors.tagAqua },
  tag_rose: { backgroundColor: theme.colors.roseTeinte },
  tagTexte_honey: { color: theme.colors.texteMiel },
  tagTexte_aqua: { color: theme.colors.texteTagAqua },
  tagTexte_rose: { color: theme.colors.texteRose },

  /* cartes */
  carte: {
    padding: 16,
    borderRadius: theme.radius.carte,
    borderWidth: 1.5,
    borderColor: theme.colors.bordCarte,
    backgroundColor: theme.colors.carte,
  },
  carteTitre: { fontFamily: theme.fonts.texteGras, fontSize: 16, color: theme.colors.texte },
  avatar: { alignItems: 'center', justifyContent: 'center' },
  avatarLettre: { fontFamily: theme.fonts.titre },
  avatars: { flexDirection: 'row', alignItems: 'center' },
  couple: {
    alignSelf: 'stretch',
    height: 213,
    borderRadius: 24,
    borderWidth: 2,
    borderColor: theme.colors.lien,
    backgroundColor: theme.colors.couple,
    overflow: 'hidden',
    alignItems: 'center',
    paddingTop: 24,
    gap: 10,
  },
  coupleTitre: { fontFamily: theme.fonts.titre, fontSize: 26, lineHeight: 31, color: theme.colors.texte },
  coupleGroupe: { width: 144, height: 116 },
  bulle: {
    position: 'absolute',
    width: 86,
    height: 86,
    borderRadius: 43,
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 8 14 rgba(0,15,20,0.45)',
  },
  date: { width: 44, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  dateJour: { fontFamily: theme.fonts.titre, fontSize: 16, lineHeight: 18 },
  dateMois: { fontFamily: theme.fonts.texte, fontSize: 14, lineHeight: 14 },
  notifIcone: { width: 36, height: 36, borderRadius: 10, backgroundColor: theme.colors.miel, alignItems: 'center', justifyContent: 'center' },

  /* navigation */
  barreBas: {
    flexDirection: 'row',
    height: 72,
    backgroundColor: theme.colors.barre,
    alignItems: 'flex-end',
    paddingBottom: 8,
    paddingHorizontal: 8,
  },
  onglet: { flex: 1, alignItems: 'center', gap: 2, minHeight: 48 },
  ongletPilule: { width: 56, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  ongletActif: { backgroundColor: theme.colors.aquaTeinte },
  ongletNom: { fontFamily: theme.fonts.texte, fontSize: 14, color: theme.colors.texteDoux },
  ongletNomActif: { fontFamily: theme.fonts.texteGras, color: theme.colors.lien },
  coeurCentre: {
    position: 'absolute',
    top: -26,
    alignSelf: 'center',
    left: '50%',
    marginLeft: -30,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: theme.colors.miel,
    borderWidth: 4,
    borderColor: theme.colors.barre,
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 4 12 rgba(244,165,28,0.45)',
  },
  retour: { width: 48, height: 48, alignItems: 'center', justifyContent: 'center' },
  piste: { flex: 1, height: 8, borderRadius: 4, backgroundColor: theme.colors.bordCarte, overflow: 'hidden' },
  remplissage: { height: '100%', borderRadius: 4, backgroundColor: theme.colors.aqua },

  /* profil */
  rond: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: theme.colors.bordCarte,
    backgroundColor: theme.colors.carte,
    alignItems: 'center',
    justifyContent: 'center',
  },
  photo: { width: 48, height: 48, borderRadius: 24, backgroundColor: theme.colors.surMiel },
  quitter: { minHeight: 48, alignItems: 'center', justifyContent: 'center' },
  quitterTexte: { fontFamily: theme.fonts.texteGras, fontSize: 15, color: theme.colors.rose },

  /* listes */
  stat: { flex: 1, paddingVertical: 10, paddingHorizontal: 12 },
  statValeur: { fontFamily: theme.fonts.titre, fontSize: 24 },
  point: { width: 14, height: 14, borderRadius: 7 },
  vignette: {
    width: 44,
    height: 44,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: theme.colors.bordCarte,
    backgroundColor: theme.colors.ecran,
    alignItems: 'center',
    justifyContent: 'center',
  },
  banniere: {
    padding: 14,
    borderRadius: theme.radius.carte,
    borderWidth: 2,
    borderColor: theme.colors.miel,
    backgroundColor: theme.colors.mielTeinte,
  },

  /* dessin */
  tableau: {
    alignSelf: 'stretch',
    aspectRatio: 1,
    borderRadius: 24,
    borderWidth: 2,
    borderColor: theme.colors.bordCarte,
    backgroundColor: '#FFFFFF',
    overflow: 'hidden',
  },
  dessin: { gap: 14 },
  pot: { width: 36, height: 36, borderRadius: 18 },
  bandeauQuiz: { alignSelf: 'stretch', flexDirection: 'row', alignItems: 'center', gap: 10, padding: 10, borderRadius: 14 },

  /* quiz */
  carteQuiz: {
    padding: 16,
    borderRadius: theme.radius.carte,
    borderWidth: 1.5,
    borderColor: theme.colors.bordCarte,
    backgroundColor: theme.colors.carte,
    alignItems: 'center',
    gap: 10,
  },
  quizQuestion: { fontFamily: theme.fonts.titre, fontSize: 20, lineHeight: 26, textAlign: 'center', color: theme.colors.texte },
  reponse: {
    minHeight: 48,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: theme.colors.lien,
    backgroundColor: theme.colors.aquaTeinte,
    alignItems: 'center',
    justifyContent: 'center',
  },
  reponseTexte: { fontFamily: theme.fonts.texteGras, fontSize: 16, color: theme.colors.texte },
  pileOmbre: {
    height: 10,
    marginHorizontal: 12,
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
    backgroundColor: theme.colors.bordCarte,
    opacity: 0.6,
  },
}));
