import { tool } from "ai";
import { z } from "zod";

// Import skill references at build time
import skillIndex from "../../skill/SKILL.md";
import pictosLuminas from "../../skill/references/pictos-luminas.md";
import builds from "../../skill/references/builds.md";
import bosses from "../../skill/references/bosses.md";
import farming from "../../skill/references/farming.md";
import collectibles from "../../skill/references/collectibles.md";

const REFERENCES: Record<string, string> = {
  index: skillIndex,
  "pictos-luminas": pictosLuminas,
  builds: builds,
  bosses: bosses,
  farming: farming,
  collectibles: collectibles,
};

export const readSkillReference = tool({
  description: `Read a skill reference file for Clair Obscur: Expedition 33 game information.
Available references:
- index: Quick decision guide and overview
- pictos-luminas: Complete Picto/Lumina guide with tier lists and character recommendations
- builds: Character builds by game act
- bosses: Boss strategies and parry timing
- farming: XP and material farming locations
- collectibles: All collectibles and missable items`,
  inputSchema: z.object({
    reference: z
      .enum([
        "index",
        "pictos-luminas",
        "builds",
        "bosses",
        "farming",
        "collectibles",
      ])
      .describe("The reference file to read"),
  }),
  execute: async ({ reference }) => {
    console.log(`[SKILL] Reading reference: ${reference}`);
    const content = REFERENCES[reference];
    if (!content) {
      console.log(`[SKILL] Reference '${reference}' not found`);
      return { error: `Reference '${reference}' not found` };
    }
    console.log(`[SKILL] Loaded ${content.length} characters from ${reference}`);
    return { content };
  },
});
