import { router, type Href } from 'expo-router';

/** Empties the stack, then opens `href`: no way back to the screens that led here (onboarding, sign-in). */
export function resetTo(href: Href) {
  router.dismissAll();
  router.replace(href);
}
