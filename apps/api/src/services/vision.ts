import { generateText, createGateway } from "ai";
import dedent from "dedent";
import { AppError } from "../lib/errors";

export interface Env {
  AI_GATEWAY_API_KEY: string;
  AI_MODEL: string;
}

export interface DetectedPicto {
  name: string;
  description?: string;
  luminas?: string[];
}

const VISION_SYSTEM_PROMPT = dedent`
  You are a vision analysis assistant for "Clair Obscur: Expedition 33", a turn-based RPG.

  ## About Pictos
  Pictos are equippable items that boost character stats and provide passive abilities called Luminas.
  They can be equipped to any of the 6 playable characters: Gustave, Lune, Maelle, Sciel, Verso, Monoco.

  ## Picto UI Appearance
  In the game, Pictos typically appear in:
  - A grid or list view in the equipment/inventory menu
  - Each Picto card shows: an icon, the Picto name, and often a description or stat bonuses
  - Picto names are usually stylized (e.g., "Painted Power", "Critical Burn", "Energy Master")

  ## Known Picto/Lumina Examples
  Common Pictos and Luminas include:
  - Cheater (Extra turns)
  - Energy Master (AP efficiency)
  - First Strike (Opening advantage)
  - Critical Burn, Painted Power, Energising Burn (Offensive)
  - Powerful on Shell, Longer Powerful, Greater Shell (Support)
  - At Death's Door, Second Chance, Breaking Death (Death-based)

  Your task is to accurately identify and extract Picto information from screenshots.
`;

const VISION_USER_PROMPT = dedent`
  Analyze this screenshot and identify all visible Pictos.

  For each Picto found, extract:
  - **name**: The exact name as displayed (required)
  - **description**: Any visible effect description or stat bonuses (optional)
  - **luminas**: Any visible Lumina abilities provided by this Picto (optional)

  ## Response Format
  Return a JSON array of objects:
  [
    {
      "name": "Picto Name",
      "description": "Effect or stats if visible",
      "luminas": ["Lumina 1", "Lumina 2"]
    }
  ]

  ## Edge Cases
  - If this is NOT a Picto/equipment screen, return: []
  - If Pictos are partially visible, include only those with readable names
  - If uncertain about a name, include your best guess with [?] suffix

  Return ONLY the JSON array, no other text.
`;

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
    console.log(`[VISION] Calling AI model: ${env.AI_MODEL}`);
    const { text } = await generateText({
      model: gateway(env.AI_MODEL),
      messages: [
        {
          role: "system",
          content: VISION_SYSTEM_PROMPT,
        },
        {
          role: "user",
          content: [
            {
              type: "text",
              text: VISION_USER_PROMPT,
            },
            {
              type: "image",
              image: `data:image/jpeg;base64,${imageData}`,
            },
          ],
        },
      ],
    });

    console.log("[VISION] Response received - parsing JSON");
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

    console.log(`[VISION] Detected ${pictos.length} Picto(s): ${pictos.map(p => p.name).join(", ")}`);
    return pictos;
  } catch (error) {
    if (error instanceof AppError) throw error;
    console.log(`[VISION] Error: ${error instanceof Error ? error.message : String(error)}`);
    throw new AppError("VISION_FAILED", "Failed to analyze the image");
  }
}
