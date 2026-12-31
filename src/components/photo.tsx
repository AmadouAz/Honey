import { Image } from 'expo-image';
import * as ImagePicker from 'expo-image-picker';
import { Text, View } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';

import { Illus } from '@/components/page';
import { useAppState } from '@/state';

export function usePhotoPicker() {
  const { maj } = useAppState();
  const garder = (r: ImagePicker.ImagePickerResult) => {
    if (!r.canceled) maj({ photo: r.assets[0].uri });
    return !r.canceled;
  };
  return {
    prendre: async () => {
      const p = await ImagePicker.requestCameraPermissionsAsync();
      return p.granted ? garder(await ImagePicker.launchCameraAsync({ allowsEditing: true, aspect: [1, 1], quality: 0.8 })) : false;
    },
    galerie: async () => garder(await ImagePicker.launchImageLibraryAsync({ allowsEditing: true, aspect: [1, 1], quality: 0.8 })),
  };
}

export function AvatarPhoto({ taille = 180, lettre }: { taille?: number; lettre?: string }) {
  const { photo } = useAppState();
  const { theme } = useUnistyles();
  return (
    <View style={[styles.avatar, { width: taille, height: taille, borderRadius: taille / 2 }]}>
      {photo ? <Image source={{ uri: photo }} style={{ width: taille, height: taille }} /> : lettre ? <Text style={{ fontFamily: theme.fonts.titre, fontSize: taille * 0.45, color: theme.colors.texte }}>{lettre}</Text> : <Illus nom="appareil" taille={taille * 0.62} />}
    </View>
  );
}


const styles = StyleSheet.create((theme) => ({
  avatar: { backgroundColor: theme.colors.aquaTeinte, borderWidth: 2, borderColor: theme.colors.lien, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
}));
