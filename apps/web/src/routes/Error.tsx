import { useLocation, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { ERROR_MESSAGES, type ErrorCode } from "@clair-obscur/shared";
import { Button } from "../components/Button";

export function Error() {
  const location = useLocation();
  const navigate = useNavigate();

  const errorCode = (location.state?.errorCode as ErrorCode) || "UNKNOWN_ERROR";
  const errorMessage = ERROR_MESSAGES[errorCode] || ERROR_MESSAGES.UNKNOWN_ERROR;

  useEffect(() => {
    if (!location.state?.errorCode) {
      navigate("/", { replace: true });
    }
  }, [location.state, navigate]);

  return (
    <div className="min-h-full flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-md text-center">
        <div className="mb-8">
          <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="32"
              height="32"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-red-400"
            >
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
          </div>
          <h2 className="text-xl font-semibold text-text-bright mb-2">
            Something went wrong
          </h2>
          <p className="text-text-muted">{errorMessage}</p>
        </div>

        <div className="space-y-3">
          <Button onClick={() => navigate(-1)}>
            Try Again
          </Button>
          <Button variant="secondary" onClick={() => navigate("/")}>
            Go Home
          </Button>
        </div>
      </div>
    </div>
  );
}
