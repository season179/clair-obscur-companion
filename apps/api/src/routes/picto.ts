import { Hono } from "hono";
import type { PictoAnalysisResponse } from "@clair-obscur/shared";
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

  try {
    // Stage 1: Analyze image
    console.log("[STAGE:analyzing] Started");
    const { pictos, party } = await analyzeImage(body.image, c.env);
    console.log(`[STAGE:analyzing] Complete - found ${pictos.length} Picto(s), ${party.length} party member(s)`);

    // Stage 2: Generate recommendations
    console.log("[STAGE:generating] Started");
    const markdown = await generateWithAgent(pictos, party, c.env);
    const markdownSize = Math.round((markdown.length / 1024) * 10) / 10;
    console.log(`[STAGE:generating] Complete - ${markdownSize}KB markdown`);

    const totalTime = Date.now() - startTime;
    console.log(`[REQUEST] Complete - total: ${totalTime}ms`);

    const response: PictoAnalysisResponse = { markdown };
    return c.json(response);
  } catch (error) {
    const { response, status } = handleError(error);
    console.log(`[ERROR] Stage failed - Code: ${response.error.code}, Message: ${response.error.message}`);
    return c.json(response, status as 400 | 422 | 500 | 502);
  }
});

export default picto;
