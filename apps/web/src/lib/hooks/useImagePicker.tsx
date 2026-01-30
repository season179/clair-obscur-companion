import { useCallback, useRef } from "react";
import { compressImage } from "../compression";

interface UseImagePickerOptions {
  onImageSelected: (base64: string) => void;
  onError?: (error: Error) => void;
}

export function useImagePicker({
  onImageSelected,
  onError,
}: UseImagePickerOptions) {
  const inputRef = useRef<HTMLInputElement>(null);

  const openPicker = useCallback(() => {
    inputRef.current?.click();
  }, []);

  const handleChange = useCallback(
    async (event: React.ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0];
      if (!file) return;

      try {
        const base64 = await compressImage(file);
        onImageSelected(base64);
      } catch (error) {
        console.error("Failed to process image:", error);
        onError?.(
          error instanceof Error ? error : new Error("Failed to process image")
        );
      }

      if (inputRef.current) {
        inputRef.current.value = "";
      }
    },
    [onImageSelected, onError]
  );

  const ImageInput = useCallback(
    () => (
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        onChange={handleChange}
        className="hidden"
      />
    ),
    [handleChange]
  );

  return { openPicker, ImageInput };
}
