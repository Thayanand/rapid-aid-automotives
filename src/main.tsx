import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

// Restore path redirected from public/404.html (GitHub Pages SPA support).
const params = new URLSearchParams(window.location.search);
const redirectedPath = params.get("p");
if (redirectedPath) {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  const next = base + redirectedPath + (params.get("q") ? `?${params.get("q")}` : "") + window.location.hash;
  window.history.replaceState(null, "", next);
}

createRoot(document.getElementById("root")!).render(<App />);
