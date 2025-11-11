import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from "./App.tsx";
import Linear from "./components/Linear.tsx";
import Prime from "./components/Prime.tsx";

createRoot(document.getElementById("root")!).render(
  <BrowserRouter basename="/math-tool-project">
    <Routes>
      <Route path="/" element={<App />} />
      <Route path="/linear" element={<Linear />} />
      <Route path="/prime-checker" element={<Prime />} />
    </Routes>
  </BrowserRouter>
);
