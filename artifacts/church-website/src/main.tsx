import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App";
import "./index.css";
import { setBaseUrl } from "@workspace/api-client-react";

const apiBaseUrl =
  import.meta.env.VITE_API_BASE_URL ??
  (import.meta.env.DEV ? "http://localhost:3001/api" : null);
setBaseUrl(apiBaseUrl);

const rootElement = document.getElementById("root");
if (!rootElement) throw new Error("Missing application root element");

const requestedPath = window.location.pathname.replace(/\/+$/, "") || "/";
if (rootElement.dataset.prerenderedPath === requestedPath) {
  hydrateRoot(rootElement, <App />);
} else {
  createRoot(rootElement).render(<App />);
}