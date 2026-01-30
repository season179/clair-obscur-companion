import type { SSEEvent, ErrorCode } from "@clair-obscur/shared";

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

export function analyzeMockImage(
  image: string,
  onEvent: (event: SSEEvent) => void,
  onError: (code: ErrorCode) => void
): () => void {
  const timeoutIds: ReturnType<typeof setTimeout>[] = [];

  // Simulate error for very small images (useful for testing error flows)
  const base64Data = image.replace(/^data:image\/\w+;base64,/, "");
  const simulateError = base64Data.length < MOCK_ERROR_THRESHOLD;

  const stages = [
    { stage: "analyzing", message: "Analyzing Pictos in image...", delay: 500 },
    { stage: "searching", message: "Searching for game strategies...", delay: 1500 },
    { stage: "generating", message: "Generating allocation suggestions...", delay: 1500 },
  ] as const;

  let totalDelay = 0;

  // Always show first stage
  totalDelay += stages[0].delay;
  const firstId = setTimeout(() => {
    onEvent({
      type: "progress",
      stage: stages[0].stage,
      message: stages[0].message,
    });
  }, totalDelay);
  timeoutIds.push(firstId);

  if (simulateError) {
    // Simulate error after first stage
    totalDelay += 500;
    const errorId = setTimeout(() => {
      onError("VISION_FAILED");
    }, totalDelay);
    timeoutIds.push(errorId);
  } else {
    // Continue with remaining stages
    stages.slice(1).forEach(({ stage, message, delay }) => {
      totalDelay += delay;
      const id = setTimeout(() => {
        onEvent({
          type: "progress",
          stage,
          message,
        });
      }, totalDelay);
      timeoutIds.push(id);
    });

    // Send complete event after all stages
    totalDelay += 1000;
    const completeId = setTimeout(() => {
      onEvent({
        type: "complete",
        markdown: MOCK_MARKDOWN,
      });
    }, totalDelay);
    timeoutIds.push(completeId);
  }

  return () => timeoutIds.forEach(clearTimeout);
}
