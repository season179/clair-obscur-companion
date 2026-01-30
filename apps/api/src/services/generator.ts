import { generateText, createGateway } from "ai";
import { AppError } from "../lib/errors";
import type { DetectedPicto } from "./vision";
import type { SearchResult } from "./search";

interface Env {
  AI_GATEWAY_API_KEY: string;
  AI_MODEL: string;
}

export async function generateSuggestions(
  pictos: DetectedPicto[],
  searchResults: SearchResult[],
  env: Env
): Promise<string> {
  const gateway = createGateway({
    apiKey: env.AI_GATEWAY_API_KEY,
  });

  const context = searchResults
    .map(
      (r) =>
        `## ${r.pictoName}\nRecommendations: ${r.recommendations.join(". ")}\nSources: ${r.sources.join(", ")}`
    )
    .join("\n\n");

  try {
    const { text } = await generateText({
      model: gateway(env.AI_MODEL),
      messages: [
        {
          role: "system",
          content: `You are an expert on "Clair Obscur: Expedition 33". Generate helpful Picto allocation suggestions based on the detected Pictos and search results provided. Format your response in clear markdown with tables where appropriate.`,
        },
        {
          role: "user",
          content: `Based on the following detected Pictos and research, provide allocation suggestions:

**Detected Pictos:**
${pictos.map((p) => `- ${p.name}${p.description ? `: ${p.description}` : ""}`).join("\n")}

**Research Results:**
${context}

Please provide:
1. A brief summary of the detected Pictos
2. A table with columns: Character | Recommended Picto | Reason
3. Any synergy tips or additional recommendations`,
        },
      ],
    });

    return text;
  } catch (error) {
    throw new AppError("GENERATION_FAILED", "Failed to generate suggestions");
  }
}
