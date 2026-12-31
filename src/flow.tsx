import { useActorRef, useSelector } from '@xstate/react';
import type { Href } from 'expo-router';
import { createContext, type ReactNode, useContext, useEffect, useRef } from 'react';
import type { ActorRefFrom } from 'xstate';

import { useAuth } from '@/auth';
import { flowMachine, impl, type Sequence } from '@/flow-machine';
import { resetTo } from '@/navigation';
import { useAppState } from '@/state';
import { supabase } from '@/supabase';

/** First screen of each sequence. */
export const ENTRY: Record<Exclude<Sequence, 'booting'>, Href> = {
  signedOut: '/',
  setup: '/first-name',
  creator: '/photo',
  joiner: '/connected',
  app: '/home',
};

const FlowContext = createContext<ActorRefFrom<typeof flowMachine> | null>(null);

export function FlowProvider({ children }: { children: ReactNode }) {
  const actor = useActorRef(flowMachine);
  const { ready: authReady, session } = useAuth();
  const { ready, inCouple, onboardingStep, finishSignIn } = useAppState();

  useEffect(() => {
    impl.finish = finishSignIn;
    impl.markDone = async () => {
      const uid = (await supabase.auth.getSession()).data.session?.user.id;
      if (uid) await supabase.from('profiles').update({ onboarding_step: 'done' }).eq('id', uid);
    };
  }, [finishSignIn]);

  useEffect(() => {
    if (authReady && ready) actor.send({ type: 'SYNC', session: !!session, inCouple, step: onboardingStep });
  }, [actor, authReady, ready, session, inCouple, onboardingStep]);

  // Entering another sequence empties the stack (the first resolution is handled by the index screen).
  const sequence = useSelector(actor, (s) => (typeof s.value === 'string' ? s.value : Object.keys(s.value)[0]) as Sequence);
  const previous = useRef<Sequence>('booting');
  useEffect(() => {
    if (previous.current !== 'booting' && sequence !== previous.current && sequence !== 'booting') resetTo(ENTRY[sequence]);
    previous.current = sequence;
  }, [sequence]);

  return <FlowContext.Provider value={actor}>{children}</FlowContext.Provider>;
}

export function useFlow() {
  const actor = useContext(FlowContext);
  if (!actor) throw new Error('useFlow must be used inside FlowProvider');
  const snapshot = useSelector(actor, (s) => s);
  const sequence = (typeof snapshot.value === 'string' ? snapshot.value : Object.keys(snapshot.value)[0]) as Sequence;
  return {
    sequence,
    /** true while the couple is being created or joined after sign-in */
    busy: snapshot.matches({ signedOut: 'finishing' }) || snapshot.matches({ setup: 'finishing' }),
    error: snapshot.context.error,
    send: actor.send,
  };
}
