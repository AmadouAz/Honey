// Run with: bun src/flow-machine.check.ts
import { createActor } from 'xstate';

import { flowMachine, impl } from '@/flow-machine';

const start = () => {
  const a = createActor(flowMachine).start();
  return { send: a.send, value: () => a.getSnapshot().value, error: () => a.getSnapshot().context.error };
};
const eq = (actual: unknown, expected: unknown, what: string) => {
  if (JSON.stringify(actual) !== JSON.stringify(expected)) throw new Error(`${what}: got ${JSON.stringify(actual)}, wanted ${JSON.stringify(expected)}`);
};
const tick = () => new Promise((r) => setTimeout(r, 0));

async function main() {
  // Launch resolves the sequence.
  let a = start();
  a.send({ type: 'SYNC', session: true, inCouple: true, step: 'creator' });
  eq(a.value(), 'creator', 'resume creator');
  a = start();
  a.send({ type: 'SYNC', session: true, inCouple: false });
  eq(a.value(), { setup: 'idle' }, 'signed in without couple');

  // Onboarding ends in the app, stale data is ignored, signing out leaves.
  a = start();
  a.send({ type: 'SYNC', session: true, inCouple: true, step: 'joiner' });
  a.send({ type: 'DONE' });
  a.send({ type: 'SYNC', session: true, inCouple: true, step: 'joiner' });
  eq(a.value(), 'app', 'stays in the app');
  a.send({ type: 'SYNC', session: false, inCouple: false });
  eq(a.value(), { signedOut: 'idle' }, 'sign out');

  // Sign-in goes through finishing and lands where finishSignIn says; the new session does not interrupt it.
  impl.finish = async () => ({ next: '/photo' });
  a = start();
  a.send({ type: 'SYNC', session: false, inCouple: false });
  a.send({ type: 'FINISH', createCouple: true });
  a.send({ type: 'SYNC', session: true, inCouple: false });
  eq(a.value(), { signedOut: 'finishing' }, 'finishing');
  await tick();
  eq(a.value(), 'creator', 'lands on creator');

  // A failed finish stays put with the error.
  impl.finish = async () => ({ error: 'Ce code est invalide ou a expiré.' });
  a = start();
  a.send({ type: 'SYNC', session: false, inCouple: false });
  a.send({ type: 'FINISH', createCouple: true });
  await tick();
  eq(a.value(), { signedOut: 'idle' }, 'back to idle');
  eq(a.error(), 'Ce code est invalide ou a expiré.', 'error kept');
}

main().then(() => console.log('flow machine: ok'));
