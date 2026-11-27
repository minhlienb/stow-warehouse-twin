import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";

// Temporary deploy probe: marks which build the browser is actually running.
(window as unknown as { __stow?: unknown }).__stow = { build: "debug-hook", startedAt: Date.now() };

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
