import { View, Text, StyleSheet, ActivityIndicator } from "react-native";
import { colors } from "../../lib/theme";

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
        {status === "active" && <ActivityIndicator color={colors.primary} size="small" />}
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
    backgroundColor: colors.backgroundMuted,
  },
  checkmark: {
    fontSize: 20,
    color: colors.success,
  },
  label: {
    fontSize: 18,
  },
  pendingLabel: {
    color: colors.textDisabled,
  },
  activeLabel: {
    color: colors.textBright,
    fontWeight: "600",
  },
  completeLabel: {
    color: colors.success,
  },
});
