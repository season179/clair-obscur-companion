/**
 * Error codes for structured error handling
 */
export type ErrorCode =
  | "INVALID_IMAGE"
  | "IMAGE_TOO_LARGE"
  | "VISION_FAILED"
  | "SEARCH_FAILED"
  | "GENERATION_FAILED"
  | "UNKNOWN_ERROR";

/**
 * Structured error response from API
 */
export interface ErrorResponse {
  error: {
    code: ErrorCode;
    message: string;
  };
}

/**
 * User-friendly error messages for each error code
 */
export const ERROR_MESSAGES: Record<ErrorCode, string> = {
  INVALID_IMAGE: "The image could not be processed. Please try taking another photo.",
  IMAGE_TOO_LARGE: "The image is too large. Please try a smaller image.",
  VISION_FAILED: "Could not analyze the image. Make sure the Pictos screen is clearly visible.",
  SEARCH_FAILED: "Could not search for game information. Please try again.",
  GENERATION_FAILED: "Could not generate suggestions. Please try again.",
  UNKNOWN_ERROR: "Something went wrong. Please try again.",
};
