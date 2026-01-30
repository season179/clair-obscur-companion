import { tavily } from "@tavily/core";
import { AppError } from "../lib/errors";
import type { DetectedPicto } from "./vision";

export interface Env {
  TAVILY_API_KEY: string;
}

export interface SearchResult {
  pictoName: string;
  recommendations: string[];
  sources: string[];
}

export async function searchPictoInfo(
  pictos: DetectedPicto[],
  env: Env
): Promise<SearchResult[]> {
  const tvly = tavily({ apiKey: env.TAVILY_API_KEY });

  try {
    const results = await Promise.all(
      pictos.map(async (picto) => {
        const query = `Clair Obscur Expedition 33 "${picto.name}" Picto best character build allocation`;

        const response = await tvly.search(query, {
          searchDepth: "basic",
          maxResults: 5,
          includeAnswer: true,
        });

        return {
          pictoName: picto.name,
          recommendations: response.answer ? [response.answer] : [],
          sources: response.results.map((r) => r.url),
        };
      })
    );

    return results;
  } catch (error) {
    throw new AppError("SEARCH_FAILED", "Failed to search for Picto information");
  }
}
