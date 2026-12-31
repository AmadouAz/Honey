import Constants from 'expo-constants';
import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

import { supabase } from '@/supabase';

/** Saves this device's Expo push token for the signed-in user. Does nothing unless notifications are already allowed. */
export async function registerPushToken() {
  try {
    if (!(await Notifications.getPermissionsAsync()).granted) return;
    // Android needs a channel before it hands out a token.
    if (Platform.OS === 'android') await Notifications.setNotificationChannelAsync('default', { name: 'default', importance: 3 /* DEFAULT */ });
    const { data: token } = await Notifications.getExpoPushTokenAsync({ projectId: Constants.expoConfig?.extra?.eas?.projectId });
    // ponytail: a token already saved by another account on this phone is not reassigned (RLS), add an RPC if two accounts share a device
    await supabase.from('push_tokens').upsert({ token, platform: Platform.OS === 'ios' ? 'ios' : 'android' });
  } catch {
    // offline or push not configured yet: retried at the next launch
  }
}

/** Shows the system permission prompt (once) and saves the push token. Resolves true when notifications are allowed. */
export async function askForNotifications() {
  try {
    const current = await Notifications.getPermissionsAsync();
    const granted = current.granted || (current.canAskAgain && (await Notifications.requestPermissionsAsync()).granted);
    if (granted) await registerPushToken();
    return granted;
  } catch {
    return false;
  }
}
