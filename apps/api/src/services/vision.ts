import { generateText, createGateway } from "ai";
import { AppError } from "../lib/errors";

export interface Env {
  AI_GATEWAY_API_KEY: string;
  AI_MODEL: string;
}

export interface DetectedPicto {
  name: string;
  description?: string;
}

export async function analyzeImage(
  base64Image: string,
  env: Env
): Promise<DetectedPicto[]> {
  const gateway = createGateway({
    apiKey: env.AI_GATEWAY_API_KEY,
  });

  // Remove data URL prefix if present
  const imageData = base64Image.replace(/^data:image\/\w+;base64,/, "");

  try {
    const { text } = await generateText({
      model: gateway(env.AI_MODEL),
      messages: [
        {
          role: "user",
          content: [
            {
              type: "text",
              text: `Analyze this screenshot from the game "Clair Obscur: Expedition 33".

Identify all visible Pictos (collectible items/abilities that can be equipped to characters).
For each Picto, extract:
1. The name of the Picto
2. Any visible description or effect

Return your response as a JSON array:
[{"name": "Picto Name", "description": "Effect description if visible"}]

If no Pictos are visible or the image is not from this game, return an empty array [].
Only return the JSON array, no other text.`,
            },
            {
              type: "image",
              image: `data:image/jpeg;base64,${imageData}`,
            },
          ],
        },
      ],
    });

    // Parse the JSON response, handling potential markdown code blocks
    let jsonText = text.trim();
    if (jsonText.startsWith("```")) {
      jsonText = jsonText.replace(/^```(?:json)?\n?/, "").replace(/\n?```$/, "");
    }

    const pictos = JSON.parse(jsonText) as DetectedPicto[];

    if (!Array.isArray(pictos)) {
      throw new AppError("VISION_FAILED", "Invalid response format from vision model");
    }

    if (pictos.length === 0) {
      throw new AppError(
        "VISION_FAILED",
        "No Pictos were detected in the image. Make sure the Pictos screen is clearly visible."
      );
    }

    return pictos;
  } catch (error) {
    if (error instanceof AppError) throw error;
    throw new AppError("VISION_FAILED", "Failed to analyze the image");
  }
}
