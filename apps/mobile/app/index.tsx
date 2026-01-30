import { useState } from "react";
import { View, StyleSheet, Text } from "react-native";
import { useRouter } from "expo-router";
import { useImagePicker } from "../lib/hooks/useImagePicker";
import { Button } from "../components/ui/Button";
import { colors } from "../lib/theme";

export default function HomeScreen() {
  const router = useRouter();
  const { takePhoto, pickFromLibrary, isLoading } = useImagePicker();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleImageCapture = async (source: "camera" | "library") => {
    const base64 =
      source === "camera" ? await takePhoto() : await pickFromLibrary();

    if (base64) {
      setIsSubmitting(true);
      router.push({
        pathname: "/processing",
        params: { image: base64 },
      });
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Picto Analyzer</Text>
        <Text style={styles.subtitle}>
          Take a photo of your Pictos screen to get allocation suggestions
        </Text>
      </View>

      <View style={styles.buttons}>
        <Button
          title="Take Photo"
          onPress={() => handleImageCapture("camera")}
          disabled={isLoading || isSubmitting}
          loading={isLoading || isSubmitting}
          variant="primary"
        />
        <Button
          title="Choose from Library"
          onPress={() => handleImageCapture("library")}
          disabled={isLoading || isSubmitting}
          loading={isLoading || isSubmitting}
          variant="secondary"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: "space-between",
  },
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: colors.textBright,
    marginBottom: 16,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
    color: colors.textMuted,
    textAlign: "center",
    paddingHorizontal: 24,
  },
  buttons: {
    gap: 12,
    paddingBottom: 24,
  },
});
