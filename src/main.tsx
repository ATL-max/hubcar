import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "./index.css";
import App from "./App";

const container = document.getElementById("root")!;
const page = (
  <StrictMode>
    <App />
  </StrictMode>
);

// Keep the usable static version if a browser cannot start React.
const backup = container.cloneNode(true);
const options = {
  onUncaughtError(error: unknown) {
    console.error(error);
    container.replaceWith(backup);
  },
};

if (import.meta.env.DEV || !container.hasChildNodes()) {
  createRoot(container, options).render(page);
} else {
  hydrateRoot(container, page, options);
}
if (!window.HTMLDialogElement?.prototype.showModal) {
  container.setAttribute("data-no-dialog", "");
}
container.removeAttribute("data-static");
