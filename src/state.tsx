import { useQuery, useQueryClient } from '@tanstack/react-query';
import type { Href } from 'expo-router';
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { Alert } from 'react-native';

import { useAuth } from '@/auth';
import { supabase } from '@/supabase';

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

type LocalFields = {
  firstName: string;
  love: string;
  since: string; // YYYY-MM-DD
  answer: string;
  photo?: string;
  /** invitation code typed by the partner who joins */
  joinCode: string;
  /** date being created or edited */
  draft: Partial<ImportantDate>;
};

export type OnboardingStep = 'creator' | 'joiner' | 'done';

type CoupleState = LocalFields & {
  /** false while the profile and couple are loading for a signed-in user */
  ready: boolean;
  inCouple: boolean;
  /** where the sign-up flow stands (creator or joiner while onboarding, done afterwards) */
  onboardingStep?: OnboardingStep;
  /** both partners are in the couple */
  linked: boolean;
  dates: ImportantDate[];
  hellos: HelloMessage[];
  update: (p: Partial<LocalFields>) => void;
  /** Creates (or joins) the couple after sign-in and returns where to go next. With `createCouple: false` (plain sign-in), an account without a couple is sent to onboarding instead. */
  finishSignIn: (options?: { createCouple?: boolean }) => Promise<{ next?: Href; error?: string }>;
  addDate: (d: ImportantDate) => Promise<void>;
  removeDate: (id: string) => Promise<void>;
  addHello: (strokes: Stroke[]) => Promise<void>;
  leaveCouple: () => Promise<void>;
};

const StateContext = createContext<CoupleState | null>(null);

const today = () => new Date().toISOString().slice(0, 10);
const pad = (n: number) => String(n).padStart(2, '0');
const failure = (e: { message: string }) => Alert.alert('Une erreur est survenue', e.message);
const friendly = (message: string) =>
  ({
    'invalid code': 'Ce code est invalide ou a expiré.',
    'too many attempts': 'Trop d’essais. Réessaie dans une heure.',
    'couple is full': 'Ce couple est déjà complet.',
  })[message] ?? message;

function toHello(row: { id: string; sender_id: string; strokes: Stroke[] | null; created_at: string }, me?: string): HelloMessage {
  const at = new Date(row.created_at);
  const startOfDay = (d: Date) => new Date(d).setHours(0, 0, 0, 0);
  const ago = Math.round((startOfDay(new Date()) - startOfDay(at)) / 864e5);
  const long = at.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });
  const dayName = ago === 0 ? 'Aujourd’hui' : ago === 1 ? 'Hier' : long.charAt(0).toUpperCase() + long.slice(1);
  const hour = `${pad(at.getHours())}:${pad(at.getMinutes())}`;
  return { id: row.id, direction: row.sender_id === me ? 'sent' : 'received', dayName, hour, when: `${dayName} · ${hour}`, strokes: row.strokes ?? undefined };
}

export function StateProvider({ children }: { children: ReactNode }) {
  const { session } = useAuth();
  const me = session?.user.id;
  const queryClient = useQueryClient();
  const [local, setLocal] = useState<LocalFields>({ firstName: '', love: '', since: today(), answer: '', photo: undefined, joinCode: '', draft: {} });

  const profile = useQuery({
    queryKey: ['profile', me],
    enabled: !!me,
    queryFn: async () => {
      const { data, error } = await supabase.from('profiles').select('first_name, photo_path, partner_name, onboarding_step').eq('id', me!).single();
      if (error) throw error;
      return data as { first_name: string; photo_path: string | null; partner_name: string | null; onboarding_step: OnboardingStep };
    },
  });

  const couple = useQuery({
    queryKey: ['couple', me],
    enabled: !!me,
    queryFn: async () => {
      const { data: members, error } = await supabase.from('couple_members').select('couple_id, user_id');
      if (error) throw error;
      const mine = members.find((m) => m.user_id === me);
      if (!mine) return null;
      const partnerId = members.find((m) => m.user_id !== me)?.user_id as string | undefined;
      const [{ data: row }, { data: partner }] = await Promise.all([
        supabase.from('couples').select('since').eq('id', mine.couple_id).single(),
        partnerId ? supabase.from('profiles').select('first_name').eq('id', partnerId).single() : Promise.resolve({ data: null }),
      ]);
      return { id: mine.couple_id as string, since: (row?.since as string | null) ?? undefined, partnerId, partnerName: (partner?.first_name as string | undefined) || undefined };
    },
  });
  const cid = couple.data?.id;

  const dates = useQuery({
    queryKey: ['dates', cid],
    enabled: !!cid,
    queryFn: async (): Promise<ImportantDate[]> => {
      const { data, error } = await supabase.from('important_dates').select('id, type, emoji, name, date, every_year, reminder').order('created_at');
      if (error) throw error;
      return data.map((d) => ({ id: d.id, type: d.type, emoji: d.emoji, name: d.name, date: d.date, everyYear: d.every_year, reminder: d.reminder }));
    },
  });

  const hellos = useQuery({
    queryKey: ['hellos', cid],
    enabled: !!cid,
    queryFn: async (): Promise<HelloMessage[]> => {
      const { data, error } = await supabase.from('hellos').select('id, sender_id, strokes, created_at').order('created_at', { ascending: false });
      if (error) throw error;
      return data.map((r) => toHello(r, me));
    },
  });

  const photoPath = profile.data?.photo_path;
  const photoUrl = useQuery({
    queryKey: ['photo', photoPath],
    enabled: !!photoPath,
    staleTime: 50 * 60_000,
    queryFn: async () => (await supabase.storage.from('photos').createSignedUrl(photoPath!, 3600)).data?.signedUrl ?? null,
  });

  // Live updates: the partner's hellos and date changes show up without a refresh.
  useEffect(() => {
    if (!cid) return;
    const channel = supabase
      .channel(`couple-${cid}`)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'hellos', filter: `couple_id=eq.${cid}` }, () => queryClient.invalidateQueries({ queryKey: ['hellos', cid] }))
      .on('postgres_changes', { event: '*', schema: 'public', table: 'important_dates', filter: `couple_id=eq.${cid}` }, () => queryClient.invalidateQueries({ queryKey: ['dates', cid] }))
      .subscribe();
    return () => void supabase.removeChannel(channel);
  }, [cid, queryClient]);

  const value = useMemo<CoupleState>(() => {
    const refresh = (...keys: string[]) => Promise.all(keys.map((k) => queryClient.invalidateQueries({ queryKey: [k] })));

    const uploadPhoto = async (uri: string) => {
      if (!me) return;
      const path = `${me}/avatar.jpg`;
      const body = await (await fetch(uri)).arrayBuffer();
      const up = await supabase.storage.from('photos').upload(path, body, { contentType: 'image/jpeg', upsert: true });
      if (up.error) return failure(up.error);
      await supabase.from('profiles').update({ photo_path: path }).eq('id', me);
      await refresh('profile');
    };

    return {
      ...local,
      firstName: profile.data?.first_name || local.firstName,
      love: couple.data?.partnerName || profile.data?.partner_name || local.love,
      since: couple.data?.since || local.since,
      photo: local.photo ?? photoUrl.data ?? undefined,
      ready: !me || (!profile.isLoading && !couple.isLoading),
      inCouple: !!couple.data,
      onboardingStep: profile.data?.onboarding_step,
      linked: !!couple.data?.partnerId,
      dates: dates.data ?? [],
      hellos: hellos.data ?? [],

      update: (p) => {
        setLocal((l) => ({ ...l, ...p }));
        if (!me) return;
        if (p.photo) void uploadPhoto(p.photo);
        const profileChanges = { ...(p.firstName !== undefined && { first_name: p.firstName }), ...(p.love !== undefined && { partner_name: p.love }) };
        if (Object.keys(profileChanges).length) void supabase.from('profiles').update(profileChanges).eq('id', me).then(() => refresh('profile'));
        if (p.since && cid) void supabase.from('couples').update({ since: p.since }).eq('id', cid).then(() => refresh('couple'));
      },

      finishSignIn: async ({ createCouple = true } = {}) => {
        // Read the session now: `me` is stale right after signInWithIdToken (React has not re-rendered yet).
        const uid = (await supabase.auth.getSession()).data.session?.user.id;
        if (!uid) return { error: 'Session introuvable, réessaie.' };
        const { data: member, error: lookup } = await supabase.from('couple_members').select('couple_id').eq('user_id', uid).maybeSingle();
        if (lookup) return { error: lookup.message };
        if (!member && !createCouple) return { next: '/first-name' };
        if (!member) {
          const { error } = local.joinCode ? await supabase.rpc('join_couple', { p_code: local.joinCode }) : await supabase.rpc('create_couple', { p_since: local.since });
          if (error) return { error: friendly(error.message) };
          const changes = { onboarding_step: local.joinCode ? 'joiner' : 'creator', ...(local.firstName.trim() && { first_name: local.firstName.trim() }), ...(local.love.trim() && { partner_name: local.love.trim() }) };
          await supabase.from('profiles').update(changes).eq('id', uid);
        }
        await queryClient.refetchQueries({ queryKey: ['profile'] });
        await queryClient.refetchQueries({ queryKey: ['couple'] });
        const step = (await supabase.from('profiles').select('onboarding_step').eq('id', uid).single()).data?.onboarding_step as OnboardingStep | undefined;
        return { next: step === 'joiner' ? '/connected' : step === 'creator' ? '/photo' : '/home' };
      },

      addDate: async (d) => {
        if (!cid) return;
        const row = { type: d.type, emoji: d.emoji, name: d.name, date: d.date, every_year: d.everyYear, reminder: d.reminder };
        const exists = (dates.data ?? []).some((x) => x.id === d.id);
        const { error } = exists ? await supabase.from('important_dates').update(row).eq('id', d.id) : await supabase.from('important_dates').insert({ ...row, couple_id: cid });
        if (error) failure(error);
        setLocal((l) => ({ ...l, draft: {} }));
        await refresh('dates');
      },
      removeDate: async (id) => {
        const { error } = await supabase.from('important_dates').delete().eq('id', id);
        if (error) failure(error);
        setLocal((l) => ({ ...l, draft: {} }));
        await refresh('dates');
      },
      addHello: async (strokes) => {
        if (!cid) return;
        const { error } = await supabase.from('hellos').insert({ couple_id: cid, strokes });
        if (error) failure(error);
        await refresh('hellos');
      },
      leaveCouple: async () => {
        const { error } = await supabase.rpc('leave_couple');
        if (error) return failure(error);
        queryClient.removeQueries({ queryKey: ['dates'] });
        queryClient.removeQueries({ queryKey: ['hellos'] });
        await refresh('couple');
      },
    };
  }, [local, profile, couple, dates, hellos, photoUrl, me, cid, queryClient]);

  return <StateContext.Provider value={value}>{children}</StateContext.Provider>;
}

export function useAppState() {
  const state = useContext(StateContext);
  if (!state) throw new Error('useAppState must be used inside StateProvider');
  return state;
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
