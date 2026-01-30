import { useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { analyzeImage } from "../lib/api";

export function Processing() {
  const location = useLocation();
  const navigate = useNavigate();
  const hasStarted = useRef(false);

  const image = location.state?.image as string | undefined;

  useEffect(() => {
    if (!image) {
      navigate("/", { replace: true });
      return;
    }

    if (hasStarted.current) return;
    hasStarted.current = true;

    async function analyze() {
      const result = await analyzeImage(image!);

      if (result.success) {
        navigate("/results", {
          state: { markdown: result.markdown },
          replace: true,
        });
      } else {
        navigate("/error", {
          state: { errorCode: result.code },
          replace: true,
        });
      }
    }

    analyze();
  }, [image, navigate]);

  return (
    <div className="min-h-full flex flex-col items-center justify-center p-6">
      <div className="text-center">
        <div className="mb-6">
          <svg
            className="animate-spin h-12 w-12 text-primary mx-auto"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        </div>
        <h2 className="text-xl font-semibold text-text-bright mb-2">
          Analyzing your Pictos...
        </h2>
        <p className="text-text-muted">
          This may take a moment
        </p>
      </div>
    </div>
  );
}
