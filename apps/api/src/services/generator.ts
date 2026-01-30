import { createGateway } from "ai";
import dedent from "dedent";
import { createPictoAgent } from "./agent";
import type { DetectedPicto, DetectedPartyMember } from "./vision";

interface Env {
  AI_GATEWAY_API_KEY: string;
  AI_MODEL: string;
}

export async function generateWithAgent(
  pictos: DetectedPicto[],
  party: DetectedPartyMember[],
  env: Env
) {
  const gateway = createGateway({
    apiKey: env.AI_GATEWAY_API_KEY,
  });

  console.log(`[AGENT] Creating agent for ${pictos.length} Picto(s), ${party.length} party member(s)`);
  const agent = createPictoAgent(gateway, env);

  const partySection = party.length > 0
    ? `Current Party: ${party.map(p => p.name).join(", ")}\n\n`
    : "";

  const prompt = dedent`
    ${partySection}I have detected the following Pictos from a screenshot:
    ${pictos.map((p) => `- ${p.name}${p.description ? `: ${p.description}` : ""}`).join("\n")}

    Please read the 'pictos-luminas' skill reference, then assign Pictos to ${party.length > 0 ? "each party member" : "characters"}.
    Output ONLY a markdown table with columns: Character, Picto, Reason (2-4 words).
  `;

  console.log("[AGENT] Starting agent generation");
  const result = await agent.generate({ prompt });
  return result.text;
}
