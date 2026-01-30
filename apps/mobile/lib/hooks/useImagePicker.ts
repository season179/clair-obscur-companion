import { useState } from "react";
import * as ImagePicker from "expo-image-picker";

export function useImagePicker() {
  const [isLoading, setIsLoading] = useState(false);

  const takePhoto = async (): Promise<string | null> => {
    setIsLoading(true);
    try {
      const { status } = await ImagePicker.requestCameraPermissionsAsync();
      if (status !== "granted") {
        return null;
      }

      const result = await ImagePicker.launchCameraAsync({
        mediaTypes: ["images"],
        quality: 0.8,
        base64: true,
      });

      if (result.canceled || !result.assets[0]?.base64) {
        return null;
      }

      return result.assets[0].base64;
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
        quality: 0.8,
        base64: true,
      });

      if (result.canceled || !result.assets[0]?.base64) {
        return null;
      }

      return result.assets[0].base64;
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
