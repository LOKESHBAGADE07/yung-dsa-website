import { enableRecordPlayer } from "./radio-player.js";

enableRecordPlayer(document.getElementById("radio"));
const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
const container = document.getElementById("motion");
let revision = 0;
let root;

async function renderPreference() {
  const current = ++revision;
  if (motionPreference.matches) {
    root?.unmount();
    root = undefined;
    return;
  }
  try {
    const { renderGuide } = await import("./guide.js");
    if (revision === current && !root) root = renderGuide(container);
  } catch (error) {
    console.error("The animated guide could not start.", error);
  }
}
motionPreference.addEventListener("change", renderPreference);
renderPreference();
