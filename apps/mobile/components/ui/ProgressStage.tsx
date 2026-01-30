import { View, Text, StyleSheet, ActivityIndicator } from "react-native";

type StageStatus = "pending" | "active" | "complete";

interface ProgressStageProps {
  label: string;
  status: StageStatus;
}

export function ProgressStage({ label, status }: ProgressStageProps) {
  return (
    <View style={styles.container}>
      <View style={styles.iconContainer}>
        {status === "pending" && <View style={styles.pendingDot} />}
        {status === "active" && <ActivityIndicator color="#8b5cf6" size="small" />}
        {status === "complete" && <Text style={styles.checkmark}>✓</Text>}
      </View>
      <Text
        style={[
          styles.label,
          status === "pending" && styles.pendingLabel,
          status === "active" && styles.activeLabel,
          status === "complete" && styles.completeLabel,
        ]}
      >
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
  },
  iconContainer: {
    width: 32,
    height: 32,
    alignItems: "center",
    justifyContent: "center",
  },
  pendingDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "#4a4a5a",
  },
  checkmark: {
    fontSize: 20,
    color: "#22c55e",
  },
  label: {
    fontSize: 18,
  },
  pendingLabel: {
    color: "#6a6a7a",
  },
  activeLabel: {
    color: "#fff",
    fontWeight: "600",
  },
  completeLabel: {
    color: "#22c55e",
  },
});
