import type {
  ErrorCode,
  PictoAnalysisRequest,
  PictoAnalysisResponse,
} from "@clair-obscur/shared";

const API_URL = process.env.EXPO_PUBLIC_API_URL || "http://localhost:8787";

export type AnalysisResult =
  | { success: true; markdown: string }
  | { success: false; code: ErrorCode };

export async function analyzeRealImage(image: string): Promise<AnalysisResult> {
  const request: PictoAnalysisRequest = {
    image,
    mimeType: "image/jpeg",
  };

  try {
    const response = await fetch(`${API_URL}/v1/picto-analyses`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(request),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => null);
      const code: ErrorCode = errorData?.error?.code || "UNKNOWN_ERROR";
      return { success: false, code };
    }

    const data: PictoAnalysisResponse = await response.json();
    return { success: true, markdown: data.markdown };
  } catch {
    return { success: false, code: "UNKNOWN_ERROR" };
  }
}
