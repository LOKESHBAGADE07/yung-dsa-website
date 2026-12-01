(function buildSeo(){
"use strict";
const fs=require("node:fs"),path=require("node:path");
const root=path.resolve(__dirname,".."),pages=require("../data/seo-pages.json");
const escape=value=>String(value).replace(/&/g,"&amp;").replace(/</g,"&lt;");
const origin="https://yungdsa.com";
const defaultCard={name:"fan-guide", alt:"Yung DSA independent fan guide. Yerwada, Pune 06. A record in red and black."};
const shareCards={
 "/bigg-boss-20/":{name:"bigg-boss-20", alt:"Bigg Boss 20. Yung DSA episode guide. Red signal lines on a dark background."},
 "/style/fit-check/":{name:"fit-check", alt:"06 Fit Check. Sunglasses and lowers. Green frames on a dark background."}
};

// The page builders run first. Preserve each page's own social copy while giving
// crawlers one complete, first-party preview in the initial HTML.
function sharePreview(html, page){
 const end=html.indexOf("</head>");
 if(end<0)throw new Error("Missing head: "+page.path);
 const metadata=new Map();
 const head=html.slice(0,end).replace(/<meta\b[^>]*>/gi,tag=>{
  const key=tag.match(/\b(?:property|name)="([^"]+)"/i)?.[1];
  if(!key)return tag;
  metadata.set(key,tag.match(/\bcontent="([^"]*)"/i)?.[1]);
  return /^(?:og:(?:type|site_name|title|description|url|image(?::[\w_]+)?)|twitter:(?:card|title|description|image(?::alt)?))$/.test(key)?"":tag;
 });
 const title=metadata.get("og:title")||head.match(/<title>([^<]+)<\/title>/i)?.[1];
 const description=metadata.get("og:description")||metadata.get("description");
 if(!title||!description)throw new Error("Missing social copy: "+page.path);
 const card=shareCards[page.path]||defaultCard;
 const image=origin+"/media/share/"+card.name+".png";
 const fields={
  "og:type":metadata.get("og:type")||"article", "og:site_name":"Yung DSA Independent Fan Guide",
  "og:title":title, "og:description":description, "og:url":origin+page.path,
  "og:image":image, "og:image:type":"image/png", "og:image:width":"1200", "og:image:height":"630", "og:image:alt":card.alt,
  "twitter:card":"summary_large_image", "twitter:title":metadata.get("twitter:title")||title,
  "twitter:description":metadata.get("twitter:description")||description, "twitter:image":image, "twitter:image:alt":card.alt
 };
 const tags=Object.entries(fields).map(([key,value])=>
  '<meta '+(key.startsWith("og:")?'property':'name')+'="'+key+'" content="'+value.replace(/"/g,"&quot;")+'">'
 ).join("");
 const canonical=/<link\b[^>]*\brel="canonical"[^>]*>/i;
 if(!canonical.test(head))throw new Error("Missing canonical link: "+page.path);
 return head.replace(canonical,link=>link+tags)+html.slice(end);
}

const urls=new Set();
for(const p of pages){
 if(urls.has(p.path)||!p.path.startsWith("/")||!fs.existsSync(path.join(root,"public",p.file)))throw new Error("Invalid sitemap entry: "+p.path);
 if(!/^\d{4}-\d{2}-\d{2}$/.test(p.updated))throw new Error("Explicit editorial date required: "+p.path);
 urls.add(p.path);
 const file=path.join(root,"public",p.file),html=fs.readFileSync(file,"utf8");
 const updated=sharePreview(html,p);
 if(updated!==html)fs.writeFileSync(file,updated);
}
const xml='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+pages.map(p=>'  <url><loc>'+escape("https://yungdsa.com"+p.path)+'</loc><lastmod>'+p.updated+'</lastmod></url>').join("\n")+"\n</urlset>\n";
fs.writeFileSync(path.join(root,"public/sitemap.xml"),xml);
console.log("Generated sitemap with "+pages.length+" canonical pages; dates are editorial, not build timestamps.");
})();
