import { View, StyleSheet, Text } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import type { ErrorCode } from "@clair-obscur/shared";
import { ERROR_MESSAGES } from "@clair-obscur/shared";
import { Button } from "../components/ui/Button";
import { colors } from "../lib/theme";

export default function ErrorScreen() {
  const { code, image } = useLocalSearchParams<{
    code: ErrorCode;
    image?: string;
  }>();
  const router = useRouter();

  const errorMessage = code
    ? ERROR_MESSAGES[code] || ERROR_MESSAGES.UNKNOWN_ERROR
    : ERROR_MESSAGES.UNKNOWN_ERROR;

  const handleTryAgain = () => {
    if (image) {
      router.replace({
        pathname: "/processing",
        params: { image },
      });
    } else {
      router.replace("/");
    }
  };

  const handleGoHome = () => {
    router.replace("/");
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.icon}>⚠️</Text>
        <Text style={styles.title}>Something went wrong</Text>
        <Text style={styles.message}>{errorMessage}</Text>
      </View>

      <View style={styles.buttons}>
        {image && (
          <Button title="Try Again" onPress={handleTryAgain} variant="primary" />
        )}
        <Button
          title="Go Home"
          onPress={handleGoHome}
          variant={image ? "secondary" : "primary"}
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
  icon: {
    fontSize: 64,
    marginBottom: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: colors.textBright,
    marginBottom: 12,
    textAlign: "center",
  },
  message: {
    fontSize: 16,
    color: colors.textMuted,
    textAlign: "center",
    paddingHorizontal: 24,
    lineHeight: 24,
  },
  buttons: {
    gap: 12,
    paddingBottom: 24,
  },
});
