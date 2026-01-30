import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Home } from "./routes/Home";
import { Processing } from "./routes/Processing";
import { Results } from "./routes/Results";
import { Error } from "./routes/Error";

export function App() {
  return (
    <BrowserRouter>
      <div className="min-h-full safe-area-top safe-area-bottom">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/processing" element={<Processing />} />
          <Route path="/results" element={<Results />} />
          <Route path="/error" element={<Error />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
