import * as Notifications from 'expo-notifications';

/** Shows the system permission prompt (once). Resolves true when notifications are allowed. */
export async function askForNotifications() {
  try {
    const current = await Notifications.getPermissionsAsync();
    if (current.granted || !current.canAskAgain) return current.granted;
    return (await Notifications.requestPermissionsAsync()).granted;
  } catch {
    return false;
  }
}
