import type { SSEEvent, ErrorCode, PictoAnalysisRequest } from "@clair-obscur/shared";
import EventSource from "react-native-sse";

const API_URL = process.env.EXPO_PUBLIC_API_URL || "http://localhost:8787";

export function analyzeRealImage(
  image: string,
  onEvent: (event: SSEEvent) => void,
  onError: (code: ErrorCode) => void
): () => void {
  const request: PictoAnalysisRequest = {
    image,
    mimeType: "image/jpeg",
  };

  // Use POST request with SSE response
  const es = new EventSource<"progress" | "complete" | "error">(
    `${API_URL}/v1/picto-analyses`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(request),
    }
  );

  es.addEventListener("progress", (event) => {
    if (event.data) {
      try {
        const data = JSON.parse(event.data);
        onEvent({
          type: "progress",
          stage: data.stage,
          message: data.message,
        });
      } catch {
        // Ignore parse errors
      }
    }
  });

  es.addEventListener("complete", (event) => {
    if (event.data) {
      try {
        const data = JSON.parse(event.data);
        onEvent({
          type: "complete",
          markdown: data.markdown,
        });
        es.close();
      } catch {
        onError("UNKNOWN_ERROR");
        es.close();
      }
    }
  });

  es.addEventListener("error", (event) => {
    const eventData = (event as { data?: string }).data;
    if (eventData) {
      try {
        const data = JSON.parse(eventData);
        onError(data.code || "UNKNOWN_ERROR");
      } catch {
        onError("UNKNOWN_ERROR");
      }
    } else {
      onError("UNKNOWN_ERROR");
    }
    es.close();
  });

  return () => es.close();
}
