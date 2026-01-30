import type { ErrorCode, ErrorResponse } from "@clair-obscur/shared";

export class AppError extends Error {
  constructor(
    public code: ErrorCode,
    message: string
  ) {
    super(message);
  }
}

export function handleError(error: unknown): {
  status: number;
  response: ErrorResponse;
} {
  if (error instanceof AppError) {
    console.log(`[ERROR] AppError - code: ${error.code}, message: ${error.message}`);
    const status = getStatusCode(error.code);
    return {
      status,
      response: { error: { code: error.code, message: error.message } },
    };
  }

  const errorMessage = error instanceof Error ? error.message : String(error);
  const errorStack = error instanceof Error ? error.stack : undefined;
  console.log(`[ERROR] Unknown error: ${errorMessage}`);
  if (errorStack) {
    console.log(`[ERROR] Stack: ${errorStack}`);
  }

  return {
    status: 502,
    response: {
      error: { code: "UNKNOWN_ERROR", message: "An unexpected error occurred" },
    },
  };
}

function getStatusCode(code: ErrorCode): number {
  switch (code) {
    case "INVALID_IMAGE":
    case "IMAGE_TOO_LARGE":
      return 400;
    case "VISION_FAILED":
      return 422;
    case "SEARCH_FAILED":
    case "GENERATION_FAILED":
      return 502;
    default:
      return 500;
  }
}
