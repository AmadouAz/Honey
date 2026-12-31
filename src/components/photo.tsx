import { Image } from 'expo-image';
import * as ImagePicker from 'expo-image-picker';
import { router } from 'expo-router';
import { Text, View } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';

import { Illus } from '@/components/page';
import { useAppState } from '@/state';

/** Picks a photo, then opens the circle crop; `next` is where to go once it is validated (default: back). */
export function usePhotoPicker(next?: string) {
  const crop = (r: ImagePicker.ImagePickerResult) => {
    if (r.canceled) return;
    const { uri, width, height } = r.assets[0];
    router.push({ pathname: '/photo-crop', params: { uri, width, height, ...(next && { next }) } });
  };
  return {
    take: async () => {
      const p = await ImagePicker.requestCameraPermissionsAsync();
      if (p.granted) crop(await ImagePicker.launchCameraAsync({ cameraType: ImagePicker.CameraType.front, quality: 1 }));
    },
    gallery: async () => crop(await ImagePicker.launchImageLibraryAsync({ quality: 1 })),
  };
}

export function AvatarPhoto({ size = 180, letter }: { size?: number; letter?: string }) {
  const { photo } = useAppState();
  const { theme } = useUnistyles();
  return (
    <View style={[styles.avatar, { width: size, height: size, borderRadius: size / 2 }]}>
      {photo ? <Image source={{ uri: photo }} style={{ width: size, height: size }} /> : letter ? <Text style={{ fontFamily: theme.fonts.title, fontSize: size * 0.45, color: theme.colors.text }}>{letter}</Text> : <Illus name="device" size={size * 0.62} />}
    </View>
  );
}


const styles = StyleSheet.create((theme) => ({
  avatar: { backgroundColor: theme.colors.aquaTint, borderWidth: 2, borderColor: theme.colors.linkColor, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
}));
