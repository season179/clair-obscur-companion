import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "../components/Button";
import { CameraCapture } from "../components/CameraCapture";
import { useImagePicker } from "../lib/hooks/useImagePicker";
import { useCamera } from "../lib/hooks/useCamera";

export function Home() {
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => setError(null), 5000);
      return () => clearTimeout(timer);
    }
  }, [error]);

  const handleImageReady = (base64: string) => {
    navigate("/processing", { state: { image: base64 } });
  };

  const handleImageError = (err: Error) => {
    setError("Failed to process image. Please try a different file.");
    console.error("Image processing error:", err);
  };

  const { openPicker, ImageInput } = useImagePicker({
    onImageSelected: handleImageReady,
    onError: handleImageError,
  });

  const { isOpen, openCamera, closeCamera, handleCapture } = useCamera({
    onImageCaptured: handleImageReady,
  });

  return (
    <div className="min-h-full flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-md">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-text-bright mb-3">
            Picto Planner
          </h1>
          <p className="text-text-muted text-lg">
            Get AI-powered Picto allocation suggestions
          </p>
        </div>

        <div className="space-y-4">
          <Button onClick={openCamera}>
            <CameraIcon />
            Take Photo
          </Button>
          <Button variant="secondary" onClick={openPicker}>
            <GalleryIcon />
            Choose from Library
          </Button>
        </div>

        <p className="text-center text-text-muted text-sm mt-8">
          Take a photo of your Pictos screen for personalized suggestions
        </p>

        {error && (
          <div className="mt-4 p-3 bg-red-500/10 border border-red-500/30 rounded-lg">
            <p className="text-red-400 text-sm text-center">{error}</p>
          </div>
        )}
      </div>

      <ImageInput />

      {isOpen && (
        <CameraCapture onCapture={handleCapture} onClose={closeCamera} />
      )}
    </div>
  );
}

function CameraIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" />
      <circle cx="12" cy="13" r="3" />
    </svg>
  );
}

function GalleryIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
      <circle cx="9" cy="9" r="2" />
      <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
    </svg>
  );
}
