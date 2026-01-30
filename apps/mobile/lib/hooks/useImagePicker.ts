import { useState } from "react";
import * as ImagePicker from "expo-image-picker";
import { Image } from "react-native-compressor";
import { File } from "expo-file-system";

export function useImagePicker() {
  const [isLoading, setIsLoading] = useState(false);

  const compressAndConvertToBase64 = async (uri: string): Promise<string> => {
    const compressed = await Image.compress(uri, {
      compressionMethod: "auto",
      maxWidth: 1080,
      quality: 0.8,
    });

    const file = new File(compressed);
    return await file.base64();
  };

  const takePhoto = async (): Promise<string | null> => {
    setIsLoading(true);
    try {
      const { status } = await ImagePicker.requestCameraPermissionsAsync();
      if (status !== "granted") {
        return null;
      }

      const result = await ImagePicker.launchCameraAsync({
        mediaTypes: ["images"],
        quality: 1,
      });

      if (result.canceled || !result.assets[0]?.uri) {
        return null;
      }

      return await compressAndConvertToBase64(result.assets[0].uri);
    } finally {
      setIsLoading(false);
    }
  };

  const pickFromLibrary = async (): Promise<string | null> => {
    setIsLoading(true);
    try {
      const { status } =
        await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (status !== "granted") {
        return null;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ["images"],
        quality: 1,
      });

      if (result.canceled || !result.assets[0]?.uri) {
        return null;
      }

      return await compressAndConvertToBase64(result.assets[0].uri);
    } finally {
      setIsLoading(false);
    }
  };

  return {
    takePhoto,
    pickFromLibrary,
    isLoading,
  };
}
