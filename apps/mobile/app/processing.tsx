import { useEffect, useState, useRef } from "react";
import { View, StyleSheet, Text } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import type { ProgressStage, SSEEvent, ErrorCode } from "@clair-obscur/shared";
import { analyzeImage } from "../lib/api";
import { ProgressStage as ProgressStageComponent } from "../components/ui/ProgressStage";

type StageStatus = "pending" | "active" | "complete";

interface StageState {
  analyzing: StageStatus;
  searching: StageStatus;
  generating: StageStatus;
}

export default function ProcessingScreen() {
  const { image } = useLocalSearchParams<{ image: string }>();
  const router = useRouter();
  const hasStarted = useRef(false);

  const [stages, setStages] = useState<StageState>({
    analyzing: "pending",
    searching: "pending",
    generating: "pending",
  });
  const [currentMessage, setCurrentMessage] = useState("Starting analysis...");

  useEffect(() => {
    if (!image || hasStarted.current) return;
    hasStarted.current = true;

    const handleEvent = (event: SSEEvent) => {
      if (event.type === "progress") {
        setCurrentMessage(event.message);
        updateStageStatus(event.stage);
      } else if (event.type === "complete") {
        setStages({
          analyzing: "complete",
          searching: "complete",
          generating: "complete",
        });
        router.replace({
          pathname: "/results",
          params: { markdown: event.markdown },
        });
      }
    };

    const handleError = (code: ErrorCode) => {
      router.replace({
        pathname: "/error",
        params: { code, image },
      });
    };

    analyzeImage(image, handleEvent, handleError);
  }, [image, router]);

  const updateStageStatus = (currentStage: ProgressStage) => {
    setStages((prev) => {
      const newStages = { ...prev };
      const stageOrder: ProgressStage[] = [
        "analyzing",
        "searching",
        "generating",
      ];
      const currentIndex = stageOrder.indexOf(currentStage);

      stageOrder.forEach((stage, index) => {
        if (index < currentIndex) {
          newStages[stage] = "complete";
        } else if (index === currentIndex) {
          newStages[stage] = "active";
        } else {
          newStages[stage] = "pending";
        }
      });

      return newStages;
    });
  };

  return (
    <View style={styles.container}>
      <View style={styles.stagesContainer}>
        <ProgressStageComponent
          label="Analyzing image"
          status={stages.analyzing}
        />
        <ProgressStageComponent
          label="Searching game info"
          status={stages.searching}
        />
        <ProgressStageComponent
          label="Generating suggestions"
          status={stages.generating}
        />
      </View>

      <Text style={styles.message}>{currentMessage}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: "center",
    alignItems: "center",
  },
  stagesContainer: {
    width: "100%",
    gap: 24,
    marginBottom: 32,
  },
  message: {
    fontSize: 14,
    color: "#a0a0a0",
    textAlign: "center",
  },
});
