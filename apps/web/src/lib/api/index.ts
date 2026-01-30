import { analyzeMockImage } from "./mock";
import { analyzeRealImage, type AnalysisResult } from "./client";

const USE_MOCK = import.meta.env.VITE_USE_MOCK === "true";

export type { AnalysisResult };

export function analyzeImage(image: string): Promise<AnalysisResult> {
  if (USE_MOCK) {
    return analyzeMockImage(image);
  } else {
    return analyzeRealImage(image);
  }
}
