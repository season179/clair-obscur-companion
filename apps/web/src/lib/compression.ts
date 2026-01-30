import imageCompression from "browser-image-compression";
import { heicTo, isHeic } from "heic-to";

const COMPRESSION_OPTIONS = {
  maxWidthOrHeight: 1080,
  maxSizeMB: 1,
  useWebWorker: true,
  fileType: "image/jpeg" as const,
  initialQuality: 0.8,
};

async function isHeicFile(file: File): Promise<boolean> {
  const type = file.type.toLowerCase();
  const name = file.name.toLowerCase();
  const byExtension =
    type === "image/heic" ||
    type === "image/heif" ||
    name.endsWith(".heic") ||
    name.endsWith(".heif");

  if (byExtension) return true;

  // Also check file magic bytes for HEIC detection
  return isHeic(file);
}

async function convertHeicToJpeg(file: File): Promise<File> {
  const blob = await heicTo({
    blob: file,
    type: "image/jpeg",
    quality: 0.9,
  });
  return new File([blob], file.name.replace(/\.heic?$/i, ".jpg"), {
    type: "image/jpeg",
  });
}

export async function compressImage(file: File): Promise<string> {
  let processedFile = file;
  if (await isHeicFile(file)) {
    processedFile = await convertHeicToJpeg(file);
  }
  const compressedFile = await imageCompression(
    processedFile,
    COMPRESSION_OPTIONS
  );
  return fileToBase64(compressedFile);
}

export async function compressDataUrl(dataUrl: string): Promise<string> {
  const response = await fetch(dataUrl);
  const blob = await response.blob();
  const file = new File([blob], "image.jpg", { type: "image/jpeg" });
  return compressImage(file);
}

function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      const base64 = result.split(",")[1];
      resolve(base64);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}
