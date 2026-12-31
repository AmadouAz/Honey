import type { Href } from 'expo-router';
import { assign, fromPromise, setup } from 'xstate';

import type { OnboardingStep } from '@/state';

/**
 * Which sequence of screens the person is in. The machine only moves between sequences; inside one, screens
 * navigate normally. Entering a sequence empties the stack, so earlier sequences cannot be reached by going back.
 *
 * booting → signedOut (welcome, sign-in, join, creation questions, account)
 *         → setup     (signed in without a couple: creation questions)
 *         → creator   (photo, invite, invitation sent/pending)
 *         → joiner    (connected, notifications)
 *         → app       (tabs and everything opened from them)
 */
export type FinishResult = { next?: Href; error?: string };

/** Creates or joins the couple; swapped in by FlowProvider because it needs the app state. */
export const impl = {
  finish: async (_input: { createCouple: boolean }): Promise<FinishResult> => ({}),
  markDone: async () => {},
};

const flow = setup({
  types: {
    context: {} as { createCouple: boolean; error?: string },
    events: {} as
      | { type: 'SYNC'; session: boolean; inCouple: boolean; step?: OnboardingStep }
      | { type: 'FINISH'; createCouple: boolean }
      | { type: 'DONE' }
      | { type: 'RELATION_ENDED' },
  },
  actors: { finish: fromPromise<FinishResult, { createCouple: boolean }>(({ input }) => impl.finish(input)) },
  actions: { markDone: () => void impl.markDone() },
});

// Creating or joining the couple after sign-in; shared by `signedOut` and `setup`.
const idle = flow.createStateConfig({
  on: { FINISH: { target: 'finishing', actions: assign({ createCouple: ({ event }) => event.createCouple, error: () => undefined }) } },
});
const finishing = flow.createStateConfig({
  invoke: {
    src: 'finish',
    input: ({ context }) => ({ createCouple: context.createCouple }),
    onDone: [
      { guard: ({ event }) => !!event.output.error, target: 'idle', actions: assign({ error: ({ event }) => event.output.error }) },
      { guard: ({ event }) => event.output.next === '/home', target: '#flow.app' },
      { guard: ({ event }) => event.output.next === '/connected', target: '#flow.joiner' },
      { guard: ({ event }) => event.output.next === '/photo', target: '#flow.creator' },
      { target: '#flow.setup' },
    ],
    onError: { target: 'idle', actions: assign({ error: () => 'Une erreur est survenue, réessaie.' }) },
  },
});
// Losing the session sends anyone signed in back to the start (signing in itself goes through FINISH).
const signOut = { SYNC: { guard: ({ event }: { event: { session: boolean } }) => !event.session, target: '#flow.signedOut' } };

export const flowMachine = flow.createMachine({
  id: 'flow',
  initial: 'booting',
  context: { createCouple: true },
  states: {
    booting: {
      on: {
        SYNC: [
          { guard: ({ event }) => !event.session, target: 'signedOut' },
          { guard: ({ event }) => !event.inCouple, target: 'setup' },
          { guard: ({ event }) => event.step === 'creator', target: 'creator' },
          { guard: ({ event }) => event.step === 'joiner', target: 'joiner' },
          { target: 'app' },
        ],
      },
    },
    signedOut: { initial: 'idle', states: { idle, finishing } },
    setup: { initial: 'idle', on: signOut, states: { idle, finishing } },
    creator: { on: { ...signOut, DONE: { target: 'app', actions: 'markDone' } } },
    joiner: { on: { ...signOut, DONE: { target: 'app', actions: 'markDone' } } },
    app: { on: { ...signOut, RELATION_ENDED: 'setup' } },
  },
});

export type Sequence = 'booting' | 'signedOut' | 'setup' | 'creator' | 'joiner' | 'app';
