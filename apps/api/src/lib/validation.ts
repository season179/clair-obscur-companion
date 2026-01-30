import type { ErrorResponse, PictoAnalysisRequest } from "@clair-obscur/shared";

const MAX_IMAGE_SIZE = 10 * 1024 * 1024; // 10MB

export function validateRequest(body: unknown): ErrorResponse | null {
  if (!body || typeof body !== "object") {
    return {
      error: { code: "INVALID_IMAGE", message: "Invalid request body" },
    };
  }

  const { image } = body as Partial<PictoAnalysisRequest>;

  if (!image || typeof image !== "string") {
    return {
      error: { code: "INVALID_IMAGE", message: "Missing or invalid image field" },
    };
  }

  // Remove data URL prefix if present for size calculation
  const base64Data = image.replace(/^data:image\/\w+;base64,/, "");

  // Check size (base64 is ~33% larger than binary)
  const estimatedSize = (base64Data.length * 3) / 4;
  if (estimatedSize > MAX_IMAGE_SIZE) {
    return {
      error: { code: "IMAGE_TOO_LARGE", message: "Image exceeds 10MB limit" },
    };
  }

  // Basic base64 validation
  if (!isValidBase64(base64Data)) {
    return {
      error: { code: "INVALID_IMAGE", message: "Invalid base64 image data" },
    };
  }

  return null;
}

function isValidBase64(str: string): boolean {
  if (str.length === 0) return false;
  // Check length is valid (must be multiple of 4)
  if (str.length % 4 !== 0) return false;
  // Validate base64 characters and padding
  return /^[A-Za-z0-9+/]*={0,2}$/.test(str);
}
