import { React } from "./vendor/presentation.js";

const el = React.createElement;
const streetVideo = "https://www.youtube.com/watch?v=qJDaBaLJWng";
const ragilPromo = "https://www.youtube.com/shorts/fsm6RWPQ1n4";

export function YerwadaStory({interview}) {
  const scene = React.useRef(null);
  React.useEffect(() => {
    const section = scene.current;
    let frame = 0;
    let active = false;
    function draw() {
      frame = 0;
      const box = section.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, -box.top / Math.max(1, box.height - innerHeight)));
      section.style.setProperty("--story-progress", progress.toFixed(3));
    }
    function schedule() {
      if (active && !frame) frame = requestAnimationFrame(draw);
    }
    const observer = new IntersectionObserver(([entry]) => {
      active = entry.isIntersecting;
      schedule();
    });
    observer.observe(section);
    window.addEventListener("scroll", schedule, {passive: true});
    window.addEventListener("resize", schedule);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return el("section", {className: "ragil-story", ref: scene, "aria-labelledby": "ragil-title"},
    el("div", {className: "ragil-pin"}, el("div", {className: "ragil-layout"},
      el("div", {className: "ragil-copy"},
        el("p", {className: "ragil-place"}, "Yerwada, Pune"),
        el("h2", {id: "ragil-title"}, "Yung Bhau ", el("span", null, "Ragil")),
        el("p", null, "Yung DSA signed his Rade Rapate promo with these words. In his 2023 video Straight Outta Yerwada, he put his neighbourhood in the title and on screen."),
        el("p", {className: "ragil-interview"}, el("a", {href: interview}, "Yung DSA on Fachadi, sitar and tabla"), " · Indulge"),
      ),
      el("div", {className: "ragil-prints"},
        el("a", {className: "ragil-print street-print", href: streetVideo},
          el("img", {src: "/v2/assets/straight-outta-yerwada.webp", width: 1280, height: 720, loading: "lazy", alt: "Yung DSA on a Yerwada street, with the full original video title across the frame"}),
          el("span", null, "Straight Outta Yerwada", el("small", null, "Music video · 2023")),
        ),
        el("a", {className: "ragil-print promo-print", href: ragilPromo},
          el("img", {src: "/v2/assets/yung-bhau-ragil.webp", width: 810, height: 1440, loading: "lazy", alt: "Vertical photo from Yung DSA’s Rade Rapate promo"}),
          el("span", null, "Rade Rapate", el("small", null, "Artist promo · 2026")),
        ),
      ),
    )),
  );
}
