'use strict';
const fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..'),info=require('../src/editorial.json'),pages=require('../data/seo-pages.json');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ext='target="_blank" rel="noopener noreferrer"';
const source=(key,label)=>`<a href="${esc(info.sources[key])}" ${ext}>${label}</a>`;
const heading=(id,title,body)=>`<section id="${id}"><h2>${title}</h2>${body}</section>`;
const editorialDate = new Intl.DateTimeFormat('en-GB', {
 day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
});
const guideLinks=[['/style/hoodies-brand/','Hoodies & brands'],['/bigg-boss-20/','Bigg Boss 20'],['/slang-guide/','Slang & songs'],['/wallpapers/','Fan wallpaper']];
function write(slug,title,description,eyebrow,h1,intro,body,extra=[],actions=''){
 const page = pages.find(entry => entry.path === slug);
 const reviewDate = editorialDate.format(new Date(page.updated + 'T00:00:00Z'));
 const url = 'https://yungdsa.com' + slug;
 const episodeFeed = slug === '/bigg-boss-20/'
  ? '<link rel="alternate" type="application/rss+xml" title="Yung DSA on Bigg Boss 20" href="https://yungdsa.com/bigg-boss-20/feed.xml">'
  : '';
 const crumbs = [{name:'Home', url:'https://yungdsa.com/'}];
 if (slug.startsWith('/style/')) crumbs.push({name:'Style Finder', url:'https://yungdsa.com/style/'});
 crumbs.push({name:page.label, url});
 const schema={'@context':'https://schema.org','@graph':[{'@type':slug==='/wallpapers/'?'CollectionPage':'Article','@id':url+'#article',url,headline:title,description,datePublished:info.publishedAt,dateModified:page.updated,inLanguage:'en-IN',author:{'@type':'Person',name:'Lokesh Bagade',url:'https://www.linkedin.com/in/lokeshbagade/'},isPartOf:{'@id':'https://yungdsa.com/#website'},breadcrumb:{'@id':url+'#breadcrumb'}},{'@type':'BreadcrumbList','@id':url+'#breadcrumb',itemListElement:crumbs.map((c,i)=>({'@type':'ListItem',position:i+1,name:c.name,item:c.url}))},...extra]};
 const html=`<!doctype html><html lang="en-IN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)}</title><meta name="description" content="${esc(description)}"><link rel="canonical" href="${url}">${episodeFeed}<meta property="og:type" content="article"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}"><meta property="og:url" content="${url}"><meta name="twitter:card" content="summary"><link rel="icon" href="/favicon.ico"><link rel="stylesheet" href="/fonts/site.css"><link rel="stylesheet" href="/guides/editorial.css">${slug==='/wallpapers/'?'<link rel="preload" as="font" type="font/woff2" crossorigin href="/v2/assets/league-gothic.woff2"><link rel="preload" as="font" type="font/woff2" crossorigin href="/v2/assets/space-mono.woff2"><link rel="stylesheet" href="/wallpapers/press.css"><script src="/wallpapers/press.js" defer></script>':''}<script src="/guides/static-metrics.js" defer></script><script type="application/ld+json">${JSON.stringify(schema).replace(/</g,'\\u003c')}</script></head><body><a class="skip" href="#main">Skip to content</a><header><a class="brand" href="/">YUNG DSA<span>INDEPENDENT FAN GUIDE</span></a><nav aria-label="Main navigation"><a href="/">Music &amp; artist</a><a href="/style/">Style Finder</a><a href="/slang-guide/">Song meanings</a></nav></header><main id="main"><nav class="breadcrumb" aria-label="Breadcrumb">${crumbs.map((c,i)=>i===crumbs.length-1?`<span aria-current="page">${esc(c.name)}</span>`:`<a href="${new URL(c.url).pathname}">${esc(c.name)}</a><span aria-hidden="true">/</span>`).join('')}</nav><div class="article-hero"><p class="eyebrow">${eyebrow}</p><h1>${h1}</h1><p class="lede">${intro}</p>${actions}<p class="byline">By <a href="https://www.linkedin.com/in/lokeshbagade/" ${ext}>Lokesh Bagade</a> · Reviewed ${reviewDate}</p></div><div class="article-body">${body}</div><aside class="related"><p class="eyebrow">Continue exploring</p><nav aria-label="Related guides">${guideLinks.filter(([p])=>p!==slug).map(([p,t])=>`<a href="${p}">${t} ↗</a>`).join('')}<a href="/style/goggles-sunglasses/">Sunglasses guide ↗</a><a href="/style/baggy-lowers/">Baggy-lowers guide ↗</a></nav></aside></main><footer><p>Independent fan-made guide. Not affiliated with or endorsed by Yung DSA or his team.</p><p>Created by <a href="https://www.linkedin.com/in/lokeshbagade/" ${ext}>Lokesh Bagade</a> · <a href="/style/about/">Sources &amp; disclosures</a> · <a href="/style/about/#privacy">Privacy &amp; analytics</a></p></footer></body></html>`;
 const file=path.join(root,'public',slug,'index.html');fs.mkdirSync(path.dirname(file),{recursive:true});fs.writeFileSync(file,html);
}
write('/style/hoodies-brand/','Does Yung DSA Own a Company or Clothing Brand?','Check what Yung DSA’s own interview and Yeda Yung video credits establish about business ownership, his record label, clothing partners and the Bigg Boss hoodie.','STYLE / COMPANY & CLOTHING','Does Yung DSA own a company or <em>clothing brand?</em>','We could not verify an artist-owned company or clothing label in the sources below. The Yeda Yung credits name two clothing partners and a record label for that release.',
heading('company','What do the Yeda Yung credits say?',`
  <p>The official video credits Yung DSA as the artist, vocalist and lyricist. The other names in the credits describe who worked on this release.</p>
  <div class="table-wrap" role="region" aria-label="Company and release evidence" tabindex="0"><table class="credit-table">
    <caption>Company and clothing evidence reviewed 27 November 2026</caption>
    <thead><tr><th scope="col">Question</th><th scope="col">What we could verify</th><th scope="col">Source</th></tr></thead>
    <tbody>
      <tr><th scope="row">Which company does he own?</th><td>The artist interview and release credits reviewed here identify no business he owns.</td><td>${source('interview','Artist interview')} · ${source('yeda','Release credits')}</td></tr>
      <tr><th scope="row">Which record label released Yeda Yung?</th><td>Gully Gang Records is credited on the 2024 release.</td><td>${source('yeda','Official music video')}</td></tr>
      <tr><th scope="row">Which brands provided clothing?</th><td>Urban Monkey and Bank of Brokes are named as clothing partners for the video.</td><td>${source('yeda','Video clothing credits')}</td></tr>
    </tbody></table></div>
  <p>A video credit applies to that shoot. To identify a particular jacket or hoodie, look for a wardrobe credit from the artist, stylist or brand for that appearance.</p>`)+

heading('bape','Was the Bigg Boss hoodie a BAPE shark hoodie?',`<p>A ${source('hoodieDiscussion','fan discussion on Reddit')} connects a kitchen incident to an expensive hoodie and offers an identification. This remains an unconfirmed outfit lead. We have not independently confirmed the exact episode item, colourway, authenticity or a ₹92,000 valuation.</p><p>BAPE does sell shark full-zip hoodies. Its ${source('bape','official STA Camo product page')} describes a full zip, camouflage pattern and shark motif. That explains the design family; it does not prove the television garment is that product. Different releases, markets, taxes and resale sellers can also produce very different prices.</p>`)+
heading('fit','Choose the silhouette before the logo',`<p>For a similar mood, decide whether you want a clean dark zip hoodie or a graphic camouflage layer. A full-length zip changes how the front hangs when open; a pull-over keeps a more continuous front shape. Check the actual garment measurements rather than buying an extra-large size automatically.</p><ul><li><strong>Chest:</strong> compare a well-fitting hoodie laid flat with the retailer’s measuring method.</li><li><strong>Length:</strong> compare the hem with the rise of your trousers; a very long top can hide the shape of a wide leg.</li><li><strong>Shoulders and sleeves:</strong> a dropped shoulder creates room differently from simply increasing every measurement.</li><li><strong>Fabric:</strong> check composition and lining. Heavy fleece and a lighter knit will feel different in Indian weather.</li></ul><p>Before paying, confirm the exact variant, delivered price, size exchange eligibility and return terms. An unusually low “same as celebrity” listing is not proof of a genuine branded product. This guide does not link to replicas or take payment.</p><p>Finish the silhouette with the <a href="/style/baggy-lowers/">baggy-lowers fit guide</a>, or compare frame widths in the <a href="/style/goggles-sunglasses/">sunglasses guide</a>. The listings show similar styles. <a href="/style/fit-check/">Pair sunglasses and lowers in 06 Fit Check</a> to see the combined price.</p>`));
function writeEpisodeFeed(updates) {
 const guide = 'https://yungdsa.com/bigg-boss-20/';
 const ids = new Set();
 const items = updates.map((update, index) => {
  if (!/^[a-z][a-z0-9-]*$/.test(update.id) || ids.has(update.id) ||
      !/^\d{4}-\d{2}-\d{2}$/.test(update.date) || (index && update.date > updates[index - 1].date) ||
      !update.headline || !update.summary || !update.sources.length) {
   throw new Error('Invalid or out-of-order episode update: ' + update.id);
  }
  ids.add(update.id);
  const link = guide + '#' + update.id;
  return '    <item><title>' + esc(update.headline) + '</title><link>' + esc(link) + '</link>' +
   '<guid isPermaLink="true">' + esc(link) + '</guid><dc:date>' + esc(update.date) +
   '</dc:date><description>' + esc(update.summary) + '</description></item>';
 });
 const xml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/"><channel>',
  '  <title>Yung DSA on Bigg Boss 20</title><link>' + guide + '</link>',
  '  <description>Episode notes and sources from the independent Yung DSA fan guide.</description>',
  '  <language>en-IN</language><atom:link href="' + guide + 'feed.xml" rel="self" type="application/rss+xml"/>',
  ...items, '</channel></rss>', '',
 ].join('\n');
 fs.writeFileSync(path.join(root, 'public/bigg-boss-20/feed.xml'), xml);
}

writeEpisodeFeed(info.biggBossUpdates);

const episodeTimeline = info.biggBossUpdates.map(update => {
 const day = editorialDate.format(new Date(update.date + 'T00:00:00Z'));
 const references = update.sources.map(({label, url}) =>
  `<a href="${esc(url)}" ${ext}>${esc(label)}</a>`
 ).join(' · ');
 return `<li id="${esc(update.id)}"><time datetime="${esc(update.date)}">${day}</time><div><h3>${esc(update.headline)}</h3><p>${esc(update.summary)}</p><p class="small">${references}</p></div></li>`;
}).join('\n');

write('/bigg-boss-20/',
 'Yung DSA in Bigg Boss 20: Family Week, First Captain & Voting',
 'Watch Yung DSA meet his mother Poonam in Episode 86, revisit his first captaincy, and find Bigg Boss 20 voting information from JioHotstar.',
 'BIGG BOSS HINDI / SEASON 20',
 'Yung DSA in <em>Bigg Boss 20</em>',
 'When did Yung DSA become the first captain? Which episode shows his mother visiting the house? Follow the rapper’s season through the episodes and reports below.',
 heading('timeline','Episode timeline',`<ol class="timeline" id="latest">${episodeTimeline}</ol><p><a href="/bigg-boss-20/feed.xml">Follow episode updates (RSS)</a></p>`)+
 heading('voting','Where can I vote for Yung DSA?',`<p>Open <a href="https://www.jiohotstar.com/" ${ext}>JioHotstar</a> and look for the official Bigg Boss Hindi season 20 page. When voting is open, the show displays the eligible contestants, the closing time and any account requirements. Check that Yung DSA appears on that list before trying to vote for him.</p><p>${source('jiostar','JioStar’s season announcement')} identifies JioHotstar as the streaming platform. This guide does not maintain live nomination or eviction status. Fan-poll percentages do not establish an official result.</p>`)+
 heading('profile','Who was Yung DSA before Bigg Boss?',`<p>${source('profile','The Times of India')} identifies him as Harsh Vijay Machare, a rapper from Yerwada, Pune. In his ${source('bpoInterview','Rolling Stone India interview')}, he described working at a BPO before the success of <em>Yeda Yung</em> allowed him to focus on music.</p><p>${source('yeda','The Yeda Yung video')} was published on 13 September 2024, two years before the show. ${source('rade','Rade Rapate')} followed on 6 March 2026. For the rest of the catalogue, explore <a href="/#music">his music</a> or read the <a href="/press-kit.html">artist biography</a>.</p>`)+
 heading('reading','What hoodie did he wear in the house?',`<p>The <a href="/style/hoodies-brand/#bape">hoodie and brand guide</a> traces the BAPE identification to its source and explains which details still need a wardrobe credit. For the Yerwada references in his music, read the <a href="/slang-guide/#pune-06">Pune 06 song guide</a>.</p>`),
 [],
 '<nav class="guide-choices" aria-label="Jump to a topic"><a href="#latest">Latest update</a> · <a href="#episode-5">First captain</a> · <a href="#voting">Official voting information</a></nav>'
);
write('/slang-guide/','Yung DSA Song Meanings: Hood Talk, Yeda Yung & Pune 06','Explore four Yung DSA songs through their Marathi and Pune references, recording credits, release dates and the artist’s own account of Fachadi.','MUSIC / WORDS & CONTEXT','Yung DSA’s <em>song meanings.</em>','Start with the place behind Hood Talk or the Marathi word behind Yeda Yung. Each song has a listening note, the original recording and a link to the artist’s video.',
heading('recordings','The four recordings',`
  <ul>
    <li><a href="#hood-talk">Hood Talk</a> · <time datetime="2026-11-20">20 November 2026</time> · <a href="https://music.apple.com/in/album/hood-talk-single/6834405615" ${ext}>Single with Starboibeatz</a></li>
    <li><a href="#fachadi">Fachadi</a> · <time datetime="2026-07-31">31 July 2026</time> · <a href="https://music.apple.com/in/album/fachadi-single/6792326036" ${ext}>Yung DSA’s single</a></li>
    <li><a href="#rade-rapate">Rade Rapate</a> · <time datetime="2026-03-06">6 March 2026</time> · <a href="https://music.apple.com/in/album/rade-rapate-single/1880597368" ${ext}>Single with Starboibeatz</a></li>
    <li><a href="#yeda-yung">Yeda Yung</a> · <time datetime="2024-09-16">16 September 2024</time> · <a href="https://music.apple.com/in/album/yeda-yung-single/1786045394" ${ext}>Original single with Year Down</a></li>
  </ul>
  <p>Dates above follow the singles on Apple Music. The artist published the <a href="#yeda-yung">Yeda Yung video</a> three days before its streaming release.</p>`)+
heading('hood-talk','What does Hood Talk mean?',`
  <p>Yung DSA uses “hood” for his neighbourhood, Yerwada in Pune. He switches between Hindi, Marathi and local slang. Listen to how he brings the English word <em>hood</em> back to a familiar meeting place, the <a href="#pune-06">chowk</a>.</p>
  <p>The opening chant draws on his childhood, and the song later refers back to <a href="#fachadi">Fachadi</a>. That gives the two tracks a different feel when heard together. Read ${source('hoodTalk','the artist’s comments in The Times of India')} or <a href="https://www.youtube.com/watch?v=D72IGt5CYl4" ${ext}>watch the official Hood Talk lyric video</a>.</p>`)+
heading('pune-06','What do Pune 06 and chowk mean?',`
  <p>“06” comes from the last two digits of Yerwada’s postal code. The number turns up in the <em>Yeda Yung</em> credits as “Yerwada 06” and again in <em>Hood Talk</em>. It is a way of naming the part of Pune he calls home. ${source('yeda','Read the original video credits')}.</p>
  <p>A <em>chowk</em> can be a public square or a road junction. In this song it also means the place where people from the neighbourhood know one another. <a href="https://www.collinsdictionary.com/dictionary/english/chowk" ${ext}>Read the dictionary definition of chowk</a>.</p>`)+
heading('yeda-yung','What does Yeda Yung mean?',`
  <p><em>Yeda</em> is a colloquial form related to the Marathi word <span lang="mr">वेडा</span> (<em>veḍā</em>), which can mean mad or foolish. We read the title as a playful “crazy Yung”, a name the rapper takes for himself. <a href="https://en.wiktionary.org/wiki/%E0%A4%B5%E0%A5%87%E0%A4%A1%E0%A4%BE#Marathi" ${ext}>Read the Marathi dictionary entry</a>.</p>
  <p>The artist’s <a href="${esc(info.sources.yeda)}" ${ext}>original music video</a> went up on <time datetime="2024-09-13">13 September 2024</time>. It credits Yung DSA with the vocals and lyrics, YD Year Down with the music and Gully Gang Records as the label. If you recognise the sitar hook, this is the recording that came before the <a href="https://music.apple.com/in/album/yeda-yung-slowed-reverb-single/1829099072" ${ext}>2025 slowed version</a>.</p>`)+
heading('rade-rapate','Where does Rade Rapate come from?',`
  <p>Yung DSA describes the title as an expression from Marathi street speech. He places the song in Yerwada. Listen to how Starboibeatz sets Maharashtrian instruments against hip-hop drums. That pairing is the artist’s own starting point for the track.</p>
  <p>Official music video · published <time datetime="${esc(info.radeVideoPublishedAt)}">6 March 2026, 6:00 pm IST</time> · produced by Starboibeatz.</p>
  <div class="video"><button type="button" class="btn" data-load-player hidden>Load YouTube player</button><template data-player><iframe src="https://www.youtube-nocookie.com/embed/ZMQBrlntZEM" title="Yung DSA — Rade Rapate official music video" width="960" height="540" loading="lazy" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></template></div>
  <p>${source('rade','Watch the official Rade Rapate video and read the artist’s description')}.</p>`)+
heading('fachadi','What is Fachadi about?',`
  <p>When Yung DSA talked about <em>Fachadi</em>, he described the surprise of finding more support among strangers than among some of the people he grew up with. That shift in trust gives the song its subject. ${source('interview','Read his answer in Indulge')}.</p>
  <p>The <a href="https://www.youtube.com/watch?v=XbG9xca0Qvo" ${ext}>official Fachadi music video</a> credits Cosmo Drop as producer. Hear it alongside <a href="#hood-talk">Hood Talk</a> for the later song’s callback.</p>`),[{'@type':'VideoObject','@id':'https://yungdsa.com/slang-guide/#rade-video',name:'YUNG DSA — RADE RAPATE | Official Music Video',description:'Yung DSA’s official Rade Rapate video, produced by Starboibeatz. The visible guide discusses the artist’s Pune and Yerwada framing.',thumbnailUrl:'https://img.youtube.com/vi/ZMQBrlntZEM/maxresdefault.jpg',uploadDate:info.radeVideoPublishedAt,embedUrl:'https://www.youtube-nocookie.com/embed/ZMQBrlntZEM',url:info.sources.rade}]);
const wallpaperFile = '/wallpapers/assets/pune-06-fan-wallpaper.png';
const wallpaperName = path.posix.basename(wallpaperFile);
const press = `<section id="make" aria-labelledby="make-title">
  <p data-static>Save the original Pune 06 wallpaper below. With JavaScript enabled you can also personalise a vinyl design on this device.</p>
  <div data-composer hidden>
    <figure class="print-sample"><canvas role="img" width="540" height="1200">A typographic Yung DSA record with a Pune 06 centre label.</canvas></figure>
    <div>
      <p class="eyebrow">Pune 06 / Edit 002</p><h2 id="make-title">Make a vinyl wallpaper</h2>
      <fieldset><legend>Record label</legend>
        <label><input type="radio" name="ink" value="gold" checked><span>Gold</span></label>
        <label><input type="radio" name="ink" value="red"><span>Red</span></label>
        <label><input type="radio" name="ink" value="ice"><span>Ice</span></label>
      </fieldset>
      <fieldset><legend>Screen shape</legend>
        <label><input type="radio" name="format" value="tall" checked><span>Tall · 9:20</span></label>
        <label><input type="radio" name="format" value="classic"><span>Classic · 9:16</span></label>
      </fieldset>
      <label class="caption-label" for="print-label">Your line (optional)</label>
      <input id="print-label" type="text" maxlength="22" autocomplete="off" spellcheck="false" placeholder="Yerwada" aria-describedby="print-note">
      <small id="print-note">Up to 22 characters. Your text stays on this device.</small>
      <button type="button" data-save disabled>Save PNG · <output></output></button>
      <p role="status"></p>
      <div data-after-save hidden>
        <button type="button" data-copy-maker>Copy maker link</button>
        <a href="/style/looks/">Explore the looks</a>
      </div>
    </div>
  </div>
</section>`;
const wallpaperChoices = `<nav class="wallpaper-choices" aria-label="Artist photos and wallpaper">
  <a href="#make"><strong>Make a vinyl wallpaper</strong><span>Choose your colour, screen shape and text.</span></a>
  <a href="/style/#orbit" data-wallpaper-choice="artist-photos"><strong>View sourced artist photos <span aria-hidden="true">↗</span></strong><span>Portraits from Indulge, Indiatimes and District.</span></a>
  <a href="${wallpaperFile}" download="${wallpaperName}" data-wallpaper-choice="download-artwork"><strong>Download the fan wallpaper <span aria-hidden="true">↓</span></strong><span>Original Pune 06 typography · PNG · 941 × 1672 pixels</span></a>
</nav>`;
write('/wallpapers/','Yung DSA Photos & Free Pune 06 Fan Wallpaper','Make a free Yung DSA phone wallpaper with your own text, download the original Pune 06 fan art or browse credited artist photos.','PHOTOGRAPHY & FAN ART','Yung DSA photos &amp; <em>fan wallpaper.</em>','Design a Pune 06 lock screen, browse credited artist photos or download the original fan wallpaper.',
press+`<section class="wallpaper-layout"><img src="/wallpapers/assets/pune-06-fan-wallpaper.png" alt="Original black, cream and red Yung DSA Pune 06 typography wallpaper with a fan-made label" width="941" height="1672" loading="lazy"><div><p class="eyebrow">PUNE 06 / EDIT 001</p><h2>Type. Texture.<br>A red accent.</h2><p>A dark background leaves room for your lock-screen clock. Cream lettering and the number 06 provide the focal point, with a single curved red accent.</p><p><strong>PNG · 941 × 1672 pixels</strong><br>Portrait format. This file is not a native 4K image.</p><a class="download" href="${wallpaperFile}" download="${wallpaperName}" data-wallpaper-choice="download-artwork">Download wallpaper ↓</a><p class="small">Original artwork generated with AI and selected for this independent fan project. No official affiliation or artist endorsement.</p></div></section>`+
heading('use','Set it as your wallpaper',`<ol><li>Open the download and save the PNG to your device.</li><li>Choose the image in your phone’s wallpaper settings.</li><li>Adjust the crop so the central lettering and fan-made credit stay visible.</li><li>Preview your clock and notification placement before applying it.</li></ol><p>Phone screen ratios differ, so some cropping may be needed. If a mobile browser opens the image instead of downloading it, use its save-image option. No login, payment or email address is required.</p>`)+
heading('photos','Photo sources and artwork credit',`<p>The <a href="/style/#orbit" data-wallpaper-choice="artist-photos">portrait gallery</a> includes links to the original publishers. You can also see ${source('interview','the Indulge interview and its portrait')} or visit <a href="https://www.instagram.com/yung_dsa/" ${ext}>Yung DSA’s Instagram</a>. Photo permissions come from the photographer or publisher.</p><p>The typography wallpaper is available for personal device backgrounds. For the story behind the number, read <a href="/slang-guide/#pune-06">what Pune 06 means</a>.</p>`), [], wallpaperChoices);
console.log('Generated four source-linked editorial guides.');
