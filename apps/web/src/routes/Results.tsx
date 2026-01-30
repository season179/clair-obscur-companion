import { useLocation, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { Button } from "../components/Button";
import { MarkdownView } from "../components/MarkdownView";

export function Results() {
  const location = useLocation();
  const navigate = useNavigate();

  const markdown = location.state?.markdown as string | undefined;

  useEffect(() => {
    if (!markdown) {
      navigate("/", { replace: true });
    }
  }, [markdown, navigate]);

  if (!markdown) {
    return null;
  }

  return (
    <div className="min-h-full flex flex-col">
      <header className="p-4 border-b border-border">
        <h1 className="text-xl font-semibold text-text-bright text-center">
          Results
        </h1>
      </header>

      <main className="flex-1 overflow-y-auto p-4">
        <div className="max-w-2xl mx-auto">
          <MarkdownView content={markdown} />
        </div>
      </main>

      <footer className="p-4 border-t border-border safe-area-bottom">
        <div className="max-w-2xl mx-auto">
          <Button onClick={() => navigate("/")}>
            Analyze Another
          </Button>
        </div>
      </footer>
    </div>
  );
}
