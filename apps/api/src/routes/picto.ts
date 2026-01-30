import { Hono } from "hono";
import { streamSSE } from "hono/streaming";
import type { ProgressEvent, CompleteEvent } from "@clair-obscur/shared";
import { validateRequest } from "../lib/validation";
import { analyzeImage } from "../services/vision";
import { searchPictoInfo } from "../services/search";
import { generateSuggestions } from "../services/generator";
import { AppError, handleError } from "../lib/errors";

type Bindings = {
  AI_GATEWAY_API_KEY: string;
  AI_MODEL: string;
  TAVILY_API_KEY: string;
};

const picto = new Hono<{ Bindings: Bindings }>();

picto.post("/picto-analyses", async (c) => {
  // 1. Validate request
  const body = await c.req.json();
  const validationError = validateRequest(body);
  if (validationError) {
    return c.json(validationError, 400);
  }

  // 2. Stream SSE response
  return streamSSE(c, async (stream) => {
    try {
      // Stage 1: Analyze image
      const progressAnalyzing: ProgressEvent = {
        type: "progress",
        stage: "analyzing",
        message: "Analyzing image for Pictos...",
      };
      await stream.writeSSE({
        event: "progress",
        data: JSON.stringify(progressAnalyzing),
      });

      const pictos = await analyzeImage(body.image, c.env);

      // Stage 2: Search
      const progressSearching: ProgressEvent = {
        type: "progress",
        stage: "searching",
        message: `Found ${pictos.length} Picto(s). Searching for game data...`,
      };
      await stream.writeSSE({
        event: "progress",
        data: JSON.stringify(progressSearching),
      });

      const searchResults = await searchPictoInfo(pictos, c.env);

      // Stage 3: Generate
      const progressGenerating: ProgressEvent = {
        type: "progress",
        stage: "generating",
        message: "Generating allocation suggestions...",
      };
      await stream.writeSSE({
        event: "progress",
        data: JSON.stringify(progressGenerating),
      });

      const markdown = await generateSuggestions(pictos, searchResults, c.env);

      // Complete
      const complete: CompleteEvent = {
        type: "complete",
        markdown,
      };
      await stream.writeSSE({
        event: "complete",
        data: JSON.stringify(complete),
      });
    } catch (error) {
      const { response } = handleError(error);
      await stream.writeSSE({
        event: "error",
        data: JSON.stringify(response),
      });
    }
  });
});

export default picto;
