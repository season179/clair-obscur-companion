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

export function analyzeMockImage(
  _image: string,
  onEvent: (event: SSEEvent) => void,
  onError: (code: ErrorCode) => void
): void {
  const stages = [
    { stage: "analyzing", message: "Analyzing Pictos in image...", delay: 500 },
    { stage: "searching", message: "Searching for game strategies...", delay: 1500 },
    { stage: "generating", message: "Generating allocation suggestions...", delay: 1500 },
  ] as const;

  let totalDelay = 0;

  stages.forEach(({ stage, message, delay }) => {
    totalDelay += delay;
    setTimeout(() => {
      onEvent({
        type: "progress",
        stage,
        message,
      });
    }, totalDelay);
  });

  // Send complete event after all stages
  totalDelay += 1000;
  setTimeout(() => {
    onEvent({
      type: "complete",
      markdown: MOCK_MARKDOWN,
    });
  }, totalDelay);
}
