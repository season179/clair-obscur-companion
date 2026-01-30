import { Hono } from "hono";
import { streamSSE } from "hono/streaming";
import type { ProgressEvent, CompleteEvent } from "@clair-obscur/shared";
import { validateRequest } from "../lib/validation";
import { analyzeImage } from "../services/vision";
import { generateWithAgent } from "../services/generator";
import { handleError } from "../lib/errors";

type Bindings = {
  AI_GATEWAY_API_KEY: string;
  AI_MODEL: string;
  TAVILY_API_KEY: string;
};

const picto = new Hono<{ Bindings: Bindings }>();

picto.post("/picto-analyses", async (c) => {
  const startTime = Date.now();

  // 1. Validate request
  const body = await c.req.json();
  const imageSize = body.image ? Math.round(body.image.length / 1024) : 0;
  console.log(`[REQUEST] POST /v1/picto-analyses - image size: ${imageSize}KB`);

  const validationError = validateRequest(body);
  if (validationError) {
    console.log(`[REQUEST] Validation failed: ${JSON.stringify(validationError)}`);
    return c.json(validationError, 400);
  }

  // 2. Stream SSE response
  return streamSSE(c, async (stream) => {
    // All stages (vision, agent stream) are wrapped in this try-catch.
    // Errors at any point are caught and sent as SSE error events.
    try {
      // Stage 1: Analyze image
      console.log("[STAGE:analyzing] Started");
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
      console.log(`[STAGE:analyzing] Complete - found ${pictos.length} Picto(s)`);

      // Stage 2: Agent searches for game info
      console.log("[STAGE:searching] Started");
      const progressSearching: ProgressEvent = {
        type: "progress",
        stage: "searching",
        message: `Found ${pictos.length} Picto(s). Searching for game info...`,
      };
      await stream.writeSSE({
        event: "progress",
        data: JSON.stringify(progressSearching),
      });

      // Stage 3: Agent generates recommendations
      console.log("[STAGE:generating] Started");
      const progressGenerating: ProgressEvent = {
        type: "progress",
        stage: "generating",
        message: "Generating allocation recommendations...",
      };
      await stream.writeSSE({
        event: "progress",
        data: JSON.stringify(progressGenerating),
      });

      const agentStream = await generateWithAgent(pictos, c.env);
      let fullText = "";

      // Collect agent text output
      for await (const chunk of agentStream.textStream) {
        fullText += chunk;
      }

      const markdownSize = Math.round((fullText.length / 1024) * 10) / 10;
      console.log(`[STAGE:generating] Complete - ${markdownSize}KB markdown`);

      // Complete
      const complete: CompleteEvent = {
        type: "complete",
        markdown: fullText,
      };
      await stream.writeSSE({
        event: "complete",
        data: JSON.stringify(complete),
      });

      const totalTime = Date.now() - startTime;
      console.log(`[REQUEST] Complete - total: ${totalTime}ms`);
    } catch (error) {
      const { response } = handleError(error);
      console.log(`[ERROR] Stage failed - Code: ${response.error.code}, Message: ${response.error.message}`);
      await stream.writeSSE({
        event: "error",
        data: JSON.stringify(response),
      });
    }
  });
});

export default picto;
