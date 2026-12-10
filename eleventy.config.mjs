import fs from "node:fs";
import { EleventyHtmlBasePlugin } from "@11ty/eleventy";
import markdownIt from "markdown-it";
import { imageSize } from "image-size";

// Identifiants d'ancre : mêmes règles que la première notice web, pour que les liens d'aide restent valables.
const slugify = (s) =>
  s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/\s*\(\d\)\s*$/, "")
    .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
const idSection = (chapitre, titre) => `${chapitre}-${slugify(titre)}`.slice(0, chapitre.length + 49).replace(/-+$/, "");

const md = markdownIt({ html: true, linkify: false, typographer: false });
const esc = md.utils.escapeHtml;

/* Titres : ancre automatique « chapitre-titre », ou ancre choisie avec ## Titre {#mon-ancre} */
md.core.ruler.push("ancres", (state) => {
  const chap = state.env?.page?.fileSlug;
  if (!chap) return;
  state.tokens.forEach((t, i) => {
    if (t.type !== "heading_open" || t.tag !== "h2") return;
    const inline = state.tokens[i + 1];
    const fixe = inline.content.match(/\s*\{#([\w-]+)\}\s*$/);
    let id;
    if (fixe) {
      id = fixe[1];
      inline.content = inline.content.replace(fixe[0], "");
      const last = inline.children[inline.children.length - 1];
      last.content = last.content.replace(/\s*\{#[\w-]+\}\s*$/, "");
    } else id = idSection(chap, inline.content);
    t.attrSet("id", id);
    const a = new state.Token("html_inline", "", 0);
    a.content = ` <a class="anchor" href="#${id}" aria-label="Lien vers cette section">#</a>`;
    inline.children.push(a);
  });
});

/* Encadrés : une citation qui commence par **NB** ou **Important** */
md.core.ruler.push("encadres", (state) => {
  const tk = state.tokens;
  for (let i = 0; i < tk.length; i++) {
    if (tk[i].type !== "blockquote_open") continue;
    const m = tk[i + 2]?.type === "inline" && tk[i + 2].content.match(/^\*\*(NB|Important)\s*:?\*\*/);
    if (!m) continue;
    tk[i].tag = "aside";
    tk[i].attrSet("class", m[1] === "NB" ? "note-box nb" : "note-box imp");
    for (let j = i + 1, d = 1; j < tk.length; j++) {
      if (tk[j].type === "blockquote_open") d++;
      if (tk[j].type === "blockquote_close" && --d === 0) { tk[j].tag = "aside"; break; }
    }
  }
});

/* Captures : une image seule dans son paragraphe devient une figure agrandissable */
const taille = (src) => { try { return imageSize(fs.readFileSync("src" + src)); } catch { return null; } };
md.core.ruler.push("captures", (state) => {
  const out = [];
  const tk = state.tokens;
  for (let i = 0; i < tk.length; i++) {
    const inl = tk[i + 1];
    if (tk[i].type === "paragraph_open" && inl?.type === "inline" && inl.children.length === 1 && inl.children[0].type === "image") {
      const img = inl.children[0];
      const src = img.attrGet("src");
      const leg = img.content || "";
      const m = leg.match(/^(Capture [\w.]+)\s*[:\-—]\s*(.*)$/);
      const alt = m ? m[2] : leg;
      const t = taille(src);
      const dim = t ? ` width="${t.width}" height="${t.height}"` : "";
      const h = new state.Token("html_block", "", 0);
      h.content = `<figure class="shot"${t && t.width < 800 ? ` style="max-width:${t.width + 16}px"` : ""}>
<button class="zoom" type="button" aria-label="Agrandir : ${esc(alt)}"><img src="${esc(src)}" alt="${esc(alt)}"${dim} loading="lazy" decoding="async"></button>
<figcaption>${m ? `<b>${esc(m[1])}</b> ` : ""}${esc(alt)}</figcaption>
</figure>\n`;
      out.push(h);
      i += 2;
    } else out.push(tk[i]);
  }
  state.tokens = out;
});

const texte = (html) =>
  html.replace(/<a class="anchor".*?<\/a>/g, "").replace(/<figure[\s\S]*?<\/figure>/g, " ").replace(/<[^>]+>/g, " ")
    .replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();

const sections = (html) =>
  [...html.matchAll(/<h2 id="([^"]+)">([\s\S]*?)<\/h2>/g)].map((m) => ({ id: m[1], titre: texte(m[2]).replace(/\s*\(\d\)$/, "") }));

// Rendu d'un chapitre depuis son texte (pour l'index de recherche, les pages de thématique et la version à imprimer)
const rendu = (c) => md.render(c.page.rawInput || c.rawInput, { page: { fileSlug: c.fileSlug } });

export default function (eleventyConfig) {
  eleventyConfig.addPlugin(EleventyHtmlBasePlugin); // ajoute le préfixe GitHub Pages à tous les liens
  eleventyConfig.setLibrary("md", md);
  eleventyConfig.addPassthroughCopy("src/assets");
  eleventyConfig.addPassthroughCopy("src/fichiers");
  eleventyConfig.addPassthroughCopy("src/admin");

  eleventyConfig.addFilter("sections", sections);
  eleventyConfig.addFilter("rendu", rendu);
  eleventyConfig.addFilter("duTheme", (liste, id) => liste.filter((c) => c.data.theme === id));
  eleventyConfig.addFilter("parId", (liste, id) => liste.find((x) => x.id === id));
  eleventyConfig.addFilter("rang", (liste, url) => liste.findIndex((c) => c.url === url));

  eleventyConfig.addCollection("chapitres", (api) =>
    api.getFilteredByGlob("src/chapitres/*.md").sort((a, b) => (a.data.ordre ?? 999) - (b.data.ordre ?? 999)));

  // Index de recherche : une entrée par chapitre, puis une par section
  eleventyConfig.addFilter("indexRecherche", (chapitres) => {
    const out = [];
    for (const c of chapitres) {
      const bouts = rendu(c).split(/(?=<h2 id=")/);
      for (const b of bouts) {
        const h = b.match(/^<h2 id="([^"]+)">([\s\S]*?)<\/h2>/);
        out.push({
          u: c.url.replace(/^\//, "") + (h ? "#" + h[1] : ""),
          c: c.data.title,
          t: h ? texte(h[2]).replace(/\s*\(\d\)$/, "") : c.data.title,
          x: texte(h ? b.slice(h[0].length) : b),
        });
      }
    }
    return JSON.stringify(out);
  });

  return {
    dir: { input: "src", includes: "_includes", data: "_data", output: "_site" },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
    // Adresse GitHub Pages : https://bicmontpellier.github.io/notice-mbp/
    pathPrefix: process.env.PATH_PREFIX || "/notice-mbp/",
  };
}
