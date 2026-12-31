import { Image } from 'expo-image';
import * as ImagePicker from 'expo-image-picker';
import { Text, View } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';

import { Illus } from '@/components/page';
import { useAppState } from '@/state';

export function usePhotoPicker() {
  const { uppercase } = useAppState();
  const keep = (r: ImagePicker.ImagePickerResult) => {
    if (!r.canceled) uppercase({ photo: r.assets[0].uri });
    return !r.canceled;
  };
  return {
    take: async () => {
      const p = await ImagePicker.requestCameraPermissionsAsync();
      return p.granted ? keep(await ImagePicker.launchCameraAsync({ allowsEditing: true, aspect: [1, 1], quality: 0.8 })) : false;
    },
    gallery: async () => keep(await ImagePicker.launchImageLibraryAsync({ allowsEditing: true, aspect: [1, 1], quality: 0.8 })),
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
