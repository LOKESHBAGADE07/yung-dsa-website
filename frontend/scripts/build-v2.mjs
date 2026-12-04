import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { latestRelease, links, releases, spotifyEmbed, ytWatch } from "../src/content.js";
import { deckArt } from "../public/v2/deck-art.js";

const root = fileURLToPath(new URL("../", import.meta.url));
const output = path.join(root, "public/v2");
const readData = name => JSON.parse(readFileSync(path.join(root, name), "utf8"));
const editorial = readData("src/editorial.json");
const homePage = readData("data/seo-pages.json").find(page => page.path === "/");
const catalogue = readData("data/style-catalog.json");
const titles = ["Hood Talk", "Fachadi", "Rade Rapate", "Yeda Yung", "Modus Operandi", "Goni Mein Paisa"];
const albumSources = {
  "Hood Talk": "https://music.apple.com/in/album/hood-talk-single/6834405615",
  "Fachadi": "https://music.apple.com/in/album/fachadi-single/6792326036",
  "Rade Rapate": "https://music.apple.com/in/album/rade-rapate-single/1880597368",
  "Yeda Yung": "https://music.apple.com/in/album/yeda-yung-single/1786045394",
  "Modus Operandi": "https://music.apple.com/in/album/one-of-a-kind/6805345129",
};
const tracks = titles.map(title => {
  const record = releases.find(item => item.title === title.toUpperCase());
  if (!record) throw new Error(`Missing release in the catalogue: ${title}`);
  const slug = title.toLowerCase().replaceAll(" ", "-");
  const href = `https://www.youtube.com/watch?v=${record.youtubeId}`;
  const square = Boolean(albumSources[title]);
  return {title, stat: `${record.year} · ${record.note}`, year: record.year,
    imageSrc: `/v2/assets/${slug}${square ? "-800" : ""}.webp`,
    imageAlt: square ? (title === "Modus Operandi" ? "One of a Kind album cover" : `${title} single cover`) : "Goni Mein Paisa lyric video poster from Netflix India",
    imageWidth: square ? 800 : 1280, imageHeight: square ? 800 : 720,
    imageSource: albumSources[title] || href, href,
    ...(title === "Goni Mein Paisa" && {companion: {src: "/v2/assets/toaster-soundtrack.webp", alt: "Toaster soundtrack cover"}})};
});
const featuredTrack = tracks.find(track => track.href === ytWatch(latestRelease.youtubeId));
if (!featuredTrack) throw new Error("Add artwork to the V2 catalogue for " + latestRelease.title);
const thumbnail = featuredTrack.imageSrc.replace("-800.webp", "-384.webp");
const hasThumbnail = thumbnail !== featuredTrack.imageSrc && existsSync(path.join(root, "public", thumbnail));
const featured = {
  title: featuredTrack.title,
  alt: featuredTrack.title + " by Yung DSA, official release artwork",
  src: hasThumbnail ? thumbnail : featuredTrack.imageSrc,
  srcSet: hasThumbnail ? `${thumbnail} 384w, ${featuredTrack.imageSrc} 800w` : "",
};
const latest = editorial.biggBossUpdates[0];
const episodeUrl = id => {
  if (!editorial.biggBossUpdates.some(entry => entry.id === id)) throw new Error(`Unknown episode anchor: ${id}`);
  return `/bigg-boss-20/#${id}`;
};
const artist = { ...links, editor: "https://www.linkedin.com/in/lokeshbagade/",
  photo: "/v2/assets/sony-portrait-1280.jpg",
  photoSource: "https://rollingstoneindia.com/yung-dsa-interview-maaf-kar-yeda-yung/" };
const data = {
  artist, tracks, featured,
  latest: {title: latest.headline, date: latest.date, href: `/bigg-boss-20/#${latest.id}`},
  story: {
    title: "Straight Outta Yerwada — Pune 06 to the Main Stage",
    summary: "Harsh Machare worked at a BPO in Pune. Straight Outta Yerwada (2023) put his neighbourhood on record. When Yeda Yung took off in 2024, he left the BPO to make music full-time.",
    source: artist.photoSource, fachadiInterview: editorial.sources.interview,
  },
  episodes: {firstCaptain: episodeUrl("episode-5"), family: episodeUrl("episode-86"), rap: episodeUrl("episode-87-rap")},
  products: ["y2k-001", "rivet-denim-black"].map(id => {
    const item = catalogue.products.find(product => product.id === id);
    return {title: item.name, image: item.image, source: item.source};
  }),
};
writeFileSync(path.join(output, "catalog.js"), `// Generated from the release, episode and style catalogues.\nexport default ${JSON.stringify(data, null, 2)};\n`);
const escape = value => String(value).replace(/[&<>"']/g, ch => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"}[ch]));
const records = tracks.map(track => {
  const srcset = track.imageWidth === 800 ? ` srcset="${track.imageSrc} 800w, ${track.imageSrc.replace("-800.", "-1600.")} 1600w" sizes="(max-width: 600px) 90vw, 20rem"` : "";
  const image = `<img src="${track.imageSrc}"${srcset} width="${track.imageWidth}" height="${track.imageHeight}" loading="lazy" alt="">`;
  const artwork = track.companion
    ? `<div class="record-insert"><img src="${escape(track.companion.src)}" alt="${escape(track.companion.alt)}" width="680" height="680" loading="lazy">${image}</div>` : image;
  return `<a class="plain-record" href="${escape(track.href)}"><div class="plain-sleeve">${artwork}</div><span>${escape(track.title)}</span><small>${track.year} · Watch on YouTube</small></a>`;
}).join("\n");
const coverCredits = tracks.map(track => `<a href="${escape(track.imageSource)}">${escape(track.title)}</a>`).join(" · ");
const template = readFileSync(path.join(root, "src/home.html"), "utf8");
const origin = "https://yungdsa.com/";
const graph = [
  {"@type":"Person","@id":origin+"#artist",name:"YUNG DSA",alternateName:"Harsh Vijay Machare",jobTitle:"Rapper",
    description:"Yung DSA is a Marathi rapper from Yerwada, Pune.",sameAs:[artist.instagram,artist.youtube,artist.spotify,artist.appleMusic]},
  {"@type":"WebPage","@id":origin+"#webpage",url:origin,name:editorial.homeTitle,description:editorial.homeDescription,
    inLanguage:"en-IN",dateModified:homePage.updated,isPartOf:{"@id":origin+"#website"},about:{"@id":origin+"#artist"}},
  {"@type":"WebSite","@id":origin+"#website",url:origin,name:"Yung DSA Independent Fan Guide",publisher:{"@id":origin+"#creator"}},
  {"@type":"Person","@id":origin+"#creator",name:"Lokesh Bagade",url:artist.editor},
];
const schema = JSON.stringify({"@context":"https://schema.org","@graph":graph}).replaceAll("<","\\u003c");
const link = (href, label) => `<a href="${escape(href)}">${escape(label)}</a>`;
const guideLinks = editorial.guides.map(guide => link(guide.path, guide.label)).join("\n");
const answers = editorial.homeFaq.map(faq => {
  const guide = faq.href ? link(faq.href, faq.hrefLabel || "Read the guide") : "";
  const source = faq.source ? link(editorial.sources[faq.source], faq.sourceLabel || "Read the source") : "";
  return `<details><summary>${escape(faq.question)}</summary><p>${escape(faq.answer)}</p><p>${[guide,source].filter(Boolean).join(" · ")}</p></details>`;
}).join("\n");
const fullCatalogue = releases.map(release =>
  `<li><a href="${escape(ytWatch(release.youtubeId))}"><span>${escape(release.title)}</span> <small>${escape(release.year)}</small></a></li>`
).join("\n");
const reference = `<footer class="guide-reference" id="guides" aria-labelledby="reference-title">
  <h2 id="reference-title">Fan guide</h2>
  <div class="reference-columns">
    <details id="videos"><summary>Full discography <small>(${releases.length})</small></summary>
      <ol class="reference-releases">${fullCatalogue}</ol>
      <a href="${escape(artist.spotify)}">Listen on Spotify</a>
      <button type="button" hidden data-load-player>Load Spotify player</button>
      <template data-player><iframe title="Yung DSA on Spotify" src="${escape(spotifyEmbed)}" width="100%" height="352" allow="encrypted-media; fullscreen; picture-in-picture"></iframe></template>
    </details>
    <details id="fan-questions"><summary>Fan questions</summary><div class="artist-faq-list">${answers}</div></details>
    <details id="directory"><summary>All guides</summary><nav aria-label="Website pages">${guideLinks}</nav></details>
  </div>
  <a class="reference-privacy" href="/style/about/#privacy">Privacy &amp; analytics</a>
</footer>`;
const radioTitle = featured.title;
const preview = latestRelease.preview;
const radioUrl = ytWatch(latestRelease.youtubeId);
const hook = latestRelease.hook;
const guide = latestRelease.guide;
const guideLink = guide ? `<a href="${escape(guide.href)}">${escape(guide.label)}</a>` : "";
const radioGuide = [hook ? `Drop the needle at “${escape(hook.label)}”.` : "", guideLink].filter(Boolean).join(" ");
const radioStore = preview ? `<div class="radio-store"><a href="${escape(preview.store)}"><img src="/v2/assets/itunes-badge.svg" width="112" height="40" loading="lazy" alt="Get ${escape(radioTitle)} on the iTunes Store"></a><small>Preview provided courtesy of iTunes.</small></div>` : "";
const html = template.replace("<!-- RECORDS -->", records).replace("<!-- DECK_ART -->", deckArt)
  .replaceAll("{{HOME_TITLE}}", escape(editorial.homeTitle)).replaceAll("{{HOME_DESCRIPTION}}", escape(editorial.homeDescription))
  .replace("<!-- HOME_SCHEMA -->", () => `<script type="application/ld+json">${schema}</script>`)
  .replace("<!-- HOME_REFERENCE -->", () => reference)
  .replaceAll("{{FEATURED_IMG}}", escape(featured.src)).replaceAll("{{FEATURED_ALT}}", escape(featured.alt))
  .replaceAll("{{FEATURED_SRCSET}}", featured.srcSet ? `srcset="${escape(featured.srcSet)}" sizes="(max-width: 879px) 3.5rem, 9.5rem"` : "")
  .replaceAll("{{RADIO_ID}}", escape(latestRelease.youtubeId)).replaceAll("{{RADIO_TITLE}}", escape(radioTitle))
  .replace("<!-- RADIO_STORE -->", radioStore).replaceAll("{{RADIO_PREVIEW}}", escape(preview?.stream || ""))
  .replaceAll("{{RADIO_SECONDS}}", escape(preview?.seconds || "")).replaceAll("{{RADIO_DETAIL}}", escape(latestRelease.detail))
  .replaceAll("{{RADIO_START}}", escape(preview?.start ?? 0)).replaceAll("{{RADIO_VIDEO_START}}", escape(hook?.videoStart ?? 0))
  .replace("<!-- RADIO_GUIDE -->", radioGuide ? `<p class="radio-context">${radioGuide}</p>` : "")
  .replaceAll("{{RADIO_URL}}", escape(radioUrl)).replaceAll("{{RADIO_HOOK_URL}}", escape(hook ? radioUrl + "&t=" + hook.videoStart + "s" : radioUrl))
  .replaceAll("{{LATEST_URL}}", escape(data.latest.href)).replace("{{LATEST_TITLE}}", escape(data.latest.title))
  .replaceAll("{{LATEST_DATE}}", escape(latest.date)).replaceAll("{{LATEST_DATE_LABEL}}", new Intl.DateTimeFormat("en-IN", {dateStyle:"medium",timeZone:"UTC"}).format(new Date(latest.date + "T12:00:00Z")))
  .replaceAll("{{STORY_TITLE}}", escape(data.story.title)).replaceAll("{{STORY_SUMMARY}}", escape(data.story.summary))
  .replaceAll("{{FACHADI_INTERVIEW}}", escape(data.story.fachadiInterview))
  .replaceAll("{{FIRST_CAPTAIN}}", data.episodes.firstCaptain).replaceAll("{{FAMILY}}", data.episodes.family).replaceAll("{{RAP}}", data.episodes.rap)
  .replaceAll("{{EDITOR}}", artist.editor).replaceAll("{{SPOTIFY}}", artist.spotify).replaceAll("{{YOUTUBE}}", artist.youtubeVideos)
  .replaceAll("{{PHOTO_CREDIT}}", artist.photoSource).replace("<!-- COVER_CREDITS -->", coverCredits);
writeFileSync(path.join(root, "public/index.html"), html);
