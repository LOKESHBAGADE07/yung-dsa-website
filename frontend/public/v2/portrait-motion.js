import { React } from "./vendor/presentation.js";

// The GPU version samples the film in the portrait shader. When WebGL is
// unavailable, put the same film inside the two lens apertures in the photo.
export function usePortraitMotion(stillOnly) {
  React.useEffect(() => {
    const hero = document.querySelector("#hero section");
    const photo = hero?.querySelector("[data-portrait-frame]");
    if (!photo) return;
    const stage = photo.parentElement;
    const pointer = matchMedia("(hover: hover) and (pointer: fine)");
    let visible = false;
    let reflection;
    let film;

    function playback() {
      if (!film) return;
      if (visible && !document.hidden) film.play().catch(() => {});
      else film.pause();
    }
    function attach() {
      if (reflection || !stage.classList.contains("flat-portrait")) return;
      reflection = document.createElement("div");
      reflection.className = "lens-window";
      reflection.setAttribute("aria-hidden", "true");
      if (!stillOnly) {
        film = document.createElement("video");
        film.defaultMuted = film.muted = true;
        film.playsInline = film.loop = true;
        film.preload = "none";
        film.disablePictureInPicture = true;
        film.poster = "/v2/assets/lens-poster.webp";
        film.src = "/v2/assets/yerwada-reflection.mp4";
        reflection.append(film);
      }
      photo.append(reflection);
      playback();
    }
    function move(event) {
      if (!reflection || !pointer.matches) return;
      const box = hero.getBoundingClientRect();
      stage.style.setProperty("--portrait-x", ((event.clientX - box.left) / box.width - 0.5) * 12 + "px");
      stage.style.setProperty("--portrait-y", ((event.clientY - box.top) / box.height - 0.5) * 8 + "px");
    }
    function reset() {
      stage.style.removeProperty("--portrait-x");
      stage.style.removeProperty("--portrait-y");
    }
    const watchStage = new MutationObserver(attach);
    watchStage.observe(stage, {attributes: true, attributeFilter: ["class"]});
    const watchHero = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      playback();
    });
    watchHero.observe(hero);
    attach();
    hero.addEventListener("pointermove", move, {passive: true});
    hero.addEventListener("pointerleave", reset);
    document.addEventListener("visibilitychange", playback);
    return () => {
      watchStage.disconnect();
      watchHero.disconnect();
      hero.removeEventListener("pointermove", move);
      hero.removeEventListener("pointerleave", reset);
      document.removeEventListener("visibilitychange", playback);
      film?.pause();
      reflection?.remove();
    };
  }, [stillOnly]);
}
