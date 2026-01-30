import type { AnalysisResult } from "./client";

const MOCK_MARKDOWN = `## Picto Allocation Suggestions

Based on your current Pictos, here are the recommended allocations:

### Party Setup

| Character | Recommended Pictos | Reason |
|-----------|-------------------|--------|
| Gustave | Attack Up, Critical Rate | Main DPS, benefits from damage boost |
| Maelle | Defense Up, HP Regen | Tank role, survivability |
| Lune | Magic Up, MP Regen | Support caster, needs MP sustain |

### Alternative Setup

If facing magic-heavy enemies, consider swapping:
- **Gustave**: Replace Critical Rate with Magic Defense
- **Maelle**: Keep current setup (already tanky)

### Notes

- Prioritize Attack Up on your main damage dealer
- HP Regen helps in longer battles
- Consider fight mechanics when allocating defensive Pictos
`;

// Simulate error by passing a tiny image (< 100 bytes base64)
const MOCK_ERROR_THRESHOLD = 100;
const MOCK_DELAY_MS = 2000;

export async function analyzeMockImage(image: string): Promise<AnalysisResult> {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, MOCK_DELAY_MS));

  // Simulate error for very small images (useful for testing error flows)
  const base64Data = image.replace(/^data:image\/\w+;base64,/, "");
  if (base64Data.length < MOCK_ERROR_THRESHOLD) {
    return { success: false, code: "VISION_FAILED" };
  }

  return { success: true, markdown: MOCK_MARKDOWN };
}
