import { useEffect } from "react";
import { View, StyleSheet, ScrollView } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { MarkdownView } from "../components/ui/MarkdownView";
import { Button } from "../components/ui/Button";

export default function ResultsScreen() {
  const { markdown } = useLocalSearchParams<{ markdown: string }>();
  const router = useRouter();

  useEffect(() => {
    if (!markdown) {
      router.replace("/");
    }
  }, [markdown, router]);

  const handleAnalyzeAnother = () => {
    router.replace("/");
  };

  if (!markdown) {
    return null;
  }

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
        <MarkdownView content={markdown} />
      </ScrollView>

      <View style={styles.footer}>
        <Button
          title="Analyze Another"
          onPress={handleAnalyzeAnother}
          variant="primary"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 16,
  },
  footer: {
    padding: 16,
    paddingBottom: 32,
  },
});
