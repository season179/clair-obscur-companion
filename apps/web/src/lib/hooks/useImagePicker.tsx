import { useCallback, useRef } from "react";
import { compressImage } from "../compression";

interface UseImagePickerOptions {
  onImageSelected: (base64: string) => void;
}

export function useImagePicker({ onImageSelected }: UseImagePickerOptions) {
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
      }

      if (inputRef.current) {
        inputRef.current.value = "";
      }
    },
    [onImageSelected]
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
