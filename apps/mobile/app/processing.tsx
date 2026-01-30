import { useEffect, useRef } from "react";
import { View, StyleSheet, Text, ActivityIndicator } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { analyzeImage } from "../lib/api";
import { colors } from "../lib/theme";

export default function ProcessingScreen() {
  const { image } = useLocalSearchParams<{ image: string }>();
  const router = useRouter();
  const hasStarted = useRef(false);

  useEffect(() => {
    if (!image || hasStarted.current) return;
    hasStarted.current = true;

    async function runAnalysis() {
      const result = await analyzeImage(image!);

      if (result.success) {
        router.replace({
          pathname: "/results",
          params: { markdown: result.markdown },
        });
      } else {
        router.replace({
          pathname: "/error",
          params: { code: result.code, image },
        });
      }
    }

    runAnalysis();
  }, [image, router]);

  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color={colors.primary} />
      <Text style={styles.message}>Analyzing your Pictos...</Text>
      <Text style={styles.hint}>This may take a moment</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: "center",
    alignItems: "center",
    gap: 16,
  },
  message: {
    fontSize: 18,
    fontWeight: "600",
    color: colors.text,
    textAlign: "center",
  },
  hint: {
    fontSize: 14,
    color: colors.textMuted,
    textAlign: "center",
  },
});
