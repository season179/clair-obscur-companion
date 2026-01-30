/**
 * Request body for Picto analysis endpoint
 */
export interface PictoAnalysisRequest {
  /** Base64 encoded image data */
  image: string;
  /** Optional MIME type (defaults to image/jpeg) */
  mimeType?: string;
}

/**
 * Response body for Picto analysis endpoint
 */
export interface PictoAnalysisResponse {
  /** Markdown content with allocation suggestions */
  markdown: string;
}
