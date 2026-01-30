import { useState, useCallback } from "react";
import { compressDataUrl } from "../compression";

interface UseCameraOptions {
  onImageCaptured: (base64: string) => void;
}

export function useCamera({ onImageCaptured }: UseCameraOptions) {
  const [isOpen, setIsOpen] = useState(false);

  const openCamera = useCallback(() => {
    setIsOpen(true);
  }, []);

  const closeCamera = useCallback(() => {
    setIsOpen(false);
  }, []);

  const handleCapture = useCallback(
    async (dataUrl: string) => {
      setIsOpen(false);
      try {
        const base64 = await compressDataUrl(dataUrl);
        onImageCaptured(base64);
      } catch (error) {
        console.error("Failed to process captured image:", error);
      }
    },
    [onImageCaptured]
  );

  return { isOpen, openCamera, closeCamera, handleCapture };
}
