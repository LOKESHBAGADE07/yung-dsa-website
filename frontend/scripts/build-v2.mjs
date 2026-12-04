import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { links, releases } from "../src/content.js";

const root = fileURLToPath(new URL("../", import.meta.url));
const output = path.join(root, "public/v2");
const readData = name => JSON.parse(readFileSync(path.join(root, name), "utf8"));
const editorial = readData("src/editorial.json");
const catalogue = readData("data/style-catalog.json");
const titles = ["Hood Talk", "Fachadi", "Rade Rapate", "Yeda Yung", "Modus Operandi", "Goni Mein Paisa"];
const tracks = titles.map(title => {
  const record = releases.find(item => item.title === title.toUpperCase());
  if (!record) throw new Error(`Missing release in the catalogue: ${title}`);
  const slug = title.toLowerCase().replaceAll(" ", "-");
  return {title, stat: `${record.year} · ${record.note}`, year: record.year,
    imageSrc: `/v2/assets/${slug}.webp`, imageAlt: `${title} — official video artwork`,
    href: `https://www.youtube.com/watch?v=${record.youtubeId}`};
});
const latest = editorial.biggBossUpdates[0];
const artist = { ...links, editor: "https://www.linkedin.com/in/lokeshbagade/",
  photo: "/media/press-portrait-rolling-stone.jpg",
  photoSource: "https://rollingstoneindia.com/yung-dsa-interview-maaf-kar-yeda-yung/" };
const data = {
  artist, tracks,
  latest: {title: latest.headline, date: latest.date, href: `/bigg-boss-20/#${latest.id}`},
  storySource: editorial.sources.bpoInterview,
  products: ["y2k-001", "rivet-denim-black"].map(id => {
    const item = catalogue.products.find(product => product.id === id);
    return {title: item.name, image: item.image, source: item.source};
  }),
};
writeFileSync(path.join(output, "catalog.js"), `// Generated from the release, episode and style catalogues.\nexport default ${JSON.stringify(data, null, 2)};\n`);
const escape = value => String(value).replace(/[&<>"']/g, ch => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"}[ch]));
const records = tracks.map(track => `<a class="plain-record" href="${escape(track.href)}"><img src="${track.imageSrc}" width="480" height="270" loading="lazy" alt=""><span>${escape(track.title)}</span><small>${track.year} · Watch on YouTube</small></a>`).join("\n");
const template = readFileSync(path.join(root, "src/v2-preview.html"), "utf8");
const html = template.replace("<!-- RECORDS -->", records)
  .replaceAll("{{LATEST_URL}}", escape(data.latest.href)).replace("{{LATEST_TITLE}}", escape(data.latest.title))
  .replaceAll("{{EDITOR}}", artist.editor).replaceAll("{{SPOTIFY}}", artist.spotify)
  .replaceAll("{{PHOTO_CREDIT}}", artist.photoSource);
writeFileSync(path.join(output, "index.html"), html);
