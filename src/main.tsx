import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./app.css";

// Without this, refreshing mid-scroll keeps the browser's own scroll
// position instead of starting fresh at the top — set as early as
// possible (before React even renders) so there's no flash of the old
// position first.
if ("scrollRestoration" in window.history) {
  window.history.scrollRestoration = "manual";
}
window.scrollTo(0, 0);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
