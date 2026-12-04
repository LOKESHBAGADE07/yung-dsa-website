import { React } from "./vendor/presentation.js";

// Keep the film on the same pixel grid as the transparent portrait at every
// viewport size. The gold in the original artwork is the first and idle frame.
export function usePortraitMotion(stillOnly) {
  React.useLayoutEffect(() => {
    const hero = document.querySelector("#hero section");
    const photo = hero?.querySelector('img[src*="/yung-shield-"]');
    if (!photo) return;
    const stage = photo.parentElement;
    const source = document.querySelector(".plain-hero > img");
    photo.sizes = source.sizes;
    photo.srcset = source.srcset;
    stage.classList.add("shield-stage");
    if (stillOnly) return;

    const reflection = document.createElement("div");
    reflection.className = "shield-reflection";
    const visor = document.createElement("div");
    visor.className = "lens-window";
    visor.setAttribute("aria-hidden", "true");
    const film = document.createElement("video");
    if (!film.canPlayType("video/mp4")) return;
    film.defaultMuted = film.muted = true;
    film.playsInline = film.loop = true;
    film.disablePictureInPicture = true;
    film.preload = "none";
    film.src = "/v2/assets/yerwada-reflection.mp4";
    visor.append(film);
    const control = document.createElement("button");
    control.type = "button";
    control.className = "visor-control";
    reflection.append(visor, control);
    stage.append(reflection);

    let visible = false;
    let visitorPaused = false;
    let requestedPlayback;
    const pointer = matchMedia("(hover: hover) and (pointer: fine)");
    function showControl(playing) {
      const label = playing ? "Pause visor video" : "Play visor video";
      control.setAttribute("aria-label", label);
      control.title = label;
      control.dataset.playing = String(playing);
    }
    function playback() {
      // The sticky portrait can remain in view behind the next full-screen scene.
      const play = visible && !document.hidden && window.scrollY < window.innerHeight && !visitorPaused;
      if (play === requestedPlayback) return;
      requestedPlayback = play;
      if (play) film.play().catch(() => showControl(false));
      else film.pause();
    }
    function toggleFilm() {
      visitorPaused = !film.paused;
      requestedPlayback = undefined;
      playback();
    }
    function revealFilm() {
      visor.classList.add("is-playing");
      showControl(true);
    }
    function paused() { showControl(false); }
    function move(event) {
      if (!visible || !pointer.matches) return;
      const box = hero.getBoundingClientRect();
      stage.style.setProperty("--portrait-x", ((event.clientX - box.left) / box.width - .5) * 10 + "px");
      stage.style.setProperty("--portrait-y", ((event.clientY - box.top) / box.height - .5) * 6 + "px");
    }
    function reset() {
      stage.style.removeProperty("--portrait-x");
      stage.style.removeProperty("--portrait-y");
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      playback();
    });
    showControl(false);
    control.addEventListener("click", toggleFilm);
    film.addEventListener("playing", revealFilm);
    film.addEventListener("pause", paused);
    observer.observe(hero);
    hero.addEventListener("pointermove", move, {passive: true});
    hero.addEventListener("pointerleave", reset);
    window.addEventListener("scroll", playback, {passive: true});
    document.addEventListener("visibilitychange", playback);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", playback);
      document.removeEventListener("visibilitychange", playback);
      hero.removeEventListener("pointermove", move);
      hero.removeEventListener("pointerleave", reset);
      film.removeEventListener("playing", revealFilm);
      film.removeEventListener("pause", paused);
      control.removeEventListener("click", toggleFilm);
      film.pause();
      film.removeAttribute("src");
      film.load();
      reflection.remove();
      reset();
    };
  }, [stillOnly]);
}
