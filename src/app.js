import { getLinks } from "./data/links.js";

const ALL = "הכול";
const THEME_KEY = "theme";
const COPIED_MS = 2000;

const root = document.documentElement;
const themeButton = document.getElementById("theme-toggle");
const searchInput = document.getElementById("search");
const filtersEl = document.getElementById("filters");
const listEl = document.getElementById("links");
const statusEl = document.getElementById("status");

const state = { links: [], category: ALL, query: "" };

/* ---------- theme ---------- */

function savedTheme() {
  try {
    return localStorage.getItem(THEME_KEY);
  } catch {
    return null;
  }
}

function systemTheme() {
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function applyTheme(theme) {
  root.dataset.theme = theme;
  const dark = theme === "dark";
  themeButton.setAttribute("aria-pressed", String(dark));
  themeButton.textContent = dark ? "מצב בהיר" : "מצב כהה";
}

applyTheme(savedTheme() || systemTheme());

themeButton.addEventListener("click", () => {
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(next);
  try {
    localStorage.setItem(THEME_KEY, next);
  } catch {
    // storage unavailable; theme still applies for this visit
  }
});

/* ---------- copy ---------- */

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.append(area);
    area.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch {
      ok = false;
    }
    area.remove();
    return ok;
  }
}

function makeCopyButton(link) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "copy";
  button.textContent = "העתקה";
  button.setAttribute("aria-label", `העתקת הקישור: ${link.title}`);
  let timer;
  button.addEventListener("click", async () => {
    if (!(await copyText(link.url))) return;
    button.textContent = "הועתק";
    clearTimeout(timer);
    timer = setTimeout(() => {
      button.textContent = "העתקה";
    }, COPIED_MS);
  });
  return button;
}

/* ---------- render ---------- */

/* Fill `el` with `text`, wrapping every case-insensitive match of `query` in <mark>. */
function setHighlighted(el, text, query) {
  el.textContent = "";
  if (!query) {
    el.textContent = text;
    return;
  }
  const lowerText = text.toLowerCase();
  const lowerQuery = query.toLowerCase();
  let pos = 0;
  let hit = lowerText.indexOf(lowerQuery, pos);
  while (hit !== -1) {
    if (hit > pos) el.append(text.slice(pos, hit));
    const mark = document.createElement("mark");
    mark.textContent = text.slice(hit, hit + query.length);
    el.append(mark);
    pos = hit + query.length;
    hit = lowerText.indexOf(lowerQuery, pos);
  }
  if (pos < text.length) el.append(text.slice(pos));
}

function makeCard(link, query) {
  const li = document.createElement("li");

  const card = document.createElement("div");
  card.className = "link";

  const top = document.createElement("div");
  top.className = "card-top";

  const body = document.createElement("div");
  body.className = "card-body";

  const category = document.createElement("span");
  category.className = "card-category";
  category.textContent = link.category;

  const anchor = document.createElement("a");
  anchor.className = "link-title";
  anchor.href = link.url;
  setHighlighted(anchor, link.title, query);
  if (!link.url.startsWith("mailto:")) {
    anchor.target = "_blank";
    anchor.rel = "noopener noreferrer";
  }

  const title = document.createElement("div");
  title.append(anchor);

  const desc = document.createElement("p");
  desc.className = "card-desc";
  setHighlighted(desc, link.description, query);

  body.append(category, title, desc);
  top.append(body, makeCopyButton(link));

  const url = document.createElement("bdi");
  url.className = "link-url";
  url.dir = "ltr";
  url.textContent = link.url;

  card.append(top, url);
  li.append(card);
  return li;
}

function visibleLinks() {
  const q = state.query.trim().toLowerCase();
  return state.links.filter((link) => {
    if (state.category !== ALL && link.category !== state.category) return false;
    if (!q) return true;
    return (
      link.title.toLowerCase().includes(q) ||
      link.description.toLowerCase().includes(q)
    );
  });
}

function renderList() {
  const links = visibleLinks();
  const query = state.query.trim();
  listEl.replaceChildren(...links.map((link) => makeCard(link, query)));
  statusEl.textContent = links.length ? `${links.length} קישורים` : "לא נמצאו קישורים";
}

function renderFilters() {
  const categories = [ALL, ...new Set(state.links.map((l) => l.category))];
  filtersEl.replaceChildren(
    ...categories.map((name) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "filter";
      button.textContent = name;
      button.setAttribute("aria-pressed", String(name === state.category));
      button.addEventListener("click", () => {
        state.category = name;
        for (const b of filtersEl.children) {
          b.setAttribute("aria-pressed", String(b === button));
        }
        renderList();
      });
      return button;
    })
  );
}

searchInput.addEventListener("input", () => {
  state.query = searchInput.value;
  renderList();
});

/* ---------- start ---------- */

try {
  state.links = await getLinks();
  renderFilters();
  renderList();
} catch {
  statusEl.textContent = "טעינת הקישורים נכשלה";
}
