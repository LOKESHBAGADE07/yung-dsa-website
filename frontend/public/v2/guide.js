import {
  React, ReactDOM, wideStage, SmoothScroll, useSmoothScroll, Menu, Footer, Intro,
  Portrait, Records, Story, Features, Strips, Marquee,
} from "./vendor/presentation.js";
import data from "./catalog.js";
import { YerwadaStory } from "./yerwada-story.js";
import { usePortraitMotion } from "./portrait-motion.js";

const el = React.createElement;
const { artist, tracks, products, latest, story, episodes, featured } = data;
const editorLink = () => el("a", {href: artist.editor}, "Lokesh Bagade");
const paper = "/v2/assets/pune-06-print.webp";
const captainPhoto = "/v2/assets/captains-chair.webp";
const premierePhoto = "/v2/assets/colors-premiere.webp";
const artistProfile = "/media/official-portrait-youtube.jpg";
const storyOverlap = 221;
const storyPhotos = [
  {imageSrc: "/media/artist-portrait-spotify.jpg", imageAlt: "Yung DSA’s Spotify artist portrait"},
  {imageSrc: artist.photo, imageAlt: "Yung DSA photographed for Sony Music India"},
  {imageSrc: artistProfile, imageAlt: "Black-and-white portrait from Yung DSA’s artist channel"},
];
const openGuide = (text, href) => el("a", {className: "feature-link", href}, text);
const trackImage = item => ({title: item.title, imageSrc: item.imageSrc, imageAlt: item.imageAlt, href: item.href});
const linkLine = (text, label, href) =>
  el(React.Fragment, null, text, " ", openGuide(label, href));

const paths = [
  "M10 3h5c5 0 7 4 6 9l-4 20c-1 6-5 9-10 9H5c-4 0-6-4-5-9l4-20c1-5 3-9 6-9Zm1 8L7 32c0 2 2 2 3 0l4-21c0-2-2-2-3 0Z",
  "M26 3h11l-2 7h-8l-2 8c2-1 3-1 5-1 5 0 7 3 6 8l-2 8c-1 5-5 8-10 8s-8-3-7-8l4-21c1-5 2-8 5-9Zm-2 24-1 5c-1 3 2 3 3 0l1-5c1-3-2-3-3 0Z",
];
const navigation = [
  {name: "Home", href: "#hero"}, {name: "Music", href: "#gallery"},
  {name: "Pune 06 Radio", href: "#radio"}, {name: "Story", href: "#about"}, {name: "Bigg Boss 20", href: "/bigg-boss-20/"},
  {name: "Style & Fits", href: "#services"}, {name: "Gallery", href: "#testimonial"},
  {name: "Fan guide", href: "#guides"}, {name: "Credits", href: "#credits"},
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
const publishedDate = new Intl.DateTimeFormat("en-IN", {
  day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Kolkata",
}).format(new Date(latest.date + "T12:00:00+05:30"));

const features = [
  {title: "Bigg Boss 20’s first captain",
    description: linkLine("Yung DSA won the opening captaincy task against Aasif Khan and Gullu Tanwar.", "Read the Episode 5 recap", episodes.firstCaptain),
    images: [{src: captainPhoto, alt: "Yung DSA in the red captain’s chair, from Bigg Boss 20"}], kind: "cutout", width: 45},
  {title: "Family Week & live rap",
    description: el(React.Fragment, null, "His mother visited in ", openGuide("Episode 86", episodes.family),
      ". The next day he ", openGuide("rapped for the housemates", episodes.rap), "."),
    images: [{src: "/v2/assets/family-week.webp", width: 1280, height: 720, srcSet: "/v2/assets/family-week-720.webp 720w, /v2/assets/family-week.webp 1280w", alt: "Colors TV’s Episode 86 artwork with Yung DSA, his mother and Scout"}], kind: "cutout", width: 55},
  {title: latest.title,
    description: linkLine(publishedDate + " · From the episode archive.", "Read the entry and its sources", latest.href),
    images: [latest.href.endsWith("#episode-88")
      ? {src: "/v2/assets/episode-88.webp", alt: "Colors TV’s Family Week ensemble artwork for Episode 88"}
      : {src: captainPhoto, alt: "Archive photograph from Yung DSA’s first captaincy"},
      {src: premierePhoto, alt: "Colors TV’s premiere portrait of Harsh Machare"}], kind: "pair"},
  {title: "06 Fit Check",
    description: el(React.Fragment, null, "Explore the ", openGuide("goggles and sunglasses guide", "/style/goggles-sunglasses/"), ", read the ", openGuide("clothing brand and company FAQ", "/style/hoodies-brand/"), " or ", openGuide("build a Fit Check", "/style/fit-check/"), "."),
    images: products.map((product, index) => ({src: "/v2/assets/" + ["shield", "denim"][index] + ".webp", alt: product.title + " · similar-style pick"})), kind: "pair"},
  {title: "Pune 06 fan wallpaper",
    description: linkLine("Choose a colour and put your own line on a Pune 06 record.", "Make a vinyl wallpaper", "/wallpapers/#make"),
    images: [{src: paper, alt: "Complete Pune 06 fan-made phone print"}, {src: "/v2/assets/yung-bhau-ragil.webp", alt: "A still from the artist’s Rade Rapate promo"}], kind: "pair"},
];
const photos = [
  ...tracks.slice(0, 2).map(t => ({...trackImage(t), title: t.title})),
  {...trackImage(tracks[2]), title: "Rade Rapate"},
  {title: "Straight Outta Yerwada", imageSrc: "/v2/assets/straight-outta-yerwada.webp", imageAlt: "Straight Outta Yerwada music video cover", href: "https://www.youtube.com/watch?v=qJDaBaLJWng"},
  {...trackImage(tracks[3]), title: "Yeda Yung"},
  {title: "Inside Bigg Boss 20", imageSrc: captainPhoto, imageAlt: "Yung DSA in the captain’s chair", href: "/bigg-boss-20/"},
  {title: "Pune 06 wallpaper", imageSrc: paper, imageAlt: "Pune 06 fan art", href: "/wallpapers/"},
  {title: "Yung Bhau Ragil", imageSrc: "/v2/assets/yung-bhau-ragil.webp", imageAlt: "The artist’s Rade Rapate promo", href: "https://www.youtube.com/shorts/fsm6RWPQ1n4"},
  {title: "Shield sunglasses", imageSrc: "/v2/assets/shield.webp", imageAlt: "Y2K shield frames from the similar-style eyewear guide", href: "/style/goggles-sunglasses/"},
  {title: "The Rolling Stone India interview", imageSrc: artist.photo, imageAlt: "Sony Music India’s press portrait for the interview", href: story.source},
  {...trackImage(tracks[5]), title: "Goni Mein Paisa"},
  {title: "Colors TV premiere", imageSrc: premierePhoto, imageAlt: "Harsh Machare’s Bigg Boss premiere portrait", href: "https://www.youtube.com/watch?v=XTA_OgnN_8s"},
];

function scene(id, className, Component, props) {
  const pinned = ["gallery", "about", "services"].includes(id);
  return el("div", {id, "data-section": id, "data-scene": pinned || undefined, className}, el(Component, props));
}

function RadioSlot() {
  const slot = React.useRef(null);
  React.useLayoutEffect(() => {
    const home = document.getElementById("radio-home");
    const station = document.getElementById("radio");
    slot.current.append(station);
    return () => {
      station.dispatchEvent(new Event("radio:close"));
      home.append(station);
    };
  }, []);
  return el("div", {ref: slot, "data-section": "radio"});
}

// Some stages are pinned and use display:contents. Native anchor scrolling targets
// a zero-size box there. Resolve the real section after the overlay releases focus.
function SectionNavigation() {
  const scroll = useSmoothScroll();
  React.useEffect(() => {
    const legacy = {home: "hero", main: "hero", music: "gallery", records: "gallery", style: "services", press: "about", shows: "footer", concept: "footer"};
    const stage = window.matchMedia(wideStage);
    const upright = window.matchMedia("(orientation: portrait)");
    let chapter = "hero", rememberTimer, turnTimer;
    function move(id, smooth) {
      id = legacy[id] || id;
      const section = document.querySelector(`[data-section="${id}"] section`) || document.getElementById(id);
      if (!section) return;
      if (section.tagName === "DETAILS") section.open = true;
      // The story begins inside the tail of the pinned record strip. For a menu
      // jump, enter where the type has assembled and the photo stack is still ahead.
      const desktop = stage.matches;
      const target = id === "about" && desktop ? section.firstElementChild : section;
      const top = id === "hero" ? 0 : window.scrollY + target.getBoundingClientRect().top;
      const travel = Math.max(0, section.offsetHeight - window.innerHeight);
      let inset = 0;
      if (desktop && id === "gallery") inset = travel * 0.235;
      // The first 60svh of the feature strip are the curtain reveal.
      if (desktop && id === "services") inset = Math.min(travel, innerHeight * .8);
      if (desktop && id === "about") inset = (target.querySelector(".sticky")?.offsetHeight || 0) * storyOverlap / 100;
      const y = Math.max(0, top + inset);
      // The pinned gallery can grow as its art loads during a long jump. Resolve
      // the archive's final position after the animation, when the layout is settled.
      const landOnArchive = section.closest("#guides") ? () => {
        section.scrollIntoView({block: "start", behavior: "instant"});
      } : undefined;
      if (scroll) scroll.scrollTo(y, {force: true, immediate: !smooth, duration: 0.85, onComplete: landOnArchive});
      else if (landOnArchive) landOnArchive();
      else window.scrollTo({top: y, behavior: smooth ? "smooth" : "instant"});
    }
    const sections = ["hero", "gallery", "about", "ragil", "services", "cta", "radio", "testimonial", "footer", "guides", "videos", "directory", "fan-questions", ...Object.keys(legacy)];
    // Switching between the pinned strip and the swipe deck remounts the
    // gallery. Remember the visible chapter, even after scrolling past a hash.
    function remember() {
      if (turnTimer) return;
      clearTimeout(rememberTimer);
      rememberTimer = setTimeout(() => {
        const center = document.elementFromPoint(innerWidth / 2, innerHeight / 2);
        if (center?.closest('[role="dialog"]')) return;
        const current = center?.closest("[data-section]")?.dataset.section;
        chapter = center?.closest("#guides") ? "guides" : current;
        if (stage.matches && current === "gallery") {
          // The story starts behind the final part of the pinned records.
          const story = document.querySelector("#about section > div")?.getBoundingClientRect();
          if (story && story.top < -innerHeight && story.bottom > 0) chapter = "about";
        }
      }, 80);
    }
    function cancelTurn() {
      clearTimeout(turnTimer);
      turnTimer = 0;
    }
    function turn() {
      clearTimeout(rememberTimer);
      cancelTurn();
      if (!chapter || chapter === "guides") return;
      turnTimer = setTimeout(() => {
        turnTimer = 0;
        move(chapter, false);
        remember();
      }, 160);
    }
    function restore() {
      const id = location.hash.slice(1);
      if (sections.includes(id)) {
        requestAnimationFrame(() => move(id, false));
      }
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
    stage.addEventListener("change", turn);
    upright.addEventListener("change", turn);
    window.addEventListener("scroll", remember, {passive: true});
    window.addEventListener("pointerdown", cancelTurn, {passive: true});
    window.addEventListener("wheel", cancelTurn, {passive: true});
    document.addEventListener("click", clicked);
    window.addEventListener("popstate", restore);
    restore();
    remember();
    return () => {
      cancelTurn();
      clearTimeout(rememberTimer);
      stage.removeEventListener("change", turn);
      upright.removeEventListener("change", turn);
      window.removeEventListener("scroll", remember);
      window.removeEventListener("pointerdown", cancelTurn);
      window.removeEventListener("wheel", cancelTurn);
      document.removeEventListener("click", clicked);
      window.removeEventListener("popstate", restore);
    };
  }, [scroll]);
  return null;
}
function Guide() {
  const stillOnly = Boolean(navigator.connection?.saveData);
  const portrait = document.querySelector(".plain-hero > img")?.currentSrc || "/v2/assets/yung-shield-1122.webp";
  usePortraitMotion(stillOnly);
  return el("div", {className: "relative isolate min-h-svh flex flex-col bg-background text-foreground"},
    el(SectionNavigation),
    el("a", {className: "skip-records", href: "#gallery"}, "Skip to the records"),
    el("header", {className: "contents"}, el(Menu, {...chrome, brand: "Yung DSA", sound: false, menuButtonClassName: "cursor-pointer"})),
    el("p", {className: "fan-byline"}, "Independent fan guide by ", editorLink()),
    el("main", {className: "flex-grow"},
      el(Intro, {fillDuration: .28, exit: "hero", maxWait: .8, videoSrc: "", emblem: paths.map((d, i) => ({d, top: 3, bottom: 41, start: i ? 0.4 : 0.06}))}),
      scene("hero", "contents", Portrait, {
        title: "Yung DSA", ariaLabel: "Yung DSA, independent fan guide",
        description: "Harsh Vijay Machare. Marathi rap from Yerwada, Pune 06. Follow the records, the streetwear and his Bigg Boss 20 story.",
        shortcuts: el("nav", {className: "cover-links", "aria-label": "Fan shortcuts"},
          el("a", {href: latest.href, title: latest.title + " · " + publishedDate}, "Bigg Boss 20"),
          el("a", {href: "/wallpapers/#make"}, "Make a wallpaper")),
        cardText: el(React.Fragment, null, el("strong", null, featured.title), openGuide("Listen on Pune 06 Radio", "#radio")),
        signatureText: "Harsh Machare", imageSrc: portrait,
        imageAlt: "Fan artwork of Yung DSA facing the camera in a gold mirrored visor",
        // The transparent cutout and its live lens share one coordinate system.
        diffuseSrc: null, depthSrc: null, alphaSrc: null,
        wordmarkSrcs: ["/v2/assets/wordmark-yung.svg", "/v2/assets/wordmark-dsa.svg"],
        cardImageSrc: featured.src, cardImageSrcSet: featured.srcSet || undefined,
        cardImageAlt: featured.alt, cardHref: "#radio",
      }),
      scene("gallery", "contents [--fog:var(--background)]", Records, {title: "Discography & key releases", items: tracks, gold: true, scopeWipe: true, mobileFlow: true, syncYears: true}),
      scene("about", "[--fog:var(--background)]", Story, {
        title: story.title, description: story.summary, items: storyPhotos, overlap: storyOverlap, pageTexture: true,
      }),
      scene("ragil", "yerwada-chapter", YerwadaStory, {interview: story.fachadiInterview}),
      scene("services", "", Features, {title: "Bigg Boss 20 & style edit", items: features, logos: [], handoff: 60, dotProgress: true, pageTexture: true, button: {text: "Open Style Finder", href: "/style/"}}),
      scene("cta", "", Strips, {title: "Yerwada / Pune 06 hip hop", name: "Hood Talk & the records",
        description: el(React.Fragment, null, openGuide("Play the latest single on Pune 06 Radio", "#radio"), " or ", openGuide("browse the official videos", artist.youtubeVideos), "."), underlay: 60,
        items: [...tracks.slice(0, 4).map(trackImage), {title: "Pune 06 wallpaper", imageSrc: paper, imageAlt: "Pune 06 fan artwork", href: "/wallpapers/"}],
        primaryButton: {text: "Listen on Spotify", href: artist.spotify}}),
      el(RadioSlot),
      scene("testimonial", "", Marquee, {title: "Yerwada energy on the national stage", items: photos, joinFooter: true}),
    ),
    el("footer", {id: "footer", "data-section": "footer"},
      el(Footer, {...chrome, title: "Yerwada to the main stage — Pune 06 sound", primaryButton: {text: "Explore music", href: "#gallery"},
        imageSrc: artistProfile, imageAlt: "Yung DSA’s black-and-white artist-channel portrait", panelImageSrc: captainPhoto, panelImageAlt: "Yung DSA in the captain’s chair",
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
