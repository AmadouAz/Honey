import { useState, type ReactNode } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';

import {
  AvatarsCouple,
  BanniereCarte,
  BarreBas,
  BarreHaut,
  Bouton,
  BoutonRond,
  CarteCouple,
  CarteInvitation,
  CarteProfil,
  CarteQuestion,
  CarteQuiz,
  Champ,
  Dessin,
  DateImportante,
  LigneReglage,
  Lien,
  Notification,
  PackCarte,
  Pastille,
  PileCartes,
  ProchaineDate,
  Progression,
  QuitterRelation,
  Retour,
  Souvenir,
  Statistique,
  Tag,
  type Onglet,
} from '@/components/honey-ui';

const COULEURS = [
  'ecran', 'carte', 'barre', 'bordCarte', 'miel', 'mielClair', 'teal', 'aqua', 'rose',
  'texte', 'texteDoux', 'surMiel', 'brun', 'mielAppuye', 'erreur',
] as const;

const TYPO: [string, number, 'titre' | 'texte' | 'texteGras', string][] = [
  ['Titre/Marque 44', 44, 'titre', 'Honey'],
  ['Titre/H1 30', 30, 'titre', 'Awa et Koffi, vous êtes reliés !'],
  ['Titre/H2 28', 28, 'titre', 'Faisons connaissance'],
  ['Titre/H3 22', 22, 'titre', "Koffi n'a pas encore rejoint"],
  ['Bouton/Principal 18', 18, 'titre', 'Commencer maintenant'],
  ['Corps/Texte 17', 17, 'texte', 'Votre série commence aujourd’hui. Chaque jour, une question vous attend tous les deux.'],
  ['Corps/Petit 15', 15, 'texte', 'Koffi la verra après avoir répondu.'],
  ['Corps/Légende 14', 14, 'texte', 'Étape 1 sur 3'],
  ['Corps/Label gras 16', 16, 'texteGras', 'Ton prénom'],
];

export default function DesignSystem() {
  const { theme } = useUnistyles();
  const [pastille, setPastille] = useState(true);
  const [onglet, setOnglet] = useState<Onglet>('accueil');
  const [quiz, setQuiz] = useState(0);
  const [dessine, setDessine] = useState(false);

  return (
    <SafeAreaView edges={['top']} style={styles.ecran}>
      <ScrollView scrollEnabled={!dessine} contentContainerStyle={styles.contenu}>
        <Text style={styles.marque}>Design system</Text>

        <Section titre="Couleurs">
          <View style={styles.grille}>
            {COULEURS.map((nom) => (
              <View key={nom} style={styles.pastilleCouleur}>
                <View style={[styles.echantillon, { backgroundColor: theme.colors[nom] }]} />
                <Text style={styles.nomCouleur}>{nom}</Text>
                <Text style={styles.petit}>{theme.colors[nom]}</Text>
              </View>
            ))}
          </View>
        </Section>

        <Section titre="Typographie">
          {TYPO.map(([nom, taille, police, exemple]) => (
            <View key={nom} style={{ gap: 2 }}>
              <Text style={styles.petit}>
                {nom} · {police === 'titre' ? 'Fredoka' : 'Atkinson'} {taille}
              </Text>
              <Text style={{ fontFamily: theme.fonts[police], fontSize: taille, color: theme.colors.texte }}>{exemple}</Text>
            </View>
          ))}
          <Lien>Plus tard</Lien>
        </Section>

        <Section titre="Boutons : 3 types × 3 états">
          <Bouton>Libellé du bouton</Bouton>
          <Bouton desactive>Libellé du bouton</Bouton>
          <Bouton variante="secondaire">Libellé du bouton</Bouton>
          <Bouton variante="secondaire" desactive>
            Libellé du bouton
          </Bouton>
          <View style={styles.rangee}>
            <Lien>Lien</Lien>
            <Lien desactive>Lien</Lien>
          </View>
        </Section>

        <Section titre="Champ de saisie : 5 états">
          <Champ label="Ton prénom" placeholder="Ex. Awa" />
          <Champ label="Ton prénom" defaultValue="Awa" />
          <Champ label="Ton prénom" placeholder="Ex. Awa" erreur="Entre un prénom pour continuer" />
          <Champ label="Ton prénom" placeholder="Ex. Awa" editable={false} />
        </Section>

        <Section titre="Pastilles de choix et tags">
          <View style={styles.rangee}>
            <Pastille choisi={!pastille} onPress={() => setPastille(false)}>
              Je pense à toi
            </Pastille>
            <Pastille choisi={pastille} onPress={() => setPastille(true)}>
              Je pense à toi
            </Pastille>
          </View>
          <View style={styles.rangee}>
            <Tag>Question du jour</Tag>
            <Tag type="aqua">Ensemble depuis 412 jours</Tag>
            <Tag type="rose">Pareil !</Tag>
          </View>
        </Section>

        <Section titre="Cartes">
          <CarteCouple fond="chaleureux" />
          <CarteCouple fond="nocturne" />
          <CarteCouple fond="chemin" />
          <CarteCouple fond="cercle" />
          <CarteQuestion question="Quel petit geste de Koffi te fait toujours sourire ?" note="Koffi la verra après avoir répondu." />
          <ProchaineDate jours="167" titre="✈️ Voyage à Lisbonne" date="14 juin 2027" />
          <CarteInvitation />
          <Notification />
        </Section>

        <Section titre="Navigation">
          <View style={styles.barres}>
            <BarreBas actif={onglet} onChange={setOnglet} />
          </View>
          <BarreHaut prenom="Awa" />
          <Retour />
          <Progression etape={1} total={3} />
        </Section>

        <Section titre="Profil et réglages">
          <View style={styles.rangee}>
            <AvatarsCouple />
            <BoutonRond icone="reglages" label="Réglages" />
          </View>
          <CarteProfil prenom="Awa" statut="En couple avec Koffi" progression={0.7} />
          <LigneReglage emoji="✏️">Changer de nom</LigneReglage>
          <Bouton variante="secondaire">Se déconnecter</Bouton>
          <QuitterRelation />
        </Section>

        <Section titre="Listes et données">
          <DateImportante jour="12" mois="janv." titre="Notre anniversaire" delai="dans 12 jours" couleur="honey" />
          <DateImportante jour="03" mois="avr." titre="Anniversaire de Koffi" delai="dans 3 mois" couleur="rose" />
          <Bouton variante="secondaire">+ Ajouter une date</Bouton>
          <View style={styles.rangee}>
            <Statistique valeur="12" label="jours de série" />
            <Statistique valeur="48" label="cartes jouées" couleur="teal" />
            <Statistique valeur="68 %" label="pareilles" couleur="rose" />
          </View>
          <Souvenir sens="recu" titre="Reçu de Koffi" detail="Un dessin · 21:42" />
          <Souvenir sens="envoye" titre="Envoyé à Koffi" detail="Un dessin · 18:05" />
          <PackCarte emoji="💬" titre="Entre nous" detail="Vos goûts, vos manies" compteur="4 / 12" />
          <PackCarte emoji="✈️" titre="Rêves & projets" detail="Demain, à deux" nouveau />
          <BanniereCarte titre="Koffi t'a envoyé une carte" texte="Ne le laisse pas sans réponse" />
        </Section>

        <Section titre="Dessin et actions">
          <Dessin onActif={setDessine} />
          <Bouton icone="coeur">Envoyer à Koffi</Bouton>
        </Section>

        <Section titre="Cartes de quiz">
          <CarteQuiz question="Tu préfères un dîner en tête-à-tête ou une sortie improvisée ?" reponses={['Dîner à deux', 'Sortie improvisée']} />
          <CarteQuiz etat={quiz === 0 ? 'defaut' : 'choisie'} onChoisir={() => setQuiz(1)} question="Tu préfères un dîner en tête-à-tête ou une sortie improvisée ?" reponses={['Dîner à deux', 'Sortie improvisée']} />
          <CarteQuiz etat="pareil" question="Tu préfères un dîner en tête-à-tête ou une sortie improvisée ?" reponses={['Dîner à deux', 'Sortie improvisée']} />
          <CarteQuiz etat="pasPareil" question="Tu préfères un dîner en tête-à-tête ou une sortie improvisée ?" reponses={['Dîner à deux', 'Sortie improvisée']} />
          <PileCartes
            cartes={[
              <CarteQuiz key="1" question="Tu préfères un dîner en tête-à-tête ou une sortie improvisée ?" reponses={['Dîner à deux', 'Sortie improvisée']} />,
              <CarteQuiz key="2" question="Plutôt mer ou montagne pour nos prochaines vacances ?" reponses={['La mer', 'La montagne']} />,
              <CarteQuiz key="3" question="Un film à la maison ou une soirée dehors ?" reponses={['Film à la maison', 'Soirée dehors']} />,
            ]}
          />
        </Section>
      </ScrollView>
    </SafeAreaView>
  );
}

function Section({ titre, children }: { titre: string; children: ReactNode }) {
  return (
    <View style={styles.section}>
      <Text style={styles.titreSection}>{titre}</Text>
      {children}
    </View>
  );
}

const styles = StyleSheet.create((theme, rt) => ({
  ecran: { flex: 1, backgroundColor: theme.colors.ecran },
  contenu: { padding: 20, paddingBottom: rt.insets.bottom + 40, gap: 28 },
  marque: { fontFamily: theme.fonts.titre, fontSize: 44, color: theme.colors.miel },
  section: { gap: 14 },
  titreSection: { fontFamily: theme.fonts.titre, fontSize: 22, color: theme.colors.texte },
  petit: { fontFamily: theme.fonts.texte, fontSize: 14, color: theme.colors.texteDoux },
  grille: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  pastilleCouleur: { width: '30%', flexGrow: 1, gap: 4 },
  echantillon: { height: 56, borderRadius: 18, borderWidth: 1.5, borderColor: theme.colors.bordCarte },
  nomCouleur: { fontFamily: theme.fonts.texteGras, fontSize: 14, color: theme.colors.texte },
  rangee: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 10 },
  barres: { paddingTop: 30 },
}));
