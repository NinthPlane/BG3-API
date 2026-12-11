import Markdown from "https://cdn.jsdelivr.net/npm/markdown-it@15.0.3/+esm"
import Highlight from 'https://cdn.jsdelivr.net/npm/highlight.js@11.12.0/+esm'

// Osiris docs SPA: fetch a page's .md on demand, render with markdown-it, then
// post-process the HTML — signature banner, syntax highlighting (per-page lang
// via HLJS_LANGS), cross-reference links, relative-.md/wiki-redlink → #slug
// internalization, external links → new tab.

let PAGES = Object.create(null)   // slug -> { title, path }
// Cross-ref maps keyed lang -> category -> bare name -> slug (slug segment 0 =
// lang, segment -2 = category), so refs never cross languages, and the viewed
// page's own category wins over same-named entries in other categories.
const FUNC_MAPS = Object.create(null)
const TYPE_MAPS = Object.create(null)
const MD = new Markdown()

// Per-page highlight language: "<lang>/<category>" key wins over "<lang>";
// unknown langs fall back to osiris.
const HLJS_LANGS = {
  osiris: "osiris",
  thoth: "khonsu",
  "thoth/boost": "stats",
  "thoth/functor": "stats",
  "thoth/types": "stats",
}

const tree = document.getElementById("tree");
const search = document.getElementById("search");
const content = document.getElementById("content");

// Register Osiris
Highlight.registerLanguage("osiris", function () {
  const keywords = {
      keyword: ["IF", "IFF", "PROC", "QRY", "AND", "NOT", "THEN", "INIT", "KB"],
  }
  return {
    name: "osiris",
    keywords,
    contains: [
      Highlight.C_LINE_COMMENT_MODE,
      Highlight.C_BLOCK_COMMENT_MODE,
      Highlight.QUOTE_STRING_MODE,
      Highlight.NUMBER_MODE,
      {
        className: 'guid',
        match: /\b[\w\d_]+_[\w\d]{8}-[\w\d]{4}-[\w\d]{4}-[\w\d]{4}-[\w\d]{12}\b/,
      },
      { className: "variable", match: /\b_[\w\d_]+\b/ },
      { className: "function", match: /\b\w[\w\d_]*(?=\()/ },
      { scope: "type", className: "type", match: /\b[A-Z]+\b/, keywords },
    ],
  };
});

// Register Khonsu (lua)
// Handles definitions and examples.
Highlight.registerLanguage("khonsu", function () {
  var lua = Highlight.getLanguage("lua");
  return Object.assign({}, lua, {
    contains: lua.contains.concat([
      { className: "function_invoke", match: /\b\w[\w\d_]*(?=\()/ },
      // Types precede parameters for definitions. For example:
      // khonsu function Name(type name, [type name])
      { className: "type", match: /(?:(?<=\()|(?<=\[)|(?<=, ))[A-Z][A-Za-z0-9_]*/ },
    ]),
  });
})

// Register Stats (not lua)
// Handles definitions (Thoth/{Boost,Functor,Types})
Highlight.registerLanguage("stats", function () {
  return {
    name: "stats",
    keywords: { keyword: ["boost", "functor", "enum"] },
    contains: [
      { className: "function", match: /\b[A-Za-z_][\w]*(?=\()/ },
      { className: "type", match: /(?:(?<=\()|(?<=\[)|(?<=, ))[A-Z][A-Za-z0-9_]*/ },
    ],
  };
})

function addCrossReferences(spans, map) {
  for (var i = 0; i < spans.length; i++) {
    var span = spans[i];
    var slug = map[span.textContent.toLowerCase()];
    if (!slug) continue;
    var text = span.textContent;
    var a = document.createElement("a");
    a.href = "#" + slug;
    a.dataset.key = slug;
    a.textContent = text;
    span.textContent = "";
    span.appendChild(a);
  }
}

// Engine-builtin first-string-arg → norbyte search (one row per builtin; the
// first string literal after `(` becomes the link, bailing on , ) ; first).
var STRING_ARG_LINKS = [
  { fn: "conditionerror", type: "errordescription" },
  { fn: "spellid", type: "spell" },
  { fn: "isspellchildorvariantfromcontext", type: "spell" },
  { fn: "tagged", type: "tag" },
  { fn: "hasstatus", type: "status" },
  { fn: "getstatusduration", type: "status" },
  { fn: "haspassive", type: "passive" },
  { fn: "checkrulesetmodifier", type: "passive" },
];

function linkStringArgCalls(el) {
  var kids = el.childNodes;
  for (var i = 0; i < kids.length; i++) {
    var n = kids[i];
    if (n.nodeType !== 1 || !n.classList) continue;
    if (!n.classList.contains("hljs-function") &&
        !n.classList.contains("hljs-function_invoke")) continue;
    var lc = n.textContent.toLowerCase();
    for (var s = 0; s < STRING_ARG_LINKS.length; s++) {
      const link = STRING_ARG_LINKS[s]
      if (lc !== link.fn) continue;
      var seenOpen = false;
      for (var j = i + 1; j < kids.length; j++) {
        var t = kids[j];
        if (t.nodeType === 3) {
          var txt = t.textContent;
          if (txt.indexOf("(") !== -1) seenOpen = true;
          if (seenOpen && /[),;]/.test(txt)) break;
        } else if (t.nodeType === 1 && t.classList && t.classList.contains("hljs-string")) {
          var a = document.createElement("a");
          a.href = `https://bg3.norbyte.dev/search?q=type%3A${link.type}+name%3A${encodeURIComponent(t.textContent.replace(/^["']|["']$/g, ""))}`
          a.target = "_blank";
          a.rel = "noopener noreferrer";
          a.textContent = t.textContent;
          t.textContent = "";
          t.appendChild(a);
          break;
        }
      }
      break; // one link per call (first string arg)
    }
  }
}

// Function-name spans to cross-reference.
var FUNCTION_SELECTOR = "span.hljs-function, span.hljs-function_invoke";

// Bare UUIDs in khonsu strings → norbyte uuid search. The capturing split
// regex interleaves [text, uuid, text, …] for re-emission.
var UUID_SPLIT_RE =
  /([\da-fA-F]{8}-[\da-fA-F]{4}-[\da-fA-F]{4}-[\da-fA-F]{4}-[\da-fA-F]{12})/;
function linkUuidStrings(el) {
  var spans = el.querySelectorAll("span.hljs-string");
  for (var i = 0; i < spans.length; i++) {
    var span = spans[i];
    var parts = span.textContent.split(UUID_SPLIT_RE);
    if (parts.length === 1) continue;
    span.textContent = "";
    for (var p = 0; p < parts.length; p++) {
      if (UUID_SPLIT_RE.test(parts[p])) {
        var a = document.createElement("a");
        a.href = "https://bg3.norbyte.dev/search?q=uuid%3A" + parts[p];
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.textContent = parts[p];
        span.appendChild(a);
      } else if (parts[p] !== "") {
        span.appendChild(document.createTextNode(parts[p]));
      }
    }
  }
}

function highlightCode(container, funcMap, typeMap, hljsLang) {
  var blocks = container.querySelectorAll("pre > code, .defn > code");
  for (var i = 0; i < blocks.length; i++) {
    var el = blocks[i];
    el.className = "language-" + hljsLang;
    try {
      Highlight.highlightElement(el);
    } catch (e) {
      /* leave unhighlighted */
    }
    addCrossReferences(el.querySelectorAll(FUNCTION_SELECTOR), funcMap);
    addCrossReferences(el.querySelectorAll("span.hljs-type"), typeMap);
    linkStringArgCalls(el);
    if (hljsLang === "khonsu") linkUuidStrings(el);
  }
}

// Banner: <p><code>…</code></p> → <div class="defn">. [^<]* (no DOTALL) keeps
// the match from spanning paragraphs up to a later </code></p>.
function applyBanners(html) {
  return html.replace(
    /<p><code>([^<]*)<\/code><\/p>/g,
    '<div class="defn"><code>$1</code></div>'
  );
}

function internalizeLinks(html, baseCat) {
  // Relative .md links: match PAGES keys by their "/<category>/<name>" tail
  // (any language); a bare "Name.md" href resolves against the viewed page's
  // own category (baseCat); unresolvable ones are left for the click handler
  // to block.
  html = html.replace(/<a href="([^"]+\.md)">/g, function (match, href) {
    var parts = href.split("/");
    var name = parts.pop().replace(/\.md$/, "");
    var cat = parts[parts.length - 1] || "";
    if (!cat || cat === "." || cat === "..") cat = baseCat || "";
    var tail = "/" + cat + "/" + name;
    var slug = null;
    for (var s in PAGES) {
      // Suffix check via slice — NOT indexOf(s.length - tail.length): the
      // latter goes negative when tail is longer than the slug, and a
      // negative value can coincide with indexOf's -1 miss value.
      if (tail && s.length >= tail.length && s.slice(-tail.length) === tail) { slug = s; break; }
    }
    if (slug) {
      return '<a href="#' + slug + '" data-key="' + slug + '">';
    }
    return match;
  });
  // Wiki redlinks (index.php?title=Name → page name); absolute http(s) links
  // are external and pass through untouched.
  html = html.replace(
    /<a href="([^"]*index\.php[^"]*title=([^&"]+)[^"]*)">/g,
    function (match, href, name) {
      if (/^https?:/i.test(href)) return match;
      name = decodeURIComponent(name);
      for (var slug in PAGES) {
        if (slug.split("/").pop() === name) {
          return '<a href="#' + slug + '" data-key="' + slug + '">';
        }
      }
      return match;
    }
  );
  return html;
}

// External links open in a new tab.
function externalLinks(html) {
  return html.replace(
    /<a href="(https?:\/\/[^"]*)">/g,
    '<a target="_blank" rel="noopener noreferrer" href="$1">'
  );
}

// Render one page (fetch + render + transforms). renderSeq guards against
// out-of-order fetches overwriting a newer page on rapid hash navigation.
var renderSeq = 0;
function renderPage(slug) {
  var page = PAGES[slug];
  if (!page) {
    content.innerHTML = "<p>Page not found.</p>";
    return;
  }

  var h1 = document.createElement("h1");
  h1.className = "page-title";
  h1.textContent = page.title;
  content.innerHTML = "";
  content.appendChild(h1);
  var seq = ++renderSeq;

  fetch(page.path)
    .then(function (r) {
      if (!r.ok) throw new Error("HTTP " + r.status);
      return r.text();
    })
    .then(function (md) {
      if (seq !== renderSeq) return;
      var html = MD.render(md);
      html = applyBanners(html);
      var slugSegs = slug.split("/");
      html = internalizeLinks(html, slugSegs[slugSegs.length - 2] || "");
      html = externalLinks(html);
      var wrap = document.createElement("div");
      wrap.className = "page-body";
      wrap.innerHTML = html;
      content.appendChild(wrap);
      var segs = slug.toLowerCase().split("/");
      var lang = segs[0];
      var kind = segs[segs.length - 2];
      highlightCode(wrap,
        nameMapFor(FUNC_MAPS, lang, kind),
        nameMapFor(TYPE_MAPS, lang, kind),
        HLJS_LANGS[lang + "/" + kind] || HLJS_LANGS[lang] || "osiris");
      window.scrollTo(0, 0);
    })
    .catch(function (err) {
      if (seq !== renderSeq) return;
      content.innerHTML =
        "<p>Failed to load <code>" + page.path + "</code>: " +
        err.message + "</p>";
    });

  // Sidebar active state.
  var links = tree.querySelectorAll("a");
  for (var k = 0; k < links.length; k++) {
    links[k].classList.toggle("active", links[k].dataset.key === slug);
  }
  var active = tree.querySelector("a.active");
  if (active) {
    var g = active.closest(".group");
    if (g) g.open = true;
  }
}

// Sidebar: one collapsible <details> group per <lang>/<category>.
function buildSidebar() {
  var slugs = Object.keys(PAGES).sort();
  var groups = {};
  for (var i = 0; i < slugs.length; i++) {
    var cat = slugs[i].replace(/\/[^\/]+$/, "");
    (groups[cat] = groups[cat] || []).push(slugs[i]);
  }
  var cats = Object.keys(groups).sort();
  for (var c = 0; c < cats.length; c++) {
    var d = document.createElement("details");
    d.className = "group";
    d.open = true;
    var s = document.createElement("summary");
    s.textContent = cats[c];
    d.appendChild(s);
    var ul = document.createElement("ul");
    ul.className = "entries";
    var inCat = groups[cats[c]];
    for (var j = 0; j < inCat.length; j++) {
      var li = document.createElement("li");
      var a = document.createElement("a");
      a.href = "#" + inCat[j];
      a.textContent = PAGES[inCat[j]].title;
      a.dataset.key = inCat[j];
      li.appendChild(a);
      ul.appendChild(li);
    }
    d.appendChild(ul);
    tree.appendChild(d);
  }
}

// Search box filters the sidebar entries.
function initSearch() {
  search.addEventListener("input", function () {
    var q = search.value.trim().toLowerCase();
    var gs = tree.querySelectorAll(".group");
    for (var g = 0; g < gs.length; g++) {
      var group = gs[g], any = false;
      var lis = group.querySelectorAll(".entries li");
      for (var l = 0; l < lis.length; l++) {
        var match = !q || lis[l].textContent.toLowerCase().indexOf(q) !== -1;
        lis[l].style.display = match ? "" : "none";
        if (match) any = true;
      }
      group.style.display = any ? "" : "none";
      if (q) group.open = true;
    }
  });
}

// Internal nav via hash; blocks broken relative links inside #content.
function initClickHandler() {
  document.addEventListener("click", function (e) {
    var a = e.target.closest ? e.target.closest("a") : null;
    if (!a) return;
    if (a.dataset.key) {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return;
      e.preventDefault();
      location.hash = a.dataset.key;
      return;
    }
    var href = a.getAttribute("href") || "";
    if (
      a.closest("#content") && href &&
      !/^(https?:)?\/\//i.test(href) && href.charAt(0) !== "#"
    ) {
      e.preventDefault();
    }
  });
}

// The hash *is* the slug; unknown/missing falls back to the first page
// (alphabetical).
function currentSlug() {
  var slug = decodeURIComponent(location.hash.slice(1));
  if (PAGES[slug]) return slug;
  return Object.keys(PAGES).sort()[0];
}

// Lookup map for one page: every category of its language (first wins), with
// the viewed page's own category overriding same-named entries.
function nameMapFor(maps, lang, kind) {
  var out = Object.create(null)
  var langMaps = maps[lang]
  if (!langMaps) return out
  for (var k in langMaps) {
    if (!Object.hasOwn(langMaps, k)) continue
    var m = langMaps[k]
    for (var n in m) if (!Object.hasOwn(out, n)) out[n] = m[n]
  }
  var own = langMaps[kind]
  if (own) for (var n2 in own) out[n2] = own[n2]
  return out
}

function init(pages) {
  PAGES = pages

  // Build per-language, per-category name maps (first name wins).
  for (var slug in pages) {
    if (!Object.hasOwn(pages, slug)) continue
    var segs = slug.toLowerCase().split("/")
    var lang = segs[0]
    var kind = segs[segs.length - 2]
    var name = segs[segs.length - 1]
    var maps = kind == "types" ? TYPE_MAPS : FUNC_MAPS
    var langMaps = maps[lang] || (maps[lang] = Object.create(null))
    var map = langMaps[kind] || (langMaps[kind] = Object.create(null))
    if (!map[name]) map[name] = slug
  }

  buildSidebar();
  initSearch();
  initClickHandler();
  window.addEventListener("hashchange", function () {
    renderPage(currentSlug());
  });
  renderPage(currentSlug());
}

fetch("index.json")
  .then(function (r) {
    if (!r.ok) throw new Error("HTTP " + r.status)
    return r.json()
  })
  .then(init)
  .catch(function (err) {
    content.innerHTML =
      `<p>Failed to load manifest (<code>index.json</code>): ${err.message}`
  });
