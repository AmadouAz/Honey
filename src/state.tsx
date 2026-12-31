import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';

export type Trait = { d: string; couleur: number; epaisseur: number };
export type TypeDate = { id: string; emoji: string; nom: string };
export type ImportantDate = { id: string; type: string; emoji: string; nom: string; date: string; chaqueAnnee: boolean; rappel: boolean };
export type Coucou = { id: string; sens: 'recu' | 'envoye'; quand: string; heure: string; jour: string; traits?: Trait[] };

export const TYPES_DATE: TypeDate[] = [
  { id: 'anniversaire', emoji: '🎂', nom: 'Anniversaire' },
  { id: 'rencontre', emoji: '💞', nom: 'Rencontre' },
  { id: 'baiser', emoji: '💋', nom: 'Premier baiser' },
  { id: 'voyage', emoji: '✈️', nom: 'Premier voyage' },
  { id: 'emmenagement', emoji: '🏠', nom: 'Emménagement' },
  { id: 'fiancailles', emoji: '💍', nom: 'Fiançailles' },
  { id: 'autre', emoji: '✨', nom: 'Autre' },
];

const jourIso = (decalage: number) => new Date(Date.now() + decalage * 864e5).toISOString().slice(0, 10);

type Etat = {
  prenom: string;
  amour: string;
  depuis: string; // AAAA-MM-JJ
  reponse: string;
  lie: boolean;
  photo?: string;
  dates: ImportantDate[];
  coucous: Coucou[];
  /** date en cours de création ou de modification */
  brouillon: Partial<ImportantDate>;
  maj: (p: Partial<Omit<Etat, 'maj' | 'ajouterDate' | 'retirerDate' | 'ajouterCoucou'>>) => void;
  ajouterDate: (d: ImportantDate) => void;
  retirerDate: (id: string) => void;
  ajouterCoucou: (c: Coucou) => void;
};

const Contexte = createContext<Etat | null>(null);

// Données de démonstration : à remplacer par le serveur.
export function StateProvider({ children }: { children: ReactNode }) {
  const [etat, setEtat] = useState({
    prenom: 'Awa',
    amour: 'Koffi',
    depuis: jourIso(-412),
    reponse: '',
    lie: true,
    photo: undefined as string | undefined,
    dates: [
      { id: '1', type: 'anniversaire', emoji: '🎂', nom: 'Notre anniversaire', date: jourIso(12), chaqueAnnee: true, rappel: true },
      { id: '2', type: 'anniversaire', emoji: '🎂', nom: 'Anniversaire de Koffi', date: jourIso(92), chaqueAnnee: true, rappel: false },
    ] as ImportantDate[],
    coucous: [
      { id: 'a', sens: 'recu', jour: 'Aujourd’hui', heure: '21:42', quand: 'Aujourd’hui · 21:42' },
      { id: 'b', sens: 'envoye', jour: 'Aujourd’hui', heure: '18:05', quand: 'Aujourd’hui · 18:05' },
      { id: 'c', sens: 'envoye', jour: 'Hier', heure: '22:10', quand: 'Hier · 22:10' },
      { id: 'd', sens: 'recu', jour: 'Dimanche 21 décembre', heure: '09:12', quand: 'Dimanche 21 décembre · 09:12' },
    ] as Coucou[],
    brouillon: {} as Partial<ImportantDate>,
  });
  const valeur = useMemo<Etat>(
    () => ({
      ...etat,
      maj: (p) => setEtat((e) => ({ ...e, ...p })),
      ajouterDate: (d) => setEtat((e) => ({ ...e, dates: [...e.dates.filter((x) => x.id !== d.id), d], brouillon: {} })),
      retirerDate: (id) => setEtat((e) => ({ ...e, dates: e.dates.filter((x) => x.id !== id), brouillon: {} })),
      ajouterCoucou: (c) => setEtat((e) => ({ ...e, coucous: [c, ...e.coucous] })),
    }),
    [etat],
  );
  return <Contexte.Provider value={valeur}>{children}</Contexte.Provider>;
}

export function useAppState() {
  const e = useContext(Contexte);
  if (!e) throw new Error('useAppState hors StateProvider');
  return e;
}

/** Jours entre aujourd'hui et une date AAAA-MM-JJ (négatif si passée). */
export const joursJusqua = (iso: string) => Math.round((new Date(iso + 'T00:00:00').getTime() - new Date().setHours(0, 0, 0, 0)) / 864e5);

const MOIS = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
const MOIS_LONGS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
export const moisCourt = (iso: string) => MOIS[Number(iso.slice(5, 7)) - 1];
export const jourDe = (iso: string) => String(Number(iso.slice(8, 10)));
export const dateLongue = (iso: string) => `${jourDe(iso)} ${MOIS_LONGS[Number(iso.slice(5, 7)) - 1]} ${iso.slice(0, 4)}`;
export const dateFr = (iso: string) => `${iso.slice(8, 10)}/${iso.slice(5, 7)}/${iso.slice(0, 4)}`;
/** "12/11/2025" -> "2025-11-12", ou undefined si invalide */
export function isoDepuisFr(fr: string) {
  const m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(fr);
  if (!m) return undefined;
  const d = new Date(`${m[3]}-${m[2]}-${m[1]}T00:00:00`);
  return d.getMonth() + 1 === Number(m[2]) ? `${m[3]}-${m[2]}-${m[1]}` : undefined;
}
export const delaiTexte = (iso: string) => {
  const j = joursJusqua(iso);
  if (j === 0) return 'aujourd’hui';
  if (j > 0) return j >= 60 ? `dans ${Math.round(j / 30)} mois` : `dans ${j} jour${j > 1 ? 's' : ''}`;
  return `il y a ${-j} jours`;
};
