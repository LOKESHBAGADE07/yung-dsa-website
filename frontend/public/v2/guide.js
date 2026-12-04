import {
  React, ReactDOM, SmoothScroll, useSmoothScroll, Menu, Footer, Intro,
  Portrait, Records, Story, Features, Strips, Marquee,
} from "./vendor/presentation.js";
import data from "./catalog.js";

const el = React.createElement;
const { artist, tracks, products, latest } = data;
const editorLink = () => el("a", {href: artist.editor}, "Lokesh Bagade");
const paper = "/wallpapers/assets/pune-06-fan-wallpaper.png";
const timelineArt = "/media/share/bigg-boss-20.png";
const artistProfile = "/media/official-portrait-youtube.jpg";
const openGuide = (text, href) => el("a", {className: "feature-link", href}, text);
const trackImage = item => ({imageSrc: item.imageSrc, imageAlt: item.imageAlt, href: item.href});
const linkLine = (text, label, href) =>
  el(React.Fragment, null, text, " ", openGuide(label, href));

const paths = [
  "M10 3h5c5 0 7 4 6 9l-4 20c-1 6-5 9-10 9H5c-4 0-6-4-5-9l4-20c1-5 3-9 6-9Zm1 8L7 32c0 2 2 2 3 0l4-21c0-2-2-2-3 0Z",
  "M26 3h11l-2 7h-8l-2 8c2-1 3-1 5-1 5 0 7 3 6 8l-2 8c-1 5-5 8-10 8s-8-3-7-8l4-21c1-5 2-8 5-9Zm-2 24-1 5c-1 3 2 3 3 0l1-5c1-3-2-3-3 0Z",
];
const navigation = [
  {name: "Home", href: "#hero"}, {name: "Music", href: "#gallery"},
  {name: "Story", href: "#about"}, {name: "Bigg Boss 20", href: "/bigg-boss-20/"},
  {name: "Style & Fits", href: "#services"}, {name: "Gallery", href: "#testimonial"},
  {name: "Credits", href: "#credits"},
];
const chrome = {
  emblem: paths, navItems: navigation,
  socials: [
    {label: "Instagram", href: artist.instagram, icon: "instagram"},
    {label: "YouTube", href: artist.youtube, icon: "youtube"},
    {label: "Spotify", href: artist.spotify, icon: "spotify"},
  ],
  legalLinks: [{text: "Privacy", href: "/style/about/#privacy"}, {text: "About", href: "/style/about/"}],
  note: "Independent fan guide", copyright: "Yerwada / Pune 06", credit: editorLink(),
};
const storyPhotos = [
  {imageSrc: artist.photo, imageAlt: "Harsh Machare in his Rolling Stone India interview portrait"},
  {imageSrc: "/media/artist-portrait-spotify.jpg", imageAlt: "Yung DSA’s Spotify artist portrait"},
  {imageSrc: artistProfile, imageAlt: "Yung DSA’s artist-channel portrait"},
];
const publishedDate = new Intl.DateTimeFormat("en-IN", {
  day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Kolkata",
}).format(new Date(latest.date + "T12:00:00+05:30"));

const features = [
  {title: "Inside Bigg Boss 20",
    description: linkLine("Follow Yung DSA’s time in the house, episode by episode.", "Read the sourced timeline", "/bigg-boss-20/"),
    images: [{src: timelineArt, alt: "Bigg Boss 20 timeline artwork by the fan guide"}], kind: "cutout"},
  {title: latest.title,
    description: linkLine(publishedDate + " · From the episode archive.", "Read the entry and its sources", latest.href),
    images: [{src: artistProfile, alt: "Artist-channel portrait"}, {src: timelineArt, alt: "Episode archive"}], kind: "pair"},
  {title: "06 Fit Check",
    description: linkLine("Pair a shield frame with relaxed denim. The guide lists similar styles and Indian retailers.", "Build a Fit Check", "/style/fit-check/"),
    images: products.map((product, index) => ({src: "/v2/assets/" + ["shield", "denim"][index] + ".webp", alt: product.title + " · similar-style pick"})), kind: "pair"},
  {title: "Pune 06 fan wallpaper",
    description: linkLine("An original typographic lock screen inspired by Yerwada.", "Download the fan wallpaper", "/wallpapers/"),
    images: [{src: paper, alt: "Pune 06 fan-made wallpaper"}, {src: "/media/share/fan-guide.png", alt: "Independent fan guide artwork"}], kind: "pair"},
];
const photos = [
  ...tracks.slice(0, 4).map(t => ({...trackImage(t), title: t.title})),
  {title: "Bigg Boss 20 timeline", imageSrc: timelineArt, imageAlt: "Bigg Boss guide cover", href: "/bigg-boss-20/"},
  {title: "Pune 06 wallpaper", imageSrc: paper, imageAlt: "Pune 06 fan art", href: "/wallpapers/"},
  {title: "Rolling Stone India interview", imageSrc: artist.photo, imageAlt: "Yung DSA in Rolling Stone India", href: artist.photoSource},
  {title: "Shield sunglasses", imageSrc: "/v2/assets/shield.webp", imageAlt: "Similar-style shield frames", href: "/style/goggles-sunglasses/"},
];

function scene(id, className, Component, props) {
  const pinned = ["gallery", "about", "services"].includes(id);
  return el("div", {id, "data-section": id, "data-scene": pinned || undefined, className}, el(Component, props));
}

// Some stages are pinned and use display:contents. Native anchor scrolling targets
// a zero-size box there. Resolve the real section after the overlay releases focus.
function SectionNavigation() {
  const scroll = useSmoothScroll();
  React.useEffect(() => {
    function move(id, smooth) {
      const section = document.querySelector(`[data-section="${id}"] section`);
      if (!section) return;
      const top = id === "hero" ? 0 : window.scrollY + section.getBoundingClientRect().top;
      const travel = Math.max(0, section.offsetHeight - window.innerHeight);
      const inset = id === "gallery" && window.matchMedia("(min-width: 880px)").matches ? travel * 0.235 : 0;
      const y = Math.max(0, top + inset);
      if (scroll) scroll.scrollTo(y, {force: true, immediate: !smooth, duration: 0.85});
      else window.scrollTo({top: y, behavior: smooth ? "smooth" : "instant"});
    }
    const sections = ["hero", "gallery", "about", "services", "cta", "testimonial"];
    function restore() {
      const id = location.hash.slice(1);
      if (sections.includes(id)) requestAnimationFrame(() => move(id, false));
    }
    function clicked(event) {
      if (event.defaultPrevented || event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      const hash = event.target.closest("a")?.getAttribute("href");
      if (hash === "#credits") {
        event.preventDefault();
        document.getElementById("credits").showModal();
        return;
      }
      const id = hash?.startsWith("#") && hash.slice(1);
      if (!sections.includes(id)) return;
      event.preventDefault();
      if (location.hash !== hash) history.pushState(null, "", hash);
      requestAnimationFrame(() => move(id, true));
    }
    document.addEventListener("click", clicked);
    window.addEventListener("popstate", restore);
    restore();
    return () => {
      document.removeEventListener("click", clicked);
      window.removeEventListener("popstate", restore);
    };
  }, [scroll]);
  return null;
}
function PortraitMotion() {
  React.useEffect(() => {
    const hero = document.querySelector("#hero section");
    if (!hero || !matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    function move(event) {
      const flat = hero.querySelector(".flat-portrait");
      if (!flat) return;
      const rect = hero.getBoundingClientRect();
      flat.style.setProperty("--portrait-x", ((event.clientX - rect.left) / rect.width - 0.5) * 12 + "px");
      flat.style.setProperty("--portrait-y", ((event.clientY - rect.top) / rect.height - 0.5) * 8 + "px");
    }
    function reset() {
      const flat = hero.querySelector(".flat-portrait");
      flat?.style.removeProperty("--portrait-x");
      flat?.style.removeProperty("--portrait-y");
    }
    hero.addEventListener("pointermove", move, {passive: true});
    hero.addEventListener("pointerleave", reset);
    return () => {
      hero.removeEventListener("pointermove", move);
      hero.removeEventListener("pointerleave", reset);
    };
  }, []);
  return null;
}
function Guide() {
  return el("div", {className: "relative isolate min-h-svh flex flex-col bg-background text-foreground"},
    el(SectionNavigation), el(PortraitMotion),
    el("a", {className: "skip-records", href: "#gallery"}, "Skip to the records"),
    el("header", {className: "contents"}, el(Menu, {...chrome, brand: "Yung DSA", sound: false, menuButtonClassName: "cursor-pointer"})),
    el("p", {className: "fan-byline"}, "Independent fan guide by ", editorLink()),
    el("main", {className: "flex-grow"},
      el(Intro, {fillDuration: 1.2, exit: "hero", maxWait: 3.5, videoSrc: "", emblem: paths.map((d, i) => ({d, top: 3, bottom: 41, start: i ? 0.4 : 0.06}))}),
      scene("hero", "contents", Portrait, {
        title: "Yung DSA", ariaLabel: "Yung DSA, independent fan guide",
        description: "Harsh Vijay Machare. Marathi rap from Yerwada, Pune 06. Follow the records, the streetwear and his Bigg Boss 20 story.",
        cardText: el(React.Fragment, null, "Hood Talk brings Yerwada into the booth. ", openGuide("Watch the lyric video", tracks[0].href)),
        signatureText: "Pune 06", imageSrc: artist.photo, imageAlt: "Yung DSA in a black shirt and sunglasses",
        diffuseSrc: artist.photo, depthSrc: "/v2/assets/portrait-depth.png", alphaSrc: "/v2/assets/portrait-alpha.png",
        lensMaskSrc: null, lensTintSrc: null, lensLogoSrc: null, reflectionSrc: null, reflectionVideoSrc: null,
        wordmarkSrcs: [], cardImageSrc: tracks[0].imageSrc, cardImageAlt: tracks[0].imageAlt,
      }),
      scene("gallery", "contents [--fog:var(--background)]", Records, {title: "Discography & key releases", items: tracks, gold: true, scopeWipe: true, mobileFlow: true, syncYears: true}),
      scene("about", "[--fog:var(--background)]", Story, {
        title: "Straight Outta Yerwada — Pune 06 to the main stage",
        description: "Before music became his full-time job, Harsh worked at a BPO in Pune. Straight Outta Yerwada (2023) and Yeda Yung (2024) brought his neighbourhood’s sound to a wider audience.",
        items: storyPhotos, overlap: 221, pageTexture: true,
      }),
      scene("services", "", Features, {title: "Bigg Boss 20 & style edit", items: features, logos: [], handoff: 60, dotProgress: true, pageTexture: true, button: {text: "Open Style Finder", href: "/style/"}}),
      scene("cta", "", Strips, {title: "Yerwada / Pune 06 hip hop", name: "Hood Talk & the records",
        description: "Listen on Yung DSA’s artist page.", underlay: 60,
        items: [...tracks.slice(0, 4).map(trackImage), {imageSrc: paper, imageAlt: "Pune 06 fan artwork"}],
        primaryButton: {text: "Listen on Spotify", href: artist.spotify}}),
      scene("testimonial", "", Marquee, {title: "Yerwada energy on the national stage", items: photos, joinFooter: true}),
    ),
    el("footer", {id: "footer", "data-section": "footer"},
      el(Footer, {...chrome, title: "Yerwada to the main stage — Pune 06 sound", primaryButton: {text: "Explore music", href: "#gallery"},
        imageSrc: paper, imageAlt: "Pune 06 fan-made wallpaper", panelImageSrc: artistProfile, panelImageAlt: "Artist-channel portrait",
        logos: [], lightUntilInView: true, glassPanel: true}),
      el("div", {className: "mobile-credit"}, "Independent guide by ", editorLink(), " · ", el("a", {href: "#credits"}, "Credits")),
    ),
  );
}
class GuideBoundary extends React.Component {
  state = {failed: false};
  static getDerivedStateFromError() { return {failed: true}; }
  render() { return this.state.failed ? null : this.props.children; }
}
export function renderGuide(container) {
  const root = ReactDOM.createRoot(container);
  root.render(el(GuideBoundary, null, el(SmoothScroll, {root: true, options: {naiveDimensions: true}}, el(Guide))));
  return root;
}
