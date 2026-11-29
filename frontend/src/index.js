import React from "react";
import ReactDOM from "react-dom/client";
import "@/index.css";
import App from "@/App";

const container = document.getElementById("root");
document.documentElement.dataset.js = "true";
const application = (
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

if (container.dataset.prerendered === "true") {
  ReactDOM.hydrateRoot(container, application);
} else {
  ReactDOM.createRoot(container).render(application);
}

