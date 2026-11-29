import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";
import { featuredVideos, links, ytThumb, ytWatch } from "./content";
import ReleaseArtwork from "./ReleaseArtwork";
import "./video-sleeves.css";

export default function VideoSleeves({ onPlay }) {
  const track = useRef(null);
  const stops = useRef([]);
  const destination = useRef(null);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const list = track.current;
    function readPosition() {
      const left = list.scrollLeft;
      const positions = stops.current;
      if (!positions.length) return;
      const nearest = positions.reduce((best, value, i) =>
        Math.abs(value - left) < Math.abs(positions[best] - left) ? i : best, 0);
      setIndex(nearest);
      if (destination.current !== null && Math.abs(positions[destination.current] - left) < 2) {
        destination.current = null;
      }
    }
    function measure() {
      const first = list.firstElementChild;
      if (!first) return;
      destination.current = null;
      const end = Math.max(0, list.scrollWidth - list.clientWidth);
      stops.current = Array.from(list.children, item =>
        Math.min(end, Math.max(0, item.offsetLeft - first.offsetLeft)));
      readPosition();
    }
    function cancelDestination() { destination.current = null; }
    measure();
    const resize = window.ResizeObserver && new window.ResizeObserver(measure);
    if (resize) resize.observe(list);
    else window.addEventListener("resize", measure);
    list.addEventListener("scroll", readPosition, { passive: true });
    list.addEventListener("pointerdown", cancelDestination);
    list.addEventListener("wheel", cancelDestination, { passive: true });
    list.addEventListener("keydown", cancelDestination);
    return () => {
      resize?.disconnect();
      window.removeEventListener("resize", measure);
      list.removeEventListener("scroll", readPosition);
      list.removeEventListener("pointerdown", cancelDestination);
      list.removeEventListener("wheel", cancelDestination);
      list.removeEventListener("keydown", cancelDestination);
    };
  }, []);

  function move(step) {
    const next = Math.min(featuredVideos.length - 1, Math.max(0, (destination.current ?? index) + step));
    const left = stops.current[next];
    if (left === undefined) return;
    destination.current = next;
    track.current.scrollTo({ left });
  }

  return <section className="video-sleeves" id="videos" data-testid="videos-section" aria-labelledby="sleeves-title">
    <div className="sleeve-heading">
      <h2 id="sleeves-title">Videos</h2>
      <a href={links.youtubeVideos} target="_blank" rel="noopener noreferrer" data-testid="view-all-videos-button">All videos on YouTube</a>
    </div>
    <ul ref={track} className="sleeve-track" id="video-sleeves-track" aria-label="Featured music videos">
      {featuredVideos.map((item, i) => {
        const type = item.videoType || "Official music video";
        const artwork = ytThumb(item.youtubeId, item.thumbQuality);
        return <li className="sleeve-item" data-ink={item.sleeveInk} key={item.youtubeId}>
          <a className="sleeve-card" href={ytWatch(item.youtubeId)} target="_blank" rel="noopener noreferrer"
            data-testid={`video-card-${i}`} aria-label={`Play ${item.title}, ${type.toLowerCase()}`}
            onClick={event => onPlay(event, item)}>
            <div className="sleeve-art">
              <span className="sleeve-print" aria-hidden="true">{item.title.split(" ").map((word, part) =>
                <span className="sleeve-print-word" key={part}>{word}</span>)}</span>
              <ReleaseArtwork src={artwork}
                srcSet={`${ytThumb(item.youtubeId, "mqdefault")} 320w, ${artwork} 1280w`}
                sizes="(max-width: 800px) min(85vw, 512px), 30vw" alt=""
                width="1280" height="720" loading="lazy" decoding="async" />
            </div>
            <div className="sleeve-caption">
              <div><span className="sleeve-meta">{type} · {item.year}</span><h3>{item.title}</h3></div>
              <span className="sleeve-play" aria-hidden="true"><Play size={17} fill="currentColor" /></span>
            </div>
          </a>
        </li>;
      })}
    </ul>
    <div className="sleeve-controls">
      <p className="sleeve-position" aria-live="polite" aria-atomic="true">Video {index + 1} of {featuredVideos.length}</p>
      <button type="button" aria-label="Previous video" aria-controls="video-sleeves-track" disabled={index === 0} onClick={() => move(-1)}><ChevronLeft size={20} aria-hidden="true" /></button>
      <button type="button" aria-label="Next video" aria-controls="video-sleeves-track" disabled={index === featuredVideos.length - 1} onClick={() => move(1)}><ChevronRight size={20} aria-hidden="true" /></button>
    </div>
  </section>;
}
