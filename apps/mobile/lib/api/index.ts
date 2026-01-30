import type { SSEEvent, ErrorCode } from "@clair-obscur/shared";
import { analyzeMockImage } from "./mock";
import { analyzeRealImage } from "./client";

const USE_MOCK = process.env.EXPO_PUBLIC_USE_MOCK === "true";

export function analyzeImage(
  image: string,
  onEvent: (event: SSEEvent) => void,
  onError: (code: ErrorCode) => void
): () => void {
  if (USE_MOCK) {
    return analyzeMockImage(image, onEvent, onError);
  } else {
    return analyzeRealImage(image, onEvent, onError);
  }
}
