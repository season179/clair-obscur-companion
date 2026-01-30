/**
 * Progress stages during analysis
 */
export type ProgressStage = "analyzing" | "searching" | "generating";

/**
 * SSE progress event - sent during processing
 */
export interface ProgressEvent {
  type: "progress";
  stage: ProgressStage;
  message: string;
}

/**
 * SSE complete event - sent when analysis is done
 */
export interface CompleteEvent {
  type: "complete";
  markdown: string;
}

/**
 * Union type for all SSE events
 */
export type SSEEvent = ProgressEvent | CompleteEvent;
