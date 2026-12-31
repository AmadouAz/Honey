import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';

export type Stroke = { d: string; color: number; thickness: number };
export type DateKind = { id: string; emoji: string; name: string };
export type ImportantDate = { id: string; type: string; emoji: string; name: string; date: string; everyYear: boolean; reminder: boolean };
export type HelloMessage = { id: string; direction: 'received' | 'sent'; when: string; hour: string; dayName: string; strokes?: Stroke[] };

export const DATE_TYPES: DateKind[] = [
  { id: 'anniversaire', emoji: '🎂', name: 'Anniversaire' },
  { id: 'rencontre', emoji: '💞', name: 'Rencontre' },
  { id: 'baiser', emoji: '💋', name: 'Premier baiser' },
  { id: 'voyage', emoji: '✈️', name: 'Premier voyage' },
  { id: 'emmenagement', emoji: '🏠', name: 'Emménagement' },
  { id: 'fiancailles', emoji: '💍', name: 'Fiançailles' },
  { id: 'autre', emoji: '✨', name: 'Autre' },
];

const isoDay = (offset: number) => new Date(Date.now() + offset * 864e5).toISOString().slice(0, 10);

type AppState = {
  firstName: string;
  love: string;
  since: string; // YYYY-MM-DD
  answer: string;
  linked: boolean;
  photo?: string;
  dates: ImportantDate[];
  hellos: HelloMessage[];
  /** date being created or edited */
  draft: Partial<ImportantDate>;
  update: (p: Partial<Omit<AppState, 'update' | 'addDate' | 'removeDate' | 'addHello'>>) => void;
  addDate: (d: ImportantDate) => void;
  removeDate: (id: string) => void;
  addHello: (c: HelloMessage) => void;
};

const StateContext = createContext<AppState | null>(null);

// Demo data: to be replaced by the server.
export function StateProvider({ children }: { children: ReactNode }) {
  const [appState, setAppState] = useState({
    firstName: 'Awa',
    love: 'Koffi',
    since: isoDay(-412),
    answer: '',
    linked: true,
    photo: undefined as string | undefined,
    dates: [
      { id: '1', type: 'anniversaire', emoji: '🎂', name: 'Notre anniversaire', date: isoDay(12), everyYear: true, reminder: true },
      { id: '2', type: 'anniversaire', emoji: '🎂', name: 'Anniversaire de Koffi', date: isoDay(92), everyYear: true, reminder: false },
    ] as ImportantDate[],
    hellos: [
      { id: 'a', direction: 'received', dayName: 'Aujourd’hui', hour: '21:42', when: 'Aujourd’hui · 21:42' },
      { id: 'b', direction: 'sent', dayName: 'Aujourd’hui', hour: '18:05', when: 'Aujourd’hui · 18:05' },
      { id: 'c', direction: 'sent', dayName: 'Hier', hour: '22:10', when: 'Hier · 22:10' },
      { id: 'd', direction: 'received', dayName: 'Dimanche 21 décembre', hour: '09:12', when: 'Dimanche 21 décembre · 09:12' },
    ] as HelloMessage[],
    draft: {} as Partial<ImportantDate>,
  });
  const value = useMemo<AppState>(
    () => ({
      ...appState,
      update: (p) => setAppState((e) => ({ ...e, ...p })),
      addDate: (d) => setAppState((e) => ({ ...e, dates: [...e.dates.filter((x) => x.id !== d.id), d], draft: {} })),
      removeDate: (id) => setAppState((e) => ({ ...e, dates: e.dates.filter((x) => x.id !== id), draft: {} })),
      addHello: (c) => setAppState((e) => ({ ...e, hellos: [c, ...e.hellos] })),
    }),
    [appState],
  );
  return <StateContext.Provider value={value}>{children}</StateContext.Provider>;
}

export function useAppState() {
  const e = useContext(StateContext);
  if (!e) throw new Error('useAppState must be used inside StateProvider');
  return e;
}

/** Days between today and a YYYY-MM-DD date (negative if in the past). */
export const daysUntil = (iso: string) => Math.round((new Date(iso + 'T00:00:00').getTime() - new Date().setHours(0, 0, 0, 0)) / 864e5);

const SHORT_MONTHS = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
const LONG_MONTHS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
export const shortMonth = (iso: string) => SHORT_MONTHS[Number(iso.slice(5, 7)) - 1];
export const dayOf = (iso: string) => String(Number(iso.slice(8, 10)));
export const longDate = (iso: string) => `${dayOf(iso)} ${LONG_MONTHS[Number(iso.slice(5, 7)) - 1]} ${iso.slice(0, 4)}`;
export const dateFr = (iso: string) => `${iso.slice(8, 10)}/${iso.slice(5, 7)}/${iso.slice(0, 4)}`;
/** "12/11/2025" -> "2025-11-12", or undefined if invalid */
export function isoFromFr(fr: string) {
  const m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(fr);
  if (!m) return undefined;
  const d = new Date(`${m[3]}-${m[2]}-${m[1]}T00:00:00`);
  return d.getMonth() + 1 === Number(m[2]) ? `${m[3]}-${m[2]}-${m[1]}` : undefined;
}
export const delayText = (iso: string) => {
  const j = daysUntil(iso);
  if (j === 0) return 'aujourd’hui';
  if (j > 0) return j >= 60 ? `dans ${Math.round(j / 30)} mois` : `dans ${j} jour${j > 1 ? 's' : ''}`;
  return `il y a ${-j} jours`;
};
