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

export interface DetectedPartyMember {
  name: string;  // One of: Gustave, Lune, Maelle, Sciel, Verso, Monoco
}

export interface VisionAnalysisResult {
  pictos: DetectedPicto[];
  party: DetectedPartyMember[];
}

const VALID_CHARACTERS = ["Gustave", "Lune", "Maelle", "Sciel", "Verso", "Monoco"] as const;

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

  ## Character Visual Identification
  The 6 playable characters can be identified by their portraits:
  - **Gustave**: Older male, grey/white hair, beard, rugged features
  - **Lune**: Female, long flowing dark hair, pale skin, elegant appearance
  - **Maelle**: Female, red/auburn wavy hair, determined expression
  - **Sciel**: Young male, short dark hair, youthful features
  - **Verso**: Male, distinctive sharp features, styled hair
  - **Monoco**: Small creature with mask-like face, unique non-human appearance

  In the Pictos screen, party members appear as portrait thumbnails on the left side (usually 3 characters in diamond-shaped frames).

  Your task is to accurately identify and extract Picto information AND party members from screenshots.
`;

const VISION_USER_PROMPT = dedent`
  Analyze this screenshot and identify:
  1. All visible Pictos
  2. Party members visible in portrait thumbnails (left side of screen)

  ## Picto Extraction
  For each Picto found, extract:
  - **name**: The exact name as displayed (required)
  - **description**: Any visible effect description or stat bonuses (optional)
  - **luminas**: Any visible Lumina abilities provided by this Picto (optional)

  ## Party Member Extraction
  Identify the characters shown in the portrait thumbnails (usually diamond-shaped frames on the left).
  Valid character names: Gustave, Lune, Maelle, Sciel, Verso, Monoco

  ## Response Format
  Return a JSON object:
  {
    "pictos": [
      {
        "name": "Picto Name",
        "description": "Effect or stats if visible",
        "luminas": ["Lumina 1", "Lumina 2"]
      }
    ],
    "party": [
      { "name": "Maelle" },
      { "name": "Gustave" },
      { "name": "Lune" }
    ]
  }

  ## Edge Cases
  - If this is NOT a Picto/equipment screen, return: { "pictos": [], "party": [] }
  - If Pictos are partially visible, include only those with readable names
  - If uncertain about a Picto name, include your best guess with [?] suffix
  - If party portraits are not visible, return an empty party array

  Return ONLY the JSON object, no other text.
`;

export async function analyzeImage(
  base64Image: string,
  env: Env
): Promise<VisionAnalysisResult> {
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

    const parsed = JSON.parse(jsonText) as { pictos?: unknown; party?: unknown };

    // Handle both new format (object with pictos/party) and legacy format (array of pictos)
    let pictos: DetectedPicto[];
    let party: DetectedPartyMember[];

    if (Array.isArray(parsed)) {
      // Legacy format: just an array of pictos
      pictos = parsed;
      party = [];
    } else if (parsed && typeof parsed === "object") {
      // New format: object with pictos and party
      pictos = Array.isArray(parsed.pictos) ? parsed.pictos : [];
      const rawParty = Array.isArray(parsed.party) ? parsed.party : [];
      // Validate party member names against known characters
      party = rawParty.filter(
        (p): p is DetectedPartyMember =>
          p &&
          typeof p === "object" &&
          "name" in p &&
          typeof p.name === "string" &&
          VALID_CHARACTERS.includes(p.name as typeof VALID_CHARACTERS[number])
      );
    } else {
      throw new AppError("VISION_FAILED", "Invalid response format from vision model");
    }

    if (pictos.length === 0) {
      throw new AppError(
        "VISION_FAILED",
        "No Pictos were detected in the image. Make sure the Pictos screen is clearly visible."
      );
    }

    console.log(`[VISION] Detected ${pictos.length} Picto(s): ${pictos.map(p => p.name).join(", ")}`);
    if (party.length > 0) {
      console.log(`[VISION] Detected party: ${party.map(p => p.name).join(", ")}`);
    }
    return { pictos, party };
  } catch (error) {
    if (error instanceof AppError) throw error;
    console.log(`[VISION] Error: ${error instanceof Error ? error.message : String(error)}`);
    throw new AppError("VISION_FAILED", "Failed to analyze the image");
  }
}
