// Snapshot the live WordPress blog into this project.
//
//   node scripts/import-blog.mjs
//
// Writes src/content/blog-posts.json and downloads each post's featured image
// (and any inline images) into public/images/blog. Re-run it after new posts
// go up on the live site, then check the diff.
//
// The post HTML is rebuilt from an allow-list (p, h2–h4, lists, strong, em,
// links, blockquote, img, video, br): editor leftovers such as ChatGPT wrappers,
// data-* attributes, spans and styles are dropped, and links to the old site
// point at the new pages where they exist.

import { mkdir, writeFile, access } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const WP = "https://www.altern8training.com.au";
const API = `${WP}/wp-json/wp/v2`;
const UA = { "User-Agent": "Mozilla/5.0 (compatible; altern8-site-import)" };
const OUT_JSON = path.join(ROOT, "src/content/blog-posts.json");
const IMG_DIR = path.join(ROOT, "public/images/blog");

const BLOG = 21;
const FREE_RECIPES = 22;
// Articles filed under Free Recipes on the live site. They're shown in the blog.
const ARTICLES_IN_RECIPES = new Set([
  "personal-coaching-that-delivers-real-fitness-results",
  "why-north-shore-sydney-loves-personal-trainers",
  "altern8-training-the-best-outdoor-fitness-center-in-north-shore-sydney",
]);
// Recipes rebuilt in src/lib/recipes.ts (links to them stay on this site).
const RECIPE_SLUGS = new Set([
  "prosciutto-wrapped-salmon-skewers",
  "ratatouille-with-baked-eggs",
  "seafood-salad-with-avocado",
  "shakshuka",
  "keto-beef-ramen",
  "low-carb-gumbalaya",
  "garlic-mushroom-chicken-thighs",
]);
// Old-site pages that exist in the revamp.
const PAGE_MAP = {
  "/": "/",
  "/contact/": "/contact",
  "/our-story/": "/our-story",
  "/our-team/": "/our-team",
  "/blog/": "/category/blog",
  "/category/blog/": "/category/blog",
  "/category/free-recipes/": "/category/free-recipes",
  "/schedule/": "/timetable",
  "/scheduleandservices": "/timetable",
  "/scheduleandservices/": "/timetable",
  "/intro-to-training-program/": "/intro-to-training-programs",
  "/intro-to-training-programs/": "/intro-to-training-programs",
  "/store/": "/store",
  "/reviews/": "/reviews",
  "/faq/": "/faqs",
  "/faqs/": "/faqs",
};

async function getJson(url) {
  const res = await fetch(url, { headers: UA });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return res.json();
}

async function allPosts(category) {
  const out = [];
  for (let page = 1; ; page++) {
    const fields = "id,slug,date,modified,title,excerpt,content,categories,featured_media";
    const res = await fetch(
      `${API}/posts?categories=${category}&per_page=100&page=${page}&_fields=${fields}`,
      { headers: UA },
    );
    if (!res.ok) throw new Error(`${res.status} posts page ${page}`);
    out.push(...(await res.json()));
    if (page >= Number(res.headers.get("x-wp-totalpages") ?? 1)) return out;
  }
}

// ---------- text ----------

const NAMED = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", hellip: "…", ndash: "–", mdash: "—", rsquo: "’", lsquo: "‘", rdquo: "”", ldquo: "“" };
const decode = (s) =>
  s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e) => {
    if (e[0] === "#") {
      const n = e[1].toLowerCase() === "x" ? parseInt(e.slice(2), 16) : Number(e.slice(1));
      return n === 160 ? " " : String.fromCodePoint(n);
    }
    return NAMED[e.toLowerCase()] ?? m;
  });
// Inline tags vanish; block tags become a space.
const stripTags = (s) =>
  s.replace(/<\/?(strong|b|em|i|u|a|span)\b[^>]*>/gi, "").replace(/<[^>]*>/g, " ");
const squash = (s) => s.replace(/\s+/g, " ").replace(/\s+([,.;:!?])/g, "$1").trim();
const plain = (html) => squash(decode(stripTags(html)));
const escAttr = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

// ---------- links ----------

function rewriteHref(raw, blogSlugs) {
  let href = decode(raw).trim();
  if (/^0?450[-\s]?909[-\s]?388$/.test(href) || /\/0450-909-388$/.test(href)) return "tel:+61450909388";
  if (/^(mailto|tel):/i.test(href)) return href;
  let url;
  try {
    url = new URL(href, WP);
  } catch {
    return null;
  }
  if (!/^https?:$/.test(url.protocol)) return null;
  for (const k of [...url.searchParams.keys()]) if (k.startsWith("utm_")) url.searchParams.delete(k);
  if (/(^|\.)altern8training\.com\.au$/.test(url.hostname) && !url.pathname.startsWith("/wp-content/")) {
    const p = url.pathname;
    if (PAGE_MAP[p]) return PAGE_MAP[p] + url.hash;
    const slug = p.replace(/^\/|\/$/g, "");
    if (blogSlugs.has(slug) || RECIPE_SLUGS.has(slug)) return `/${slug}${url.hash}`;
    url.protocol = "https:";
    url.hostname = "www.altern8training.com.au";
  }
  return url.toString();
}

// ---------- images ----------

const images = new Map(); // remote url -> { src, width, height }

async function download(remote, width, height) {
  if (images.has(remote)) return images.get(remote);
  const name = decodeURIComponent(new URL(remote).pathname.split("/").pop()).replace(/[^\w.-]+/g, "-");
  const file = path.join(IMG_DIR, name);
  try {
    await access(file);
  } catch {
    const res = await fetch(remote, { headers: UA });
    if (!res.ok) throw new Error(`${res.status} ${remote}`);
    await writeFile(file, Buffer.from(await res.arrayBuffer()));
  }
  const img = { src: `/images/blog/${name}`, width, height };
  images.set(remote, img);
  return img;
}

// Largest candidate in a srcset, else src.
function bestSrc(attrs) {
  const set = attrs.match(/srcset="([^"]+)"/)?.[1];
  if (set) {
    const best = set
      .split(",")
      .map((c) => c.trim().split(/\s+/))
      .map(([u, w]) => ({ u, w: parseInt(w) || 0 }))
      .sort((a, b) => b.w - a.w)[0];
    if (best) return { url: best.u, width: best.w };
  }
  return { url: attrs.match(/src="([^"]+)"/)?.[1], width: 0 };
}

// ---------- HTML clean-up ----------

const KEEP = { p: "p", h1: "h2", h2: "h2", h3: "h3", h4: "h4", h5: "h4", h6: "h4", ul: "ul", ol: "ol", li: "li", strong: "strong", b: "strong", em: "em", i: "em", blockquote: "blockquote", a: "a" };
const DROP_WITH_CONTENT = new Set(["script", "style", "audio", "iframe", "svg", "button", "form", "noscript"]);

// Same photo regardless of size suffix: "Coach-300x199.png" = "Coach.png".
const photoStem = (url) =>
  decodeURIComponent(new URL(url, WP).pathname.split("/").pop())
    .replace(/\.[a-z0-9]+$/i, "")
    .replace(/-(\d+x\d+|scaled)$/i, "")
    .toLowerCase();

async function clean(html, title, blogSlugs, featuredUrl) {
  const out = [];
  const tokens = html.match(/<!--[\s\S]*?-->|<\/?[a-zA-Z][a-zA-Z0-9]*\b[^>]*>|[^<]+|</g) ?? [];
  let skipping = null;
  let depth = 0;
  let pendingVideo = null;
  for (const tok of tokens) {
    if (tok.startsWith("<!--")) continue;
    const m = tok.match(/^<(\/?)([a-zA-Z][a-zA-Z0-9]*)\b([^>]*)>$/);
    if (!m) {
      if (!skipping) out.push(tok === "<" ? "&lt;" : tok);
      continue;
    }
    const [, close, rawName, attrs] = m;
    const name = rawName.toLowerCase();
    if (skipping) {
      if (pendingVideo && name === "source") {
        const src = attrs.match(/src="([^"]+)"/)?.[1];
        if (src) {
          const url = new URL(decode(src), WP);
          url.search = "";
          const { w, h } = pendingVideo;
          out.push(
            `<video controls preload="metadata" playsinline src="${escAttr(url.toString())}"${w && h ? ` width="${w}" height="${h}"` : ""}></video>`,
          );
          pendingVideo = null;
        }
      }
      if (name === skipping) depth += close ? -1 : 1;
      if (depth === 0) skipping = null;
      continue;
    }
    if (DROP_WITH_CONTENT.has(name)) {
      if (!close && !attrs.trim().endsWith("/")) {
        skipping = name;
        depth = 1;
      }
      continue;
    }
    // Videos stay on the live site (they're large): a plain player, no autoplay.
    // Its <source> and fallback link are skipped.
    if (name === "video") {
      if (close) continue;
      const w = Number(attrs.match(/width="(\d+)"/)?.[1]) || 0;
      const h = Number(attrs.match(/height="(\d+)"/)?.[1]) || 0;
      pendingVideo = { w, h };
      skipping = "video";
      depth = 1;
      continue;
    }
    if (name === "br") {
      out.push("<br>");
      continue;
    }
    if (name === "img") {
      const { url, width } = bestSrc(attrs);
      if (!url) continue;
      // The hero already shows the featured photo.
      if (featuredUrl && photoStem(url) === photoStem(featuredUrl)) continue;
      const w = Number(attrs.match(/width="(\d+)"/)?.[1]) || 0;
      const h = Number(attrs.match(/height="(\d+)"/)?.[1]) || 0;
      const W = width || w;
      const H = w && h && W ? Math.round((W * h) / w) : h;
      const img = await download(new URL(url, WP).toString(), W, H);
      const alt = decode(attrs.match(/alt="([^"]*)"/)?.[1] ?? "");
      out.push(
        `<img src="${img.src}" alt="${escAttr(alt)}"${W && H ? ` width="${W}" height="${H}"` : ""} loading="lazy" decoding="async">`,
      );
      continue;
    }
    const tag = KEEP[name];
    if (!tag) continue; // unwrap: keep the children, drop the tag
    if (close) {
      out.push(`</${tag}>`);
      continue;
    }
    if (tag === "a") {
      const href = rewriteHref(attrs.match(/href="([^"]*)"/)?.[1] ?? "", blogSlugs);
      if (!href) {
        out.push("<a>");
        continue;
      }
      const external = /^https?:/.test(href) && !href.startsWith(WP);
      out.push(
        `<a href="${escAttr(href)}"${external ? ' target="_blank" rel="noopener noreferrer"' : ""}>`,
      );
      continue;
    }
    if (tag === "ol") {
      const start = Number(attrs.match(/start="(\d+)"/)?.[1]);
      out.push(start > 1 ? `<ol start="${start}">` : "<ol>");
      continue;
    }
    out.push(`<${tag}>`);
  }
  let s = out.join("");
  // Links that lost their href.
  s = s.replace(/<a>([\s\S]*?)<\/a>/g, "$1");
  // Empty blocks and stray breaks.
  for (let i = 0; i < 3; i++) {
    s = s
      .replace(/<(p|h2|h3|h4|li|strong|em|blockquote)>(\s|&nbsp;|&#160;| |<br>)*<\/\1>/g, "")
      .replace(/<(ul|ol)>\s*<\/\1>/g, "")
      .replace(/(<br>\s*)+(<\/(p|li|h2|h3|h4)>)/g, "$2")
      .replace(/(<(p|li|h2|h3|h4)>)\s*(<br>\s*)+/g, "$1");
  }
  // Hard-wrapped lines pasted from a PDF: a lone <br> inside running text.
  s = s.replace(/([a-z,;])<br>\s*\n?([a-z])/g, "$1 $2");
  // A leading heading that repeats the title.
  const first = s.match(/^\s*<(h2|h3)>([\s\S]*?)<\/\1>/);
  if (first && plain(first[2]).toLowerCase() === plain(title).toLowerCase()) s = s.slice(first[0].length);
  return s.replace(/\n{2,}/g, "\n").trim();
}

// First full sentence of the first real paragraph.
function excerptFrom(html) {
  for (const m of html.matchAll(/<p>([\s\S]*?)<\/p>/g)) {
    const text = plain(m[1]);
    if (text.split(" ").length < 8) continue;
    const sentence = text.match(/^.*?[.!?](?=\s|$)/)?.[0] ?? text;
    return sentence.length >= 50 ? sentence : (text.match(/^.*?[.!?](?=\s|$).*?[.!?](?=\s|$)/)?.[0] ?? text);
  }
  return "";
}

// ---------- run ----------

await mkdir(IMG_DIR, { recursive: true });
await mkdir(path.dirname(OUT_JSON), { recursive: true });

const [blog, recipes] = await Promise.all([allPosts(BLOG), allPosts(FREE_RECIPES)]);
const byId = new Map();
for (const p of blog) if (!p.categories.includes(FREE_RECIPES) || ARTICLES_IN_RECIPES.has(p.slug)) byId.set(p.id, p);
for (const p of recipes) if (ARTICLES_IN_RECIPES.has(p.slug)) byId.set(p.id, p);
const posts = [...byId.values()].sort((a, b) => b.date.localeCompare(a.date));
const blogSlugs = new Set(posts.map((p) => p.slug));

const mediaIds = [...new Set(posts.map((p) => p.featured_media).filter(Boolean))];
const media = new Map();
for (let i = 0; i < mediaIds.length; i += 100) {
  const ids = mediaIds.slice(i, i + 100).join(",");
  for (const m of await getJson(`${API}/media?include=${ids}&per_page=100&_fields=id,source_url,media_details,alt_text`))
    media.set(m.id, m);
}

const out = [];
for (const p of posts) {
  const title = plain(p.title.rendered);
  const m = media.get(p.featured_media);
  const html = await clean(p.content.rendered, title, blogSlugs, m?.source_url);
  const image = m
    ? await download(m.source_url, m.media_details?.width ?? 0, m.media_details?.height ?? 0)
    : undefined;
  const words = plain(html).split(" ").filter(Boolean).length;
  out.push({
    slug: p.slug,
    title,
    date: p.date.slice(0, 10),
    modified: p.modified.slice(0, 10),
    excerpt: excerptFrom(html),
    ...(image ? { image } : {}),
    minutes: Math.max(1, Math.round(words / 200)),
    html,
  });
  console.log(`${p.date.slice(0, 10)}  ${image ? "img" : "---"}  ${p.slug}`);
}

await writeFile(OUT_JSON, JSON.stringify(out, null, 2) + "\n");
console.log(`\n${out.length} posts -> ${path.relative(ROOT, OUT_JSON)}, ${images.size} images -> public/images/blog`);
