import { createGateway } from "ai";
import dedent from "dedent";
import { createPictoAgent } from "./agent";
import type { DetectedPicto } from "./vision";

interface Env {
  AI_GATEWAY_API_KEY: string;
  AI_MODEL: string;
  TAVILY_API_KEY: string;
}

export async function generateWithAgent(pictos: DetectedPicto[], env: Env) {
  const gateway = createGateway({
    apiKey: env.AI_GATEWAY_API_KEY,
  });

  console.log(`[AGENT] Creating agent for ${pictos.length} Picto(s)`);
  const agent = createPictoAgent(gateway, env);

  const prompt = dedent`
    I have detected the following Pictos from a screenshot:
    ${pictos.map((p) => `- ${p.name}${p.description ? `: ${p.description}` : ""}`).join("\n")}

    Please:
    1. Search for information about each Picto's optimal character allocation
    2. Research any synergies between these Pictos and specific characters/builds
    3. Provide a prioritized allocation table with reasoning
  `;

  console.log("[AGENT] Starting agent generation");
  const result = await agent.generate({ prompt });
  return result.text;
}
