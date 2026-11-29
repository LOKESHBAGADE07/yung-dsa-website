import { useEffect, useRef, useState } from "react";
import "@/App.css";
import "./mobile.css";
import "./artist-motion.css";
import "./artist-profile.css";
import "./release-scroll.css";
import "./artist-scroll.css";
import editorial from "./editorial.json";
import { ArrowUpRight, ChevronDown, Menu, Play, X } from "lucide-react";
import { featuredVideos, images, latestRelease, links, platforms, press, releases, spotifyEmbed, ytEmbed, ytThumb, ytWatch } from "./content";

const nav = [
  { label: "Music", href: "#music", id: "music" },
  { label: "Videos", href: "#videos", id: "videos" },
  { label: "Style Finder", href: "/style/", id: "style" },
  { label: "Bigg Boss 20", href: "/bigg-boss-20/", id: "bigg-boss" },
  { label: "Artist bio", href: "/press-kit.html", id: "bio" },
];
const ext = { target: "_blank", rel: "noopener noreferrer" };
const thumb = (item) => ytThumb(item.youtubeId, item.thumbQuality);

const compactViewport = "(max-width: 900px)";
const visibleReleaseCount = 4;

function updateReleaseArt(img) {
  if (img) img.toggleAttribute("data-unavailable", img.complete && !img.naturalWidth);
}

function ReleaseRow({ release, index, onPlay }) {
  return <a className="release-row" href={ytWatch(release.youtubeId)} {...ext}
    data-testid={`release-card-${index}`} onClick={event => onPlay(event, release)}>
    <span className="row-index">{String(index + 1).padStart(2, "0")}</span>
    <img className="row-thumb" loading="lazy" src={ytThumb(release.youtubeId, "mqdefault")} alt=""
      width="320" height="180" decoding="async" />
    <div className="row-title"><h3>{release.title}</h3><p>{release.note}</p></div>
    <span className="row-year">{release.year}</span>
    <span className="row-play" data-testid={`release-play-${index}`}><Play size={13} fill="currentColor" /></span>
  </a>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [video, setVideo] = useState(null);
  const [spotifyLoaded, setSpotifyLoaded] = useState(false);
  const videoDialog = useRef(null);
  const releaseArchive = useRef(null);
  const menuButton = useRef(null);
  const header = useRef(null);
  const main = useRef(null);

  useEffect(() => {
    if (!window.IntersectionObserver || !window.matchMedia) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sections = main.current.querySelectorAll(".motion-section");
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.dataset.motionState = "visible";
        observer.unobserve(entry.target);
      }
    }, { rootMargin: "0px 0px -4% 0px" });

    function syncMotion() {
      observer.disconnect();
      for (const section of sections) {
        if (preference.matches) {
          if (section.dataset.motionState === "visible") section.dataset.motionState = "seen";
        } else if (!section.dataset.motionState) {
          observer.observe(section);
        }
      }
    }
    syncMotion();
    preference.addEventListener("change", syncMotion);
    return () => {
      observer.disconnect();
      preference.removeEventListener("change", syncMotion);
    };
  }, []);

  useEffect(() => {
    const media = window.matchMedia?.(compactViewport);
    if (!media) return;
    function syncLayout() {
      if (releaseArchive.current) releaseArchive.current.open = !media.matches;
      if (!media.matches) setMenuOpen(false);
    }
    syncLayout();
    media.addEventListener("change", syncLayout);
    return () => media.removeEventListener("change", syncLayout);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    function dismiss(event) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButton.current?.focus();
      }
    }
    function outside(event) {
      if (!header.current?.contains(event.target)) setMenuOpen(false);
    }
    document.addEventListener("keydown", dismiss);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      document.removeEventListener("keydown", dismiss);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, [menuOpen]);
  useEffect(() => {
    if (video && videoDialog.current && !videoDialog.current.open) videoDialog.current.showModal();
  }, [video]);
  const openVideo = (event, item) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (typeof window.HTMLDialogElement?.prototype.showModal !== "function") return;
    event.preventDefault();
    setVideo(item);
  };

  return <div className="site-shell">
    <a className="skip-to-content" href="#main">Skip to content</a>
    <header ref={header} className="nav-bar" data-testid="site-navigation">
      <div className="nav-inner container">
        <a className="brand-mark" href="#home" data-testid="home-logo-button" onClick={() => setMenuOpen(false)}>YUNG<span>DSA</span></a>
        <button type="button" ref={menuButton} className="menu-button" data-testid="mobile-menu-button" onClick={() => setMenuOpen(open => !open)} aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} aria-controls="main-navigation"><span>{menuOpen ? "Close" : "Menu"}</span>{menuOpen ? <X size={21} aria-hidden="true" /> : <Menu size={21} aria-hidden="true" />}</button>
        <nav id="main-navigation" aria-label="Main navigation" className={menuOpen ? "nav-links open" : "nav-links"}>
          {nav.map(item => <a key={item.id} href={item.href} data-testid={`nav-${item.id}-link`} onClick={() => setMenuOpen(false)}>{item.label}</a>)}
        </nav>
      </div>
      <div className="reading-progress" aria-hidden="true"><span /></div>
    </header>

    <main id="main" ref={main}>
      <section className="hero" id="home" data-testid="hero-section">
        <div className="hero-media"><picture><source media="(max-width: 600px)" srcSet={images.heroPortrait} width="900" height="900" /><img src={images.hero} srcSet={`${images.heroSmall} 320w, ${images.hero} 1280w`} sizes="100vw" alt="Yung DSA" fetchPriority="high" width="1280" height="720" data-testid="hero-image" /></picture><div className="hero-motion-frame" aria-hidden="true" /></div>
        <div className="hero-inner container">
          <div className="hero-content">
            <p className="eyebrow hero-origin">YERWADA <span aria-hidden="true">/</span> PUNE 06</p>
            <h1 className="hero-title" aria-label="Yung DSA">
              <span className="hero-word" aria-hidden="true"><span>YUNG</span></span>
              <em className="hero-word" aria-hidden="true"><span>DSA</span></em>
            </h1>
            <div className="hero-actions">
              <a className="button button-red" href={ytWatch(latestRelease.youtubeId)} {...ext} data-testid="hero-listen-button" onClick={event => openVideo(event, latestRelease)}><Play size={15} fill="currentColor" aria-hidden="true" /> Play Hood Talk</a>
              <a className="hero-fit-link" data-testid="hero-style-button" href="/style/fit-check/">Build a fit <ArrowUpRight size={16} aria-hidden="true" /></a>
            </div>
          </div>
        </div>
        <aside className="concept-notice" aria-label="Website disclosure" data-testid="concept-disclosure">Independent fan guide by <a href="https://www.linkedin.com/in/lokeshbagade/" {...ext}>Lokesh Bagade</a>. Not affiliated with or endorsed by Yung DSA or his team.</aside>
      </section>

      <section className="release-feature section-pad motion-section" id="music" data-testid="latest-release-section"><div className="release-grid"><div className="release-art-wrap"><a className="art-play" href={ytWatch(latestRelease.youtubeId)} {...ext} data-testid="latest-release-play-button" aria-label={`Watch ${latestRelease.title} ${latestRelease.videoType.toLowerCase()}`} onClick={(event) => openVideo(event, latestRelease)}><span className="release-art-fallback" aria-hidden="true">{latestRelease.title}</span><img ref={updateReleaseArt} onLoad={event => updateReleaseArt(event.currentTarget)} onError={event => updateReleaseArt(event.currentTarget)} src={ytThumb(latestRelease.youtubeId)} alt="" width="1280" height="720" loading="lazy" decoding="async" data-testid="latest-release-artwork" /><span className="play-ring"><Play fill="white" size={22} /></span></a></div><div className="release-copy"><p className="eyebrow">{latestRelease.videoType}</p><h2 data-testid="latest-release-title">{latestRelease.title}</h2><p className="release-meta">{latestRelease.type} <span>/</span> {latestRelease.year}</p><p className="muted-copy">{latestRelease.detail}</p><a className="button button-outline" data-testid="latest-release-listen-button" href={ytWatch(latestRelease.youtubeId)} {...ext}>WATCH ON YOUTUBE <ArrowUpRight size={17} /></a><div className="platform-row"><span>ALSO ON</span><a data-testid="latest-platform-spotify" href={links.spotify} {...ext}>Spotify</a><a data-testid="latest-platform-apple-music" href={latestRelease.appleMusic} {...ext}>Apple Music</a></div></div></div></section>

      <section className="discography section-pad motion-section" data-testid="discography-section"><div className="section-head"><div><h2>Music</h2></div><p className="head-note" data-testid="catalogue-count">{releases.length} SELECTED RELEASES <span>/</span> 2021 - 2026</p></div><div className="release-list">
          {releases.slice(0, visibleReleaseCount).map((release, index) =>
            <ReleaseRow key={release.youtubeId} release={release} index={index} onPlay={openVideo} />)}
          <details className="catalogue-archive" ref={releaseArchive} open>
            <summary><span>More releases <small>({releases.length - visibleReleaseCount})</small></span><ChevronDown size={18} aria-hidden="true" /></summary>
            {releases.slice(visibleReleaseCount).map((release, index) =>
              <ReleaseRow key={release.youtubeId} release={release} index={index + visibleReleaseCount} onPlay={openVideo} />)}
          </details>
        </div>
        <div className="stream-block" data-testid="spotify-player-block"><div><p className="muted-copy">Listen to Yung DSA on Spotify.</p><a className="text-button" data-testid="spotify-open-link" href={links.spotify} {...ext}>OPEN ON SPOTIFY <ArrowUpRight size={17} /></a></div>{spotifyLoaded ? <iframe title="YUNG DSA on Spotify" data-testid="spotify-player" src={spotifyEmbed} width="100%" height="352" frameBorder="0" allow="encrypted-media; fullscreen; picture-in-picture" loading="lazy" /> : <button type="button" className="spotify-load button button-outline" onClick={() => setSpotifyLoaded(true)}>Load Spotify player <Play size={16} /></button>}</div></section>

      <section className="style-launch section-pad motion-section" id="style" data-testid="style-finder-section">
        <div><p className="eyebrow">SUNGLASSES + LOWERS</p><h2>06 <em>FIT CHECK.</em></h2><p className="muted-copy">Pair sunglasses with baggy lowers. See the total in rupees and share your fit.</p><a className="button button-red" href="/style/fit-check/">BUILD YOUR FIT <ArrowUpRight size={17} /></a></div>
        <div className="style-launch-guides"><a href="/style/goggles-sunglasses/"><strong>Goggles &amp; sunglasses</strong><ArrowUpRight size={22} /></a><a href="/style/baggy-lowers/"><strong>Baggy lowers</strong><ArrowUpRight size={22} /></a><a href="/style/looks/"><strong>The look journal</strong><ArrowUpRight size={22} /></a><a href="/style/"><strong>All style guides</strong><ArrowUpRight size={22} /></a></div>
      </section>

      <section className="video-section section-pad motion-section" id="videos" data-testid="videos-section"><div className="section-head"><div><h2>Videos</h2></div><a className="text-button" data-testid="view-all-videos-button" href={links.youtubeVideos} {...ext}>VIEW ALL VIDEOS <ArrowUpRight size={17} /></a></div><div className="video-grid">{featuredVideos.map((item, index) => <a className={`video-card video-${index}`} key={item.youtubeId} href={ytWatch(item.youtubeId)} {...ext} data-testid={`video-card-${index}`} onClick={(event) => openVideo(event, item)}><img loading="lazy" src={thumb(item)} alt={`${item.title} ${(item.videoType || "Official music video").toLowerCase()}`} width="1280" height="720" decoding="async" /><span aria-hidden="true" className="play-ring"><Play fill="white" size={20} /></span><span className="video-overlay"><small>{(item.videoType || "Official music video").toUpperCase()} <span>/</span> {item.year}</small><strong>{item.title}</strong></span></a>)}</div></section>

      <section className="about-section section-pad motion-section profile-section" id="about" data-testid="about-section" aria-labelledby="artist-profile-heading">
        <div className="artist-profile-copy">
          <h2 id="artist-profile-heading">About Yung DSA</h2>
          <p data-testid="artist-bio">Harsh Vijay Machare performs as Yung DSA. The rapper comes from Yerwada, Pune. His 2024 track <em>Yeda Yung</em> pairs a sitar riff with rap. He followed it with <em>Maaf Kar</em> in 2025 and joined Bigg Boss 20 in September 2026.</p>
          <div className="profile-reading" id="press" data-testid="press-section">
            <a href="/press-kit.html" data-testid="press-kit-download">Artist biography <ArrowUpRight size={15} aria-hidden="true" /></a>
            {press.map(item => <a key={item.url} href={item.url} {...ext} data-testid="press-feature-rolling-stone"><span><span className="profile-outlet">{item.outlet.toLowerCase()}</span> interview</span> <ArrowUpRight size={15} aria-hidden="true" /></a>)}
          </div>
        </div>
        <aside className="artist-official" id="gallery" data-testid="gallery-section" aria-labelledby="official-channels-heading">
          <h3 id="official-channels-heading">Official channels</h3>
          <p id="shows" data-testid="shows-section">Follow the artist on Instagram for photos and show announcements.</p>
          <ul data-testid="follow-section">
            {platforms.map(platform => <li key={platform.name}><a data-testid={`social-${platform.name.toLowerCase().replace(" ", "-")}-link`} href={platform.url} {...ext}>{platform.name}<ArrowUpRight size={15} aria-hidden="true" /></a></li>)}
          </ul>
        </aside>
      </section>

      <section className="fan-reference section-pad motion-section" id="guides" aria-labelledby="reader-guides-title">
        <div className="reference-guides">
          <h2 id="reader-guides-title">Fan guides</h2>
          <nav className="reference-leads" aria-label="Featured guides">
            <a href="/bigg-boss-20/">Bigg Boss 20 timeline <ArrowUpRight size={17} aria-hidden="true" /></a>
            <a href="/style/hoodies-brand/">Company &amp; clothing credits <ArrowUpRight size={17} aria-hidden="true" /></a>
            <a href="/slang-guide/">Pune slang &amp; song meanings <ArrowUpRight size={17} aria-hidden="true" /></a>
          </nav>
          <details className="reference-directory">
            <summary>More guides <ChevronDown aria-hidden="true" size={17} /></summary>
            <nav aria-label="More guides">{editorial.guides.filter(guide => !["/", "/bigg-boss-20/", "/style/hoodies-brand/", "/slang-guide/"].includes(guide.path)).map(guide => <a key={guide.path} href={guide.path}>{guide.label}</a>)}</nav>
          </details>
        </div>
        <div className="reference-questions" aria-labelledby="artist-faq-title">
          <h2 id="artist-faq-title">Fan questions</h2>
          <div className="artist-faq-list">{editorial.homeFaq.map(faq => (
            <article key={faq.question}>
              <details>
                <summary><h3>{faq.question}<ChevronDown aria-hidden="true" size={16} /></h3></summary>
                <div className="reference-answer">
                  <p>{faq.answer}</p>
                  <div className="faq-links">
                    {faq.href && <a href={faq.href}>{faq.hrefLabel || "Read the guide"} <ArrowUpRight size={14} aria-hidden="true" /></a>}
                    {faq.source && <a href={editorial.sources[faq.source]} {...ext}>{faq.sourceLabel || "Read the source"} <ArrowUpRight size={14} aria-hidden="true" /></a>}
                  </div>
                </div>
              </details>
            </article>
          ))}</div>
        </div>
      </section>
    </main>
    <footer className="site-colophon" id="concept" data-testid="concept-section">
      <p>Independent fan guide by <a href="https://www.linkedin.com/in/lokeshbagade/" {...ext}>Lokesh Bagade</a>.<br />Unaffiliated with Yung DSA and his team.</p>
      <div className="colophon-links">
        <a href="/style/about/#privacy">Privacy &amp; analytics</a>
        <details className="colophon-directory">
          <summary>All pages <ChevronDown aria-hidden="true" size={15} /></summary>
          <nav aria-label="Website pages">{editorial.guides.map(guide => <a key={guide.path} href={guide.path} data-testid={guide.path === "/style/" ? "footer-style-link" : undefined}>{guide.label}</a>)}</nav>
        </details>
      </div>
    </footer>
    {video && <dialog ref={videoDialog} className="modal-backdrop" data-testid="video-modal" aria-labelledby="playing-video-title" onClose={() => setVideo(null)} onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close(); }}><div className="video-modal"><button type="button" aria-label="Close video" data-testid="video-modal-close" onClick={() => videoDialog.current.close()}><X /></button><iframe data-testid="video-modal-player" src={ytEmbed(video.youtubeId)} title={`${video.title} - ${(video.videoType || "Official music video").toLowerCase()}`} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen /><div><p>{(video.videoType || "Official music video").toUpperCase()} / {video.year}</p><h3 id="playing-video-title" data-testid="video-modal-title">{video.title}</h3><a className="button button-red" data-testid="video-modal-youtube-link" href={ytWatch(video.youtubeId)} {...ext}>OPEN ON YOUTUBE <ArrowUpRight size={16} /></a></div></div></dialog>}
  </div>;
}

export default App;


