(() => {
"use strict";

/* =========================================================
   Constants
   ========================================================= */
const FORMATS = { portrait: 5 / 7, square: 1, landscape: 7 / 5, story: 9 / 16 };
const FONTS = [
  ["Playfair Display", "serif", "Playfair"], ["Instrument Serif", "serif", "Instrument"], ["Fraunces", "serif", "Fraunces"],
  ["Caveat", "cursive", "Caveat"], ["Dancing Script", "cursive", "Dancing"], ["Pacifico", "cursive", "Pacifico"],
  ["Shrikhand", "cursive", "Shrikhand"], ["Permanent Marker", "cursive", "Marker"], ["Bebas Neue", "sans-serif", "BEBAS"],
  ["DM Serif Display", "serif", "DM Serif"], ["Inter Tight", "sans-serif", "Inter"], ["Space Mono", "monospace", "Mono"],
];
const TEXT_COLORS = ["#0e0e10", "#ffffff", "#ff5a36", "#e8364f", "#ff8a00", "#f4c430", "#2f9e6e", "#2f6bff", "#7b5cff", "#e05aa8", "#8a5a3c", "#76767d"];
const BG_COLORS = [
  "#ffffff", "#f6efe6", "#ffd9cf", "#ffe9b8", "#d9f2e4", "#d8e6ff", "#e9defe", "#0e0e10", "#ff5a36", "#2f6bff", "#2f9e6e", "#7b5cff",
  "linear-gradient(160deg,#ffd9cf,#ffe9b8)", "linear-gradient(160deg,#d8e6ff,#e9defe)", "linear-gradient(160deg,#ffe9b8,#ff9a8b)",
  "linear-gradient(160deg,#c2f0dc,#a8c8ff)", "linear-gradient(160deg,#0e0e10,#3b2f6b)", "linear-gradient(160deg,#ff5a36,#ff7ab6)",
];
const FILTERS = {
  none: "", bw: "grayscale(1) contrast(1.1)", warm: "sepia(.28) saturate(1.25) brightness(1.03)",
  cool: "saturate(.9) hue-rotate(12deg) brightness(1.04)", fade: "contrast(.82) brightness(1.1) saturate(.75)",
  vivid: "saturate(1.55) contrast(1.08)", vintage: "sepia(.5) contrast(.9) brightness(1.06) saturate(.85)",
};
const THEMES = {
  lavender: { label: "Lavender", base: "#e6e0ff", a: "#c6b6ff", b: "#ffc9e8", c: "#b9e2ff" },
  snow: { label: "Snow", base: "#b3caf1", a: "#e8f0ff", b: "#9fb9ec", c: "#dfe9ff" },
  sunset: { label: "Sunset", base: "#ffd0a8", a: "#ff8fb1", b: "#ffcf6e", c: "#ff9a6b" },
  mint: { label: "Mint", base: "#d4f5e6", a: "#a8e6cf", b: "#b8d8ff", c: "#f0ffc2" },
  midnight: { label: "Midnight", base: "#0d0b1a", a: "#5b2bd6", b: "#e0407a", c: "#ff8a3d", dark: true },
  noir: { label: "Noir", base: "#111114", a: "#2a2a35", b: "#3a3046", c: "#1d2a3a", dark: true },
};
const EFFECTS = { none: ["None", "&#8212;"], sparkles: ["Sparkles", "&#10022;"], confetti: ["Confetti", "&#127881;"], snow: ["Snow", "&#10052;"], hearts: ["Hearts", "&#9829;"], bubbles: ["Bubbles", "&#9711;"] };
const FILTER_NAMES = { none: "Original", bw: "B&W", warm: "Warm", cool: "Cool", fade: "Fade", vivid: "Vivid", vintage: "Vintage" };
const ICON = {
  home: '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/>',
  undo: '<path d="M9 14L4 9l5-5"/><path d="M4 9h11a5 5 0 010 10h-3"/>',
  redo: '<path d="M15 14l5-5-5-5"/><path d="M20 9H9a5 5 0 000 10h3"/>',
  text: '<path d="M5 6V4h14v2"/><path d="M12 4v16"/><path d="M9 20h6"/>',
  photo: '<rect x="3" y="5" width="18" height="14" rx="3"/><circle cx="9" cy="10" r="1.8"/><path d="M21 16l-5-5-8 8"/>',
  bg: '<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M4 14l6-6 10 10"/>',
  crop: '<path d="M6 2v14a2 2 0 002 2h14"/><path d="M18 22V8a2 2 0 00-2-2H2"/>',
  flipH: '<path d="M12 3v18"/><path d="M8 7L3 12l5 5V7z"/><path d="M16 7l5 5-5 5V7z"/>',
  flipV: '<path d="M3 12h18"/><path d="M7 8l5-5 5 5H7z"/><path d="M7 16l5 5 5-5H7z"/>',
  rotate: '<path d="M20 11a8 8 0 10-2.3 5.7"/><path d="M20 4v7h-7"/>',
  replace: '<path d="M4 4v6h6"/><path d="M20 20v-6h-6"/><path d="M5 15a7 7 0 0012 3"/><path d="M19 9A7 7 0 007 6"/>',
  up: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M4 16V6a2 2 0 012-2h10"/>',
  down: '<rect x="4" y="4" width="12" height="12" rx="2"/><path d="M20 8v10a2 2 0 01-2 2H8"/>',
  copy: '<rect x="8" y="8" width="13" height="13" rx="3"/><path d="M16 8V5a2 2 0 00-2-2H5a2 2 0 00-2 2v9a2 2 0 002 2h3"/>',
  trash: '<path d="M4 7h16"/><path d="M10 11v6M14 11v6"/><path d="M6 7l1 13h10l1-13"/><path d="M9 7V4h6v3"/>',
  alignL: '<path d="M4 6h16M4 10h10M4 14h16M4 18h10"/>',
  alignC: '<path d="M4 6h16M7 10h10M4 14h16M7 18h10"/>',
  alignR: '<path d="M4 6h16M10 10h10M4 14h16M10 18h10"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
  theme: '<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 000 18c1.5 0 2-1 2-2s-1-1.5-1-2.5 1-1.5 2-1.5h2a4 4 0 004-4c0-4.4-4-8-9-8z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10" cy="7" r="1"/><circle cx="15" cy="7.5" r="1"/>',
  fx: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8"/>',
};
const icon = (name) => `<svg class="icon" viewBox="0 0 24 24">${ICON[name]}</svg>`;
const uid = () => Math.random().toString(36).slice(2, 10);
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const $ = (id) => document.getElementById(id);
const show = (el, on) => { el.hidden = !on; };
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const fontCss = (name) => { const f = FONTS.find((x) => x[0] === name) || FONTS[0]; return `"${f[0]}", ${f[1]}`; };
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* =========================================================
   Theme backdrop + falling effects
   ========================================================= */
function applyTheme(key) {
  const t = THEMES[key] || THEMES.lavender, b = $("backdrop");
  b.style.setProperty("--th-base", t.base);
  b.style.setProperty("--th-a", t.a); b.style.setProperty("--th-b", t.b); b.style.setProperty("--th-c", t.c);
  document.body.dataset.dark = t.dark ? "1" : "";
  document.querySelector('meta[name="theme-color"]').content = t.base;
}
const FX = (() => {
  const cv = $("fx"), ctx = cv.getContext("2d");
  let type = "none", parts = [], raf = 0, last = 0, dpr = 1;
  const COLORS = ["#ff5a36", "#f4c430", "#2f6bff", "#2f9e6e", "#e05aa8", "#7b5cff", "#ffffff"];
  const size = () => { dpr = Math.min(2, devicePixelRatio || 1); cv.width = innerWidth * dpr; cv.height = innerHeight * dpr; };
  const rnd = (a, b) => a + Math.random() * (b - a);
  function spawn(initial) {
    const W = innerWidth, H = innerHeight;
    const p = { x: rnd(0, W), y: initial ? rnd(-H, H) : rnd(-60, -10), r: 0, vr: rnd(-2, 2), t: rnd(0, 6.28) };
    if (type === "snow") Object.assign(p, { s: rnd(1.5, 4.5), vy: rnd(20, 55), vx: rnd(-10, 10), a: rnd(.5, .95) });
    if (type === "confetti") Object.assign(p, { s: rnd(5, 9), vy: rnd(50, 110), vx: rnd(-20, 20), c: COLORS[(Math.random() * 6) | 0], a: 1 });
    if (type === "hearts") Object.assign(p, { s: rnd(12, 24), vy: rnd(-45, -20), vx: rnd(-8, 8), c: ["#ff5a7a", "#ff8fb1", "#e8364f", "#ffffff"][(Math.random() * 4) | 0], a: rnd(.6, .95), y: initial ? rnd(0, H * 2) : H + rnd(10, 60) });
    if (type === "bubbles") Object.assign(p, { s: rnd(6, 22), vy: rnd(-40, -15), vx: rnd(-6, 6), a: rnd(.35, .7), y: initial ? rnd(0, H * 2) : H + rnd(10, 60) });
    if (type === "sparkles") Object.assign(p, { s: rnd(5, 12), vy: rnd(4, 14), vx: rnd(-4, 4), a: 0, y: rnd(0, H), life: rnd(0, 1), speed: rnd(.25, .6) });
    return p;
  }
  const COUNT = { snow: 90, confetti: 60, hearts: 26, bubbles: 30, sparkles: 40 };
  function star(x, y, s) { ctx.beginPath(); for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 4, r = i % 2 ? s * .28 : s; ctx.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } ctx.closePath(); ctx.fill(); }
  function heart(x, y, s) { ctx.beginPath(); ctx.moveTo(x, y + s * .3); ctx.bezierCurveTo(x, y, x - s * .5, y, x - s * .5, y + s * .3); ctx.bezierCurveTo(x - s * .5, y + s * .6, x, y + s * .8, x, y + s); ctx.bezierCurveTo(x, y + s * .8, x + s * .5, y + s * .6, x + s * .5, y + s * .3); ctx.bezierCurveTo(x + s * .5, y, x, y, x, y + s * .3); ctx.fill(); }
  function frame(now) {
    const dt = Math.min(.05, (now - last) / 1000 || 0); last = now;
    const W = innerWidth, H = innerHeight;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
    for (let i = 0; i < parts.length; i++) {
      const p = parts[i];
      p.t += dt; p.x += (p.vx + Math.sin(p.t * 1.3) * 12) * dt; p.y += p.vy * dt; p.r += p.vr * dt;
      ctx.globalAlpha = p.a;
      if (type === "snow") { ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(p.x, p.y, p.s, 0, 7); ctx.fill(); }
      else if (type === "confetti") { ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.scale(1, Math.cos(p.t * 4)); ctx.fillStyle = p.c; ctx.fillRect(-p.s / 2, -p.s * .35, p.s, p.s * .7); ctx.restore(); }
      else if (type === "hearts") { ctx.fillStyle = p.c; heart(p.x, p.y, p.s); }
      else if (type === "bubbles") { ctx.strokeStyle = "rgba(255,255,255,.9)"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(p.x, p.y, p.s, 0, 7); ctx.stroke(); ctx.fillStyle = "rgba(255,255,255,.18)"; ctx.fill(); }
      else if (type === "sparkles") { p.life += dt * p.speed; p.a = Math.max(0, Math.sin(p.life * Math.PI)); ctx.fillStyle = "#fff"; ctx.shadowColor = "rgba(255,255,255,.9)"; ctx.shadowBlur = 8; star(p.x, p.y, p.s * (0.6 + p.a * 0.4)); ctx.shadowBlur = 0; if (p.life >= 1) parts[i] = spawn(true); }
      if (p.y > H + 40 || p.y < -H - 80) parts[i] = spawn(false);
    }
    ctx.globalAlpha = 1;
    raf = requestAnimationFrame(frame);
  }
  function set(t) {
    if (t === type) return;
    type = t; cancelAnimationFrame(raf);
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, cv.width, cv.height);
    if (t === "none" || reduced || !COUNT[t]) { parts = []; return; }
    size();
    const n = Math.round(COUNT[t] * Math.min(1.4, Math.max(.5, (innerWidth * innerHeight) / (1200 * 800))));
    parts = Array.from({ length: n }, () => spawn(true));
    last = performance.now(); raf = requestAnimationFrame(frame);
  }
  addEventListener("resize", () => { if (type !== "none") size(); });
  return { set };
})();

/* =========================================================
   Card model
   ========================================================= */
function textEl(t, o = {}) {
  return Object.assign({ id: uid(), type: "text", t, x: 50, y: 50, rot: 0, op: 1, font: "Caveat", fs: 9, c: "#0e0e10", a: "center", wt: 400 }, o);
}
function newCard(format) {
  return {
    id: uid(), v: 2, f: format, updated: Date.now(), from: "", friends: [], theme: "lavender", fx: "sparkles",
    front: { bg: "linear-gradient(160deg,#ffd9cf,#ffe9b8)", els: [
      textEl("Goodbye\nfor now", { y: 44, font: "Playfair Display", fs: format === "story" ? 15 : 13, wt: 800 }),
      textEl("tap to edit", { y: 64, font: "Caveat", fs: 6, c: "#76767d" }),
    ] },
    back: { bg: "#f6efe6", els: [
      textEl("Write your message here", { y: 45, font: "Caveat", fs: 7.5, c: "#0e0e10" }),
    ] },
  };
}
// older links (v1) had one side and a cover the app drew itself
function upgrade(d) {
  if (d.v === 2) return d;
  const els = (d.els || []).map((e) => Object.assign(textEl(e.t), { x: e.x, y: e.y, font: e.font, fs: e.fs, c: e.c, a: e.a }));
  return { v: 2, theme: "lavender", fx: "sparkles", f: d.f || "portrait", from: d.from || "", front: { bg: d.bg || "#fff", els }, back: { bg: d.bg || "#fff", els: d.from ? [textEl("from " + d.from, { fs: 8 })] : [] } };
}
const shareable = (c) => ({ v: 2, f: c.f, from: c.from || "", theme: c.theme || "lavender", fx: c.fx || "none", front: c.front, back: c.back });

/* =========================================================
   Drafts in IndexedDB (photos are too big for localStorage)
   ========================================================= */
const DB = (() => {
  let p;
  const open = () => p || (p = new Promise((res, rej) => {
    const r = indexedDB.open("cards", 1);
    r.onupgradeneeded = () => r.result.createObjectStore("drafts", { keyPath: "id" });
    r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
  }));
  const tx = async (mode, fn) => { const db = await open(); return new Promise((res, rej) => { const t = db.transaction("drafts", mode); const out = fn(t.objectStore("drafts")); t.oncomplete = () => res(out && out.result); t.onerror = () => rej(t.error); }); };
  return {
    put: (c) => tx("readwrite", (s) => s.put(c)).catch(() => {}),
    del: (id) => tx("readwrite", (s) => s.delete(id)).catch(() => {}),
    all: () => tx("readonly", (s) => s.getAll()).then((x) => x || []).catch(() => []),
  };
})();

/* =========================================================
   Rendering a side into a .card element
   ========================================================= */
function imgAspect(e) { return (e.crop.w * e.nw) / (e.crop.h * e.nh); }
function photoFilter(e) {
  const f = e.filter || {};
  return [FILTERS[f.preset || "none"], `brightness(${f.b ?? 1})`, `contrast(${f.c ?? 1})`, `saturate(${f.s ?? 1})`].join(" ").trim();
}
function radiusFor(e) { return e.shape === "circle" ? "50%" : e.shape === "round" ? "8%" : "0"; }

function buildEl(e, editable) {
  const n = document.createElement("div");
  n.className = "el";
  n.dataset.id = e.id;
  if (e.type === "text") {
    const t = document.createElement("div");
    t.className = "txt";
    t.textContent = e.t;
    n.appendChild(t);
  } else {
    n.innerHTML = `<div class="ph"><div class="crop"><img alt="" draggable="false"></div></div>`;
  }
  if (editable) n.insertAdjacentHTML("beforeend", '<div class="handle h-rot" data-h="rot"></div><div class="handle h-scale" data-h="scale"></div>');
  styleEl(n, e);
  return n;
}
function styleEl(n, e) {
  n.style.left = e.x + "%";
  n.style.top = e.y + "%";
  n.style.transform = `translate(-50%,-50%) rotate(${e.rot || 0}deg)`;
  n.style.opacity = e.op ?? 1;
  if (e.type === "text") {
    const t = n.firstChild;
    t.style.fontFamily = fontCss(e.font);
    t.style.fontSize = e.fs + "cqw";
    t.style.color = e.c;
    t.style.textAlign = e.a;
    t.style.fontWeight = e.wt || 400;
    t.style.textShadow = e.shadow ? "0 .4cqw 1.6cqw rgba(0,0,0,.35)" : "";
    n.style.width = "";
  } else {
    n.style.width = e.w + "%";
    const ph = n.querySelector(".ph"), crop = n.querySelector(".crop"), img = n.querySelector("img");
    ph.className = "ph" + (e.frame ? " frame" + (e.frame === "polaroid" ? " polaroid" : "") : "");
    crop.style.aspectRatio = imgAspect(e);
    crop.style.borderRadius = radiusFor(e);
    ph.style.borderRadius = e.shape === "circle" ? "50%" : e.shape === "round" ? "8%" : "0";
    crop.style.transform = `scale(${e.fh ? -1 : 1}, ${e.fv ? -1 : 1})`;
    if (img.getAttribute("src") !== e.src) img.src = e.src;
    img.style.width = 100 / e.crop.w + "%";
    img.style.height = 100 / e.crop.h + "%";
    img.style.left = (-e.crop.x / e.crop.w) * 100 + "%";
    img.style.top = (-e.crop.y / e.crop.h) * 100 + "%";
    img.style.filter = photoFilter(e);
  }
}
function paintSide(cardEl, side, editable) {
  cardEl.style.background = side.bg;
  cardEl.querySelectorAll(".el").forEach((n) => n.remove());
  side.els.forEach((e) => cardEl.appendChild(buildEl(e, editable)));
}
function fitCard(cardEl, format, w, h) {
  const r = FORMATS[format] || FORMATS.portrait;
  const cw = Math.max(80, Math.min(w, h * r));
  cardEl.style.width = cw + "px";
  cardEl.style.height = cw / r + "px";
  return cw;
}

/* =========================================================
   Editor state + history
   ========================================================= */
const S = { card: null, side: "front", sel: null, editingId: null, undo: [], redo: [], lastMark: { key: null, t: 0 } };
const sideData = () => S.card[S.side];
const findEl = (id) => sideData().els.find((e) => e.id === id);
const cardEl = $("card");
const holder = $("holder");

function mark(key) {
  // coalesce rapid changes (slider drags, typing) into one undo step
  const now = Date.now();
  if (key && key === S.lastMark.key && now - S.lastMark.t < 800) { S.lastMark.t = now; return; }
  S.lastMark = { key, t: now };
  S.undo.push(JSON.stringify({ card: S.card, side: S.side }));
  if (S.undo.length > 80) S.undo.shift();
  S.redo = [];
  updateUndoButtons();
}
function restore(snap) {
  const o = JSON.parse(snap);
  S.card = o.card; S.side = o.side; S.sel = null; S.editingId = null;
  applyTheme(S.card.theme); FX.set(S.card.fx || "none");
  renderAll(); save();
}
function undo() { if (!S.undo.length) return; stopEditing(); S.redo.push(JSON.stringify({ card: S.card, side: S.side })); restore(S.undo.pop()); S.lastMark = { key: null, t: 0 }; updateUndoButtons(); }
function redo() { if (!S.redo.length) return; stopEditing(); S.undo.push(JSON.stringify({ card: S.card, side: S.side })); restore(S.redo.pop()); updateUndoButtons(); }
function updateUndoButtons() { $("undoBtn").disabled = !S.undo.length; $("redoBtn").disabled = !S.redo.length; }

let saveTimer;
function save() {
  clearTimeout(saveTimer);
  const c = S.card;
  if (c) saveTimer = setTimeout(() => { c.updated = Date.now(); DB.put(c); }, 300);
}

/* =========================================================
   Editor: layout and rendering
   ========================================================= */
function layoutEditor() {
  if (!S.card) return;
  const r = holder.getBoundingClientRect();
  const pad = innerWidth < 600 ? 28 : 48; // room for the handles
  fitCard(cardEl, S.card.f, r.width - pad, r.height - pad);
}
function renderAll() {
  paintSide(cardEl, sideData(), true);
  cardEl.insertAdjacentHTML("beforeend", '<div class="guide v"></div><div class="guide h"></div>');
  markSelected();
  renderSideToggle();
  renderInspector();
  layoutEditor();
}
function markSelected() {
  cardEl.querySelectorAll(".el").forEach((n) => {
    n.classList.toggle("selected", n.dataset.id === S.sel);
    n.classList.toggle("editing-text", n.dataset.id === S.editingId);
  });
}
function renderSideToggle() {
  const t = $("sideToggle"), btns = t.querySelectorAll("button"), pill = t.querySelector(".pill");
  btns.forEach((b) => b.setAttribute("aria-pressed", b.dataset.side === S.side));
  const active = [...btns].find((b) => b.dataset.side === S.side);
  pill.style.width = active.offsetWidth + "px";
  pill.style.transform = `translateX(${active.offsetLeft - 4}px)`;
}

function openEditor(card) {
  S.card = card; S.side = "front"; S.sel = null; S.editingId = null; S.undo = []; S.redo = [];
  show($("start"), false); show($("viewer"), false); show($("editor"), true);
  card.theme = card.theme || "lavender"; card.fx = card.fx || "none";
  applyTheme(card.theme); FX.set(card.fx); S.panel = null;
  renderDock();
  renderAll();
  updateUndoButtons();
  requestAnimationFrame(() => { layoutEditor(); renderSideToggle(); });
  save();
  history.replaceState(null, "", "/");
}

function switchSide(side) {
  if (side === S.side) return;
  stopEditing();
  S.sel = null;
  if (reduced) { S.side = side; renderAll(); return; }
  cardEl.classList.add("turn-out");
  setTimeout(() => {
    S.side = side;
    renderAll();
    cardEl.classList.remove("turn-out");
    cardEl.classList.add("turn-in");
    void cardEl.offsetWidth;
    cardEl.classList.remove("turn-in");
  }, 220);
}
$("sideToggle").addEventListener("click", (ev) => { const b = ev.target.closest("button"); if (b) switchSide(b.dataset.side); });

/* =========================================================
   Editor: pointer interactions
   ========================================================= */
let drag = null;
const pointers = new Map();

function select(id) {
  if (S.editingId && S.editingId !== id) stopEditing();
  if (S.sel === id) return;
  S.sel = id;
  markSelected();
  renderInspector();
}

cardEl.addEventListener("pointerdown", (ev) => {
  pointers.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });
  const n = ev.target.closest(".el");
  // second finger: pinch the selected element
  if (pointers.size === 2 && S.sel && drag) { startPinch(); return; }
  if (!n) { stopEditing(); select(null); return; }
  const id = n.dataset.id;
  if (id === S.editingId) return; // let the caret work
  ev.preventDefault();
  const e = findEl(id);
  const was = S.sel === id;
  select(id);
  const rect = cardEl.getBoundingClientRect();
  const h = ev.target.closest(".handle");
  const nb = n.getBoundingClientRect();
  const center = { x: nb.left + nb.width / 2, y: nb.top + nb.height / 2 };
  if (h && h.dataset.h === "scale") {
    drag = { mode: "scale", id, center, d0: Math.hypot(ev.clientX - center.x, ev.clientY - center.y), w0: e.w, fs0: e.fs };
  } else if (h && h.dataset.h === "rot") {
    drag = { mode: "rot", id, center, a0: Math.atan2(ev.clientY - center.y, ev.clientX - center.x), rot0: e.rot || 0 };
  } else {
    drag = { mode: "move", id, px: ev.clientX, py: ev.clientY, x0: e.x, y0: e.y, rect, moved: false, was };
  }
  drag.marked = false;
});
stageBlank();
function stageBlank() {
  $("stage").addEventListener("pointerdown", (ev) => {
    if (ev.target.closest(".card, .side-toggle")) return;
    stopEditing(); select(null);
  });
}

function startPinch() {
  const e = findEl(S.sel);
  if (!e) return;
  const [a, b] = [...pointers.values()];
  drag = { mode: "pinch", id: S.sel, d0: Math.hypot(b.x - a.x, b.y - a.y), a0: Math.atan2(b.y - a.y, b.x - a.x), w0: e.w, fs0: e.fs, rot0: e.rot || 0, marked: drag && drag.marked };
}

addEventListener("pointermove", (ev) => {
  if (pointers.has(ev.pointerId)) pointers.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });
  if (!drag) return;
  const e = findEl(drag.id);
  if (!e) return;
  const n = cardEl.querySelector(`.el[data-id="${drag.id}"]`);
  if (drag.mode === "move") {
    const dx = ev.clientX - drag.px, dy = ev.clientY - drag.py;
    if (!drag.moved && Math.hypot(dx, dy) < 4) return;
    if (!drag.moved) { drag.moved = true; mark(); }
    let x = drag.x0 + (dx / drag.rect.width) * 100;
    let y = drag.y0 + (dy / drag.rect.height) * 100;
    const snapX = Math.abs(x - 50) < 1.6, snapY = Math.abs(y - 50) < 1.6;
    if (snapX) x = 50; if (snapY) y = 50;
    cardEl.querySelector(".guide.v").classList.toggle("on", snapX);
    cardEl.querySelector(".guide.h").classList.toggle("on", snapY);
    e.x = clamp(x, -10, 110); e.y = clamp(y, -10, 110);
  } else if (drag.mode === "scale") {
    if (!drag.marked) { drag.marked = true; mark(); }
    const k = Math.hypot(ev.clientX - drag.center.x, ev.clientY - drag.center.y) / Math.max(1, drag.d0);
    applyScale(e, k);
  } else if (drag.mode === "rot") {
    if (!drag.marked) { drag.marked = true; mark(); }
    const a = Math.atan2(ev.clientY - drag.center.y, ev.clientX - drag.center.x);
    e.rot = snapAngle(drag.rot0 + ((a - drag.a0) * 180) / Math.PI);
  } else if (drag.mode === "pinch") {
    if (pointers.size < 2) return;
    if (!drag.marked) { drag.marked = true; mark(); }
    const [a, b] = [...pointers.values()];
    applyScale(e, Math.hypot(b.x - a.x, b.y - a.y) / Math.max(1, drag.d0));
    e.rot = snapAngle(drag.rot0 + ((Math.atan2(b.y - a.y, b.x - a.x) - drag.a0) * 180) / Math.PI);
  }
  styleEl(n, e);
});
function applyScale(e, k) {
  if (e.type === "text") e.fs = clamp(drag.fs0 * k, 2, 40);
  else e.w = clamp(drag.w0 * k, 8, 160);
}
function snapAngle(r) {
  r = ((r % 360) + 540) % 360 - 180;
  for (const s of [-180, -90, -45, 0, 45, 90, 180]) if (Math.abs(r - s) < 3) return s === -180 ? 180 : s;
  return Math.round(r * 10) / 10;
}
const endPointer = (ev) => {
  pointers.delete(ev.pointerId);
  if (!drag) return;
  if (drag.mode === "pinch") { if (pointers.size === 0) { drag = null; save(); renderInspector(); } return; }
  const d = drag; drag = null;
  cardEl.querySelectorAll(".guide").forEach((g) => g.classList.remove("on"));
  if (d.mode === "move" && !d.moved && d.was) {
    const e = findEl(d.id);
    if (e && e.type === "text") pendingEdit = d.id; // start typing on the click that follows
  }
  if (d.moved || d.marked) { save(); renderInspector(); }
};
addEventListener("pointerup", endPointer);
addEventListener("pointercancel", endPointer);
let pendingEdit = null;
cardEl.addEventListener("click", () => { if (pendingEdit) { const id = pendingEdit; pendingEdit = null; startEditing(id); } });

/* text editing */
function startEditing(id) {
  const n = cardEl.querySelector(`.el[data-id="${id}"]`);
  if (!n) return;
  mark("type-" + id);
  S.editingId = id;
  markSelected();
  const t = n.querySelector(".txt");
  t.contentEditable = "true";
  t.focus({ preventScroll: true });
  const range = document.createRange();
  range.selectNodeContents(t);
  const e = findEl(id);
  if (!/^(tap to edit|Write your message here|Your text)$/.test(e.t)) range.collapse(false);
  const sel = getSelection(); sel.removeAllRanges(); sel.addRange(range);
  t.oninput = () => { e.t = t.innerText.replace(/\n$/, ""); save(); };
  t.onblur = () => stopEditing();
  t.onkeydown = (ev) => { if (ev.key === "Escape") t.blur(); };
  t.onpaste = (ev) => { ev.preventDefault(); document.execCommand("insertText", false, (ev.clipboardData || window.clipboardData).getData("text")); };
}
function stopEditing() {
  if (!S.editingId) return;
  const n = cardEl.querySelector(`.el[data-id="${S.editingId}"]`);
  const e = findEl(S.editingId);
  S.editingId = null;
  if (n && e) {
    const t = n.querySelector(".txt");
    t.contentEditable = "false";
    e.t = t.innerText.replace(/\n$/, "");
    if (!e.t.trim()) { sideData().els = sideData().els.filter((x) => x !== e); n.remove(); if (S.sel === e.id) S.sel = null; renderInspector(); }
  }
  markSelected();
  save();
}

/* keyboard */
addEventListener("keydown", (ev) => {
  if ($("editor").hidden || $("cropper")) return;
  const mod = ev.metaKey || ev.ctrlKey;
  if (mod && ev.key.toLowerCase() === "z") { ev.preventDefault(); ev.shiftKey ? redo() : undo(); return; }
  if (mod && ev.key.toLowerCase() === "y") { ev.preventDefault(); redo(); return; }
  if (S.editingId || /INPUT|TEXTAREA/.test(document.activeElement.tagName)) return;
  if ((ev.key === "Backspace" || ev.key === "Delete") && S.sel) { ev.preventDefault(); removeSelected(); }
  if (ev.key === "Escape") select(null);
  if (S.sel && ev.key.startsWith("Arrow")) {
    ev.preventDefault(); mark("nudge");
    const e = findEl(S.sel), step = ev.shiftKey ? 2 : 0.5;
    if (ev.key === "ArrowLeft") e.x -= step; if (ev.key === "ArrowRight") e.x += step;
    if (ev.key === "ArrowUp") e.y -= step; if (ev.key === "ArrowDown") e.y += step;
    styleEl(cardEl.querySelector(`.el[data-id="${e.id}"]`), e); save();
  }
});

/* =========================================================
   Editor: element actions
   ========================================================= */
function addText() {
  stopEditing(); mark();
  const dark = /#0e0e10|#3b2f6b|#2f6bff|#7b5cff|#ff5a36/.test(sideData().bg);
  const e = textEl("Your text", { c: dark ? "#ffffff" : "#0e0e10", y: 50 + (Math.random() * 10 - 5) });
  sideData().els.push(e);
  cardEl.insertBefore(buildEl(e, true), cardEl.querySelector(".guide"));
  S.sel = e.id; markSelected(); renderInspector(); save();
  setTimeout(() => startEditing(e.id), 30);
}
let replacingId = null;
function pickPhoto(replaceId) { replacingId = replaceId || null; $("fileIn").value = ""; $("fileIn").click(); }
$("fileIn").addEventListener("change", async () => {
  const f = $("fileIn").files[0];
  if (!f) return;
  try {
    const { src, w, h } = await loadPhoto(f);
    mark();
    if (replacingId && findEl(replacingId)) {
      const e = findEl(replacingId);
      Object.assign(e, { src, nw: w, nh: h, crop: { x: 0, y: 0, w: 1, h: 1 } });
      if (e.shape === "circle") squareCrop(e);
    } else {
      const ar = w / h, cardAr = FORMATS[S.card.f];
      const width = ar >= cardAr ? 70 : clamp(60 * (ar / cardAr), 30, 70);
      const e = { id: uid(), type: "image", src, nw: w, nh: h, crop: { x: 0, y: 0, w: 1, h: 1 }, x: 50, y: 50, w: width, rot: 0, op: 1, fh: false, fv: false, shape: "rect", frame: "", filter: { preset: "none", b: 1, c: 1, s: 1 } };
      sideData().els.push(e);
      S.sel = e.id;
    }
    renderAll(); save();
  } catch (err) { toast("That photo didn't load. Try another one."); }
});
async function loadPhoto(file) {
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = url; });
    const MAX = 1400;
    const k = Math.min(1, MAX / Math.max(img.naturalWidth, img.naturalHeight));
    const w = Math.round(img.naturalWidth * k), h = Math.round(img.naturalHeight * k);
    const c = document.createElement("canvas"); c.width = w; c.height = h;
    c.getContext("2d").drawImage(img, 0, 0, w, h);
    const png = /png|gif|webp/.test(file.type) && hasAlpha(c);
    return { src: c.toDataURL(png ? "image/png" : "image/jpeg", 0.84), w, h };
  } finally { URL.revokeObjectURL(url); }
}
function hasAlpha(c) {
  const d = c.getContext("2d").getImageData(0, 0, c.width, c.height).data;
  for (let i = 3; i < d.length; i += 4 * 97) if (d[i] < 250) return true;
  return false;
}
function squareCrop(e) {
  const pw = e.crop.w * e.nw, ph = e.crop.h * e.nh, s = Math.min(pw, ph);
  const cx = e.crop.x + e.crop.w / 2, cy = e.crop.y + e.crop.h / 2;
  e.crop = { w: s / e.nw, h: s / e.nh, x: cx - s / e.nw / 2, y: cy - s / e.nh / 2 };
}
function removeSelected() {
  if (!S.sel) return;
  mark();
  sideData().els = sideData().els.filter((e) => e.id !== S.sel);
  S.sel = null; S.editingId = null;
  renderAll(); save();
}
function duplicateSelected() {
  const e = findEl(S.sel); if (!e) return;
  mark();
  const c = JSON.parse(JSON.stringify(e)); c.id = uid(); c.x = clamp(e.x + 4, 0, 100); c.y = clamp(e.y + 4, 0, 100);
  const arr = sideData().els; arr.splice(arr.indexOf(e) + 1, 0, c);
  S.sel = c.id; renderAll(); save();
}
function reorder(dir) {
  const arr = sideData().els, i = arr.findIndex((e) => e.id === S.sel), j = i + dir;
  if (i < 0 || j < 0 || j >= arr.length) return;
  mark(); [arr[i], arr[j]] = [arr[j], arr[i]]; renderAll(); save();
}
function update(patch, key) {
  const e = findEl(S.sel); if (!e) return;
  mark(key);
  Object.assign(e, patch);
  styleEl(cardEl.querySelector(`.el[data-id="${e.id}"]`), e);
  save();
}

/* =========================================================
   Dock + inspector
   ========================================================= */
function renderDock() {
  const tool = (t, ic, label) => `<button class="tool" data-t="${t}"><span class="ico">${icon(ic)}</span>${label}</button>`;
  $("dock").innerHTML = tool("text", "text", "Text") + tool("photo", "photo", "Photo") + tool("bg", "bg", "Card color") + tool("theme", "theme", "Theme") + tool("fx", "fx", "Effect");
  $("dock").onclick = (ev) => {
    const b = ev.target.closest(".tool"); if (!b) return;
    const t = b.dataset.t;
    if (t === "text") return addText();
    if (t === "photo") return pickPhoto();
    stopEditing();
    S.panel = t === "bg" ? null : t;
    S.sel = null; markSelected(); renderInspector();
  };
}

function renderInspector() {
  const e = S.sel && findEl(S.sel);
  const box = $("inspector");
  let html;
  if (e) S.panel = null;
  if (!e && S.panel === "theme") html = themePanel();
  else if (!e && S.panel === "fx") html = fxPanel();
  else if (!e) html = bgPanel();
  else if (e.type === "text") html = textPanel(e);
  else html = photoPanel(e);
  box.innerHTML = `<div class="insp-body">${html}</div>`;
  $("dock").querySelectorAll(".tool").forEach((b) => b.setAttribute("aria-pressed", !e && (b.dataset.t === (S.panel || "bg"))));
  wireInspector(box, e);
}

const swatchRow = (colors, cur, attr) => `<div class="swatches">${colors.map((c) => `<button class="swatch" style="background:${c}" data-${attr}="${c}" aria-label="Color" aria-pressed="${c === cur}"></button>`).join("")}<label class="swatch custom" aria-label="Pick any color"><input type="color" data-${attr}-custom></label></div>`;
const slider = (label, key, min, max, step, val, fmt) => `<div class="group"><div class="label">${label}<output data-out="${key}">${fmt(val)}</output></div><input type="range" data-range="${key}" min="${min}" max="${max}" step="${step}" value="${val}"></div>`;
const layerActions = () => `<div class="group"><div class="label">Arrange</div><div class="grid-actions">
  <button class="action" data-act="up">${icon("up")}Forward</button>
  <button class="action" data-act="down">${icon("down")}Backward</button>
  <button class="action" data-act="dup">${icon("copy")}Copy</button>
  <button class="action danger" data-act="del">${icon("trash")}Delete</button></div></div>`;

function bgPanel() {
  return `<div class="insp-title">${S.side === "front" ? "Front" : "Back"} background</div>
    <div class="group">${swatchRow(BG_COLORS, sideData().bg, "bg")}</div>
    <p class="hint">Tap anything on the card to change it. Tap text twice to type. Drag the corner dot to resize and the top dot to rotate. On a phone you can pinch with two fingers.</p>`;
}
function themePanel() {
  return `<div class="insp-title">Theme</div><p class="hint">The backdrop your friends see behind the card.</p>
    <div class="themes">${Object.entries(THEMES).map(([k, t]) => `<button class="theme-opt" data-theme="${k}" aria-pressed="${S.card.theme === k}"><span style="background:radial-gradient(circle at 20% 20%, ${t.a}, transparent 60%), radial-gradient(circle at 80% 30%, ${t.b}, transparent 60%), radial-gradient(circle at 50% 90%, ${t.c}, transparent 60%), ${t.base}"></span>${t.label}</button>`).join("")}</div>`;
}
function fxPanel() {
  return `<div class="insp-title">Effect</div><p class="hint">Falls over the card when it opens.</p>
    <div class="fx-opts">${Object.entries(EFFECTS).map(([k, [label, glyph]]) => `<button class="fx-opt" data-fx="${k}" aria-pressed="${S.card.fx === k}"><b>${glyph}</b>${label}</button>`).join("")}</div>`;
}
function textPanel(e) {
  return `<div class="insp-title">Text<button class="btn sm" data-act="edit">Edit text</button></div>
    <div class="group"><div class="label">Font</div><div class="scroller">${FONTS.map(([n, , short]) => `<button class="chip" data-font="${n}" style="font-family:${esc(fontCss(n))}" aria-pressed="${n === e.font}">${short}</button>`).join("")}</div></div>
    ${slider("Size", "fs", 2, 40, 0.5, e.fs, (v) => Math.round(v * 10) / 10)}
    <div class="group"><div class="label">Color</div>${swatchRow(TEXT_COLORS, e.c, "color")}</div>
    <div class="group"><div class="label">Style</div><div class="seg">
      <button data-align="left" aria-pressed="${e.a === "left"}" aria-label="Align left">${icon("alignL")}</button>
      <button data-align="center" aria-pressed="${e.a === "center"}" aria-label="Center">${icon("alignC")}</button>
      <button data-align="right" aria-pressed="${e.a === "right"}" aria-label="Align right">${icon("alignR")}</button>
      <button data-bold aria-pressed="${(e.wt || 400) >= 700}" style="font-weight:800">B</button>
      <button data-shadow aria-pressed="${!!e.shadow}">Shadow</button>
    </div></div>
    ${slider("Opacity", "op", 0.1, 1, 0.05, e.op ?? 1, (v) => Math.round(v * 100) + "%")}
    ${layerActions()}`;
}
function photoPanel(e) {
  const f = e.filter || {};
  const thumb = e.src;
  return `<div class="insp-title">Photo</div>
    <div class="grid-actions">
      <button class="action" data-act="crop">${icon("crop")}Crop</button>
      <button class="action" data-act="flipH" aria-pressed="${!!e.fh}">${icon("flipH")}Flip</button>
      <button class="action" data-act="flipV" aria-pressed="${!!e.fv}">${icon("flipV")}Flip up</button>
      <button class="action" data-act="rot90">${icon("rotate")}Rotate</button>
    </div>
    <div class="group"><div class="label">Filter</div><div class="filters">${Object.keys(FILTERS).map((k) => `<button class="filter" data-preset="${k}" aria-pressed="${(f.preset || "none") === k}"><span style="background-image:url(${thumb});filter:${FILTERS[k]}"></span>${FILTER_NAMES[k]}</button>`).join("")}</div></div>
    <div class="group"><div class="label">Shape</div><div class="seg">
      <button data-shape="rect" aria-pressed="${e.shape === "rect"}">Square</button>
      <button data-shape="round" aria-pressed="${e.shape === "round"}">Rounded</button>
      <button data-shape="circle" aria-pressed="${e.shape === "circle"}">Circle</button>
    </div></div>
    <div class="group"><div class="label">Frame</div><div class="seg">
      <button data-frame="" aria-pressed="${!e.frame}">None</button>
      <button data-frame="border" aria-pressed="${e.frame === "border"}">Border</button>
      <button data-frame="polaroid" aria-pressed="${e.frame === "polaroid"}">Polaroid</button>
    </div></div>
    ${slider("Brightness", "b", 0.5, 1.5, 0.02, f.b ?? 1, (v) => Math.round((v - 1) * 100))}
    ${slider("Contrast", "c", 0.5, 1.5, 0.02, f.c ?? 1, (v) => Math.round((v - 1) * 100))}
    ${slider("Saturation", "s", 0, 2, 0.02, f.s ?? 1, (v) => Math.round((v - 1) * 100))}
    ${slider("Size", "w", 8, 160, 1, e.w, (v) => Math.round(v) + "%")}
    ${slider("Opacity", "op", 0.1, 1, 0.05, e.op ?? 1, (v) => Math.round(v * 100) + "%")}
    <button class="btn" data-act="replace">${icon("replace")}Replace photo</button>
    ${layerActions()}`;
}

function wireInspector(box, e) {
  box.onclick = (ev) => {
    const t = ev.target.closest("button"); if (!t) return;
    const d = t.dataset;
    if (d.bg !== undefined) { mark(); sideData().bg = d.bg; cardEl.style.background = d.bg; save(); return refreshPressed(box, "bg", d.bg); }
    if (d.theme) { mark(); S.card.theme = d.theme; applyTheme(d.theme); save(); return refreshPressed(box, "theme", d.theme); }
    if (d.fx) { mark(); S.card.fx = d.fx; FX.set(d.fx); save(); return refreshPressed(box, "fx", d.fx); }
    if (!e) return;
    if (d.font) { update({ font: d.font }); return refreshPressed(box, "font", d.font); }
    if (d.color) { update({ c: d.color }); return refreshPressed(box, "color", d.color); }
    if (d.align) { update({ a: d.align }); return refreshPressed(box, "align", d.align); }
    if (d.bold !== undefined) { update({ wt: (e.wt || 400) >= 700 ? 400 : 700 }); t.setAttribute("aria-pressed", e.wt >= 700); return; }
    if (d.shadow !== undefined) { update({ shadow: !e.shadow }); t.setAttribute("aria-pressed", !!e.shadow); return; }
    if (d.preset) { update({ filter: Object.assign({}, e.filter, { preset: d.preset }) }); return refreshPressed(box, "preset", d.preset); }
    if (d.shape) { mark(); e.shape = d.shape; if (d.shape === "circle") squareCrop(e); styleEl(nodeOf(e), e); save(); return refreshPressed(box, "shape", d.shape); }
    if (d.frame !== undefined) { update({ frame: d.frame }); return refreshPressed(box, "frame", d.frame); }
    switch (d.act) {
      case "edit": startEditing(e.id); break;
      case "del": removeSelected(); break;
      case "dup": duplicateSelected(); break;
      case "up": reorder(1); break;
      case "down": reorder(-1); break;
      case "crop": openCropper(e); break;
      case "replace": pickPhoto(e.id); break;
      case "flipH": update({ fh: !e.fh }); t.setAttribute("aria-pressed", e.fh); break;
      case "flipV": update({ fv: !e.fv }); t.setAttribute("aria-pressed", e.fv); break;
      case "rot90": update({ rot: snapAngle((e.rot || 0) + 90) }); break;
    }
  };
  box.oninput = (ev) => {
    const t = ev.target;
    if (t.dataset.range) {
      const k = t.dataset.range, v = +t.value;
      if (["b", "c", "s"].includes(k)) update({ filter: Object.assign({}, e.filter, { [k]: v }) }, "r-" + k);
      else update({ [k]: v }, "r-" + k);
      const out = box.querySelector(`[data-out="${k}"]`);
      if (out) out.textContent = ({ fs: (x) => Math.round(x * 10) / 10, op: (x) => Math.round(x * 100) + "%", w: (x) => Math.round(x) + "%" }[k] || ((x) => Math.round((x - 1) * 100)))(v);
    }
    if (t.matches("[data-bg-custom]")) { mark("bgc"); sideData().bg = t.value; cardEl.style.background = t.value; save(); }
    if (t.matches("[data-color-custom]") && e) update({ c: t.value }, "cc");
  };
}
const nodeOf = (e) => cardEl.querySelector(`.el[data-id="${e.id}"]`);
function refreshPressed(box, attr, val) {
  box.querySelectorAll(`[data-${attr}]`).forEach((b) => b.setAttribute("aria-pressed", b.dataset[attr] === val));
}

$("homeBtn").innerHTML = icon("home");
$("undoBtn").innerHTML = icon("undo");
$("redoBtn").innerHTML = icon("redo");
$("homeBtn").onclick = () => { stopEditing(); clearTimeout(saveTimer); S.card.updated = Date.now(); DB.put(S.card).then(showStart); };
$("undoBtn").onclick = undo;
$("redoBtn").onclick = redo;

/* =========================================================
   Cropper
   ========================================================= */
function openCropper(e) {
  const wrap = document.createElement("div");
  wrap.id = "cropper";
  wrap.innerHTML = `<header class="topbar"><button class="btn" data-c="cancel">Cancel</button><div class="spacer"></div><button class="btn" data-c="reset">Reset</button><button class="btn primary" data-c="done">Done</button></header>
    <div class="crop-stage"><div class="crop-img-wrap"><img alt="" draggable="false"><div class="crop-rect"><div class="crop-h nw" data-k="nw"></div><div class="crop-h ne" data-k="ne"></div><div class="crop-h sw" data-k="sw"></div><div class="crop-h se" data-k="se"></div></div></div></div>
    <div class="crop-aspects">${[["Free", 0], ["Square", 1], ["4:5", 4 / 5], ["3:2", 3 / 2], ["16:9", 16 / 9], ["Card", FORMATS[S.card.f]]].map(([l, v]) => `<button data-ar="${v}" aria-pressed="${l === "Free"}">${l}</button>`).join("")}</div>`;
  document.body.appendChild(wrap);
  const img = wrap.querySelector("img"), iw = wrap.querySelector(".crop-img-wrap"), rectEl = wrap.querySelector(".crop-rect"), stage = wrap.querySelector(".crop-stage");
  img.src = e.src;
  let c = Object.assign({}, e.crop), ar = e.shape === "circle" ? 1 : 0;
  if (ar) refreshPressedIn(wrap, "1");
  const fit = () => {
    const r = stage.getBoundingClientRect(), k = Math.min((r.width - 48) / e.nw, (r.height - 48) / e.nh);
    iw.style.width = e.nw * k + "px"; iw.style.height = e.nh * k + "px"; draw();
  };
  const draw = () => { Object.assign(rectEl.style, { left: c.x * 100 + "%", top: c.y * 100 + "%", width: c.w * 100 + "%", height: c.h * 100 + "%" }); };
  // ar is width/height in pixels; convert to normalized units
  const normAr = () => (ar ? ar * (e.nh / e.nw) : 0);
  const applyAr = () => {
    const na = normAr(); if (!na) return;
    const cx = c.x + c.w / 2, cy = c.y + c.h / 2;
    let w = c.w, h = w / na;
    if (h > 1) { h = 1; w = h * na; }
    if (w > 1) { w = 1; h = w / na; }
    c = { w, h, x: clamp(cx - w / 2, 0, 1 - w), y: clamp(cy - h / 2, 0, 1 - h) };
    draw();
  };
  fit(); addEventListener("resize", fit);
  let d = null;
  rectEl.addEventListener("pointerdown", (ev) => {
    ev.preventDefault(); ev.stopPropagation();
    const r = iw.getBoundingClientRect();
    d = { k: ev.target.dataset.k || "move", px: ev.clientX, py: ev.clientY, c0: Object.assign({}, c), r };
    rectEl.setPointerCapture(ev.pointerId);
  });
  rectEl.addEventListener("pointermove", (ev) => {
    if (!d) return;
    const dx = (ev.clientX - d.px) / d.r.width, dy = (ev.clientY - d.py) / d.r.height, o = d.c0, MIN = 0.05;
    if (d.k === "move") { c.x = clamp(o.x + dx, 0, 1 - o.w); c.y = clamp(o.y + dy, 0, 1 - o.h); return draw(); }
    let x1 = o.x, y1 = o.y, x2 = o.x + o.w, y2 = o.y + o.h;
    if (d.k.includes("w")) x1 = clamp(o.x + dx, 0, x2 - MIN);
    if (d.k.includes("e")) x2 = clamp(x2 + dx, x1 + MIN, 1);
    if (d.k.includes("n")) y1 = clamp(o.y + dy, 0, y2 - MIN);
    if (d.k.includes("s")) y2 = clamp(y2 + dy, y1 + MIN, 1);
    const na = normAr();
    if (na) {
      let w = x2 - x1, h = w / na;
      const maxH = d.k.includes("n") ? y2 : 1 - y1;
      if (h > maxH) { h = maxH; w = h * na; }
      if (d.k.includes("w")) x1 = x2 - w; else x2 = x1 + w;
      if (d.k.includes("n")) y1 = y2 - h; else y2 = y1 + h;
    }
    c = { x: x1, y: y1, w: x2 - x1, h: y2 - y1 };
    draw();
  });
  rectEl.addEventListener("pointerup", () => (d = null));
  wrap.addEventListener("click", (ev) => {
    const b = ev.target.closest("button"); if (!b) return;
    if (b.dataset.ar !== undefined) { ar = +b.dataset.ar; refreshPressedIn(wrap, b.dataset.ar); if (!ar) return; if (c.w === 1 && c.h === 1) c = { x: 0, y: 0, w: 1, h: 1 }; applyAr(); return; }
    if (b.dataset.c === "reset") { c = { x: 0, y: 0, w: 1, h: 1 }; applyAr(); draw(); return; }
    if (b.dataset.c === "done") { mark(); e.crop = c; styleEl(nodeOf(e), e); save(); }
    removeEventListener("resize", fit); wrap.remove();
  });
}
function refreshPressedIn(wrap, v) { wrap.querySelectorAll("[data-ar]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.ar === String(v))); }

/* =========================================================
   Image export: draw a side onto a canvas
   ========================================================= */
async function renderPNG(card, sideKey, W = 1600) {
  await document.fonts.ready;
  const H = Math.round(W / FORMATS[card.f]);
  const cv = document.createElement("canvas"); cv.width = W; cv.height = H;
  const ctx = cv.getContext("2d");
  const side = card[sideKey];
  paintBg(ctx, side.bg, W, H);
  for (const e of side.els) {
    ctx.save();
    ctx.translate((e.x / 100) * W, (e.y / 100) * H);
    ctx.rotate(((e.rot || 0) * Math.PI) / 180);
    ctx.globalAlpha = e.op ?? 1;
    if (e.type === "text") drawText(ctx, e, W);
    else await drawPhoto(ctx, e, W);
    ctx.restore();
  }
  return new Promise((res) => cv.toBlob(res, "image/png"));
}
function paintBg(ctx, bg, W, H) {
  const m = /linear-gradient\((\d+)deg,\s*(#[0-9a-f]+),\s*(#[0-9a-f]+)\)/i.exec(bg);
  if (!m) { ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H); return; }
  const a = (+m[1] * Math.PI) / 180, len = Math.abs(W * Math.sin(a)) + Math.abs(H * Math.cos(a));
  const dx = (Math.sin(a) * len) / 2, dy = (-Math.cos(a) * len) / 2;
  const g = ctx.createLinearGradient(W / 2 - dx, H / 2 - dy, W / 2 + dx, H / 2 + dy);
  g.addColorStop(0, m[2]); g.addColorStop(1, m[3]);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
}
function drawText(ctx, e, W) {
  const size = (e.fs / 100) * W, lh = size * 1.15;
  ctx.font = `${e.wt || 400} ${size}px ${fontCss(e.font)}`;
  ctx.fillStyle = e.c; ctx.textBaseline = "middle";
  const maxW = 0.92 * W - size * 0.5;
  const lines = [];
  for (const para of e.t.split("\n")) {
    let line = "";
    for (const word of para.split(/(\s+)/)) {
      const test = line + word;
      if (line && ctx.measureText(test.trimEnd()).width > maxW) { lines.push(line.trimEnd()); line = word.trimStart(); } else line = test;
    }
    lines.push(line);
  }
  const bw = Math.max(...lines.map((l) => ctx.measureText(l).width));
  ctx.textAlign = e.a;
  const x = e.a === "left" ? -bw / 2 : e.a === "right" ? bw / 2 : 0;
  if (e.shadow) { ctx.shadowColor = "rgba(0,0,0,.35)"; ctx.shadowBlur = W * 0.016; ctx.shadowOffsetY = W * 0.004; }
  lines.forEach((l, i) => ctx.fillText(l, x, (i - (lines.length - 1) / 2) * lh));
}
function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  if (ctx.roundRect) ctx.roundRect(x, y, w, h, r); else ctx.rect(x, y, w, h);
}
async function drawPhoto(ctx, e, W) {
  const img = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = e.src; });
  const ew = (e.w / 100) * W;
  const fr = e.frame, pad = fr ? ew * 0.04 : 0, padB = fr === "polaroid" ? ew * 0.16 : pad;
  const iw = ew - pad * 2, ih = iw / imgAspect(e), eh = ih + pad + padB;
  const rad = e.shape === "circle" ? null : e.shape === "round" ? ew * 0.08 : 0;
  if (fr) {
    ctx.save();
    ctx.shadowColor = "rgba(0,0,0,.18)"; ctx.shadowBlur = W * 0.02; ctx.shadowOffsetY = W * 0.006;
    ctx.fillStyle = "#fff";
    if (rad === null) { ctx.beginPath(); ctx.ellipse(0, 0, ew / 2, eh / 2, 0, 0, Math.PI * 2); } else roundRect(ctx, -ew / 2, -eh / 2, ew, eh, rad);
    ctx.fill(); ctx.restore();
  }
  const top = -eh / 2 + pad;
  ctx.save();
  if (rad === null) { ctx.beginPath(); ctx.ellipse(0, top + ih / 2, iw / 2, ih / 2, 0, 0, Math.PI * 2); } else roundRect(ctx, -iw / 2, top, iw, ih, rad && rad * (iw / ew));
  ctx.clip();
  ctx.translate(0, top + ih / 2);
  ctx.scale(e.fh ? -1 : 1, e.fv ? -1 : 1);
  ctx.filter = photoFilter(e) || "none";
  const sx = e.crop.x * img.naturalWidth, sy = e.crop.y * img.naturalHeight, sw = e.crop.w * img.naturalWidth, sh = e.crop.h * img.naturalHeight;
  ctx.drawImage(img, sx, sy, sw, sh, -iw / 2, -ih / 2, iw, ih);
  ctx.restore();
}
async function saveImages(card, name) {
  toast("Making your images...");
  const files = [];
  for (const k of ["front", "back"]) {
    const blob = await renderPNG(card, k);
    files.push(new File([blob], `${name || "card"}-${k}.png`, { type: "image/png" }));
  }
  if (navigator.canShare && matchMedia("(pointer: coarse)").matches && navigator.canShare({ files })) {
    try { await navigator.share({ files }); return; } catch (err) { if (err.name === "AbortError") return; }
  }
  for (const f of files) {
    const a = document.createElement("a"); a.href = URL.createObjectURL(f); a.download = f.name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    await new Promise((r) => setTimeout(r, 300));
  }
  toast("Saved the front and back");
}

/* =========================================================
   Links: upload to Blob, or pack into the #hash when there are no photos
   ========================================================= */
const b64u = (bytes) => { let s = ""; for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000)); return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); };
const unb64u = (str) => Uint8Array.from(atob(str.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0));
const pipe = async (bytes, stream) => new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(stream)).arrayBuffer());
async function encodeHash(obj) {
  const bytes = new TextEncoder().encode(JSON.stringify(obj));
  if ("CompressionStream" in window) { try { return "z" + b64u(await pipe(bytes, new CompressionStream("deflate-raw"))); } catch (e) {} }
  return "j" + b64u(bytes);
}
async function decodeHash(code) {
  const bytes = unb64u(code.slice(1));
  const raw = code[0] === "z" ? await pipe(bytes, new DecompressionStream("deflate-raw")) : bytes;
  return JSON.parse(new TextDecoder().decode(raw));
}
const hasPhotos = (c) => [...c.front.els, ...c.back.els].some((e) => e.type === "image");

let published = { sig: null, base: null };
async function publish() {
  const data = shareable(S.card);
  const json = JSON.stringify(data);
  if (published.sig === json) return published.base;
  let base;
  try {
    const r = await fetch("/api/save", { method: "POST", headers: { "content-type": "application/json" }, body: json });
    if (!r.ok) throw new Error((await r.json().catch(() => ({}))).error || "save failed");
    const { id } = await r.json();
    base = `${location.origin}/?id=${id}`;
  } catch (err) {
    if (hasPhotos(data)) throw err;
    base = `${location.origin}/#c=${await encodeHash(data)}`;
  }
  published = { sig: json, base };
  return base;
}
function linkFor(base, friend) {
  const parts = [];
  if (friend && friend.name) parts.push("to=" + encodeURIComponent(friend.name));
  if (friend && friend.note) parts.push("n=" + encodeURIComponent(friend.note));
  if (!parts.length) return base;
  return base + (base.includes("#") ? "&" : "#") + parts.join("&");
}

/* =========================================================
   Send sheet
   ========================================================= */
function openSend() {
  stopEditing(); select(null);
  const c = S.card;
  if (!c.friends || !c.friends.length) c.friends = [{ id: uid(), name: "", email: "", note: "" }];
  const wrap = document.createElement("div");
  wrap.className = "sheet-wrap";
  wrap.innerHTML = `<div class="sheet" role="dialog" aria-label="Send your card">
    <div class="sheet-head"><h2>Send your card</h2><button class="btn ghost icon-only" data-s="close" aria-label="Close">${icon("close")}</button></div>
    <div class="box"><label class="field">From<input class="input" data-s="from" placeholder="Your name" maxlength="40" value="${esc(c.from || "")}"></label></div>
    <div class="group"><div class="label">Who's it for?</div>
      <p class="hint">Add each friend to give them their own link with their name on the cover and an optional personal note. Leave the name blank for one link that works for everyone.</p>
      <div data-s="friends" style="display:flex;flex-direction:column;gap:10px"></div>
      <button class="btn" data-s="add">+ Add a friend</button>
    </div>
    <div class="group"><div class="label">Image</div>
      <button class="btn" data-s="img">Save the front and back as images</button>
      <p class="hint">Want a completely different card for someone? Go to All cards and make a copy of this one.</p>
    </div>
  </div>`;
  document.body.appendChild(wrap);
  const list = wrap.querySelector('[data-s="friends"]');
  const renderFriends = () => {
    list.innerHTML = c.friends.map((f) => `<div class="friend" data-f="${f.id}">
      <div class="row"><input class="input" data-k="name" placeholder="Name (e.g. Sam)" maxlength="40" value="${esc(f.name)}">${c.friends.length > 1 ? `<button class="btn ghost icon-only" data-a="rm" aria-label="Remove">${icon("close")}</button>` : ""}</div>
      <input class="input" data-k="email" type="email" placeholder="Email (optional)" value="${esc(f.email)}">
      <textarea class="input" data-k="note" placeholder="Personal note just for them (optional)" maxlength="400">${esc(f.note)}</textarea>
      <div class="acts"><button class="btn primary sm" data-a="copy">Copy link</button><button class="btn sm" data-a="email">Email</button>${navigator.share ? '<button class="btn sm" data-a="share">Share</button>' : ""}<button class="btn sm" data-a="open">Open</button></div>
    </div>`).join("");
  };
  renderFriends();
  wrap.addEventListener("input", (ev) => {
    const t = ev.target;
    if (t.dataset.s === "from") { c.from = t.value; save(); return; }
    const row = t.closest(".friend"); if (!row) return;
    const f = c.friends.find((x) => x.id === row.dataset.f); f[t.dataset.k] = t.value; save();
  });
  wrap.addEventListener("click", async (ev) => {
    if (ev.target === wrap) return wrap.remove();
    const b = ev.target.closest("button"); if (!b) return;
    if (b.dataset.s === "close") return wrap.remove();
    if (b.dataset.s === "add") { c.friends.push({ id: uid(), name: "", email: "", note: "" }); renderFriends(); save(); list.lastElementChild.querySelector("input").focus(); return; }
    if (b.dataset.s === "img") return saveImages(shareable(c), "card");
    const row = b.closest(".friend"); if (!row) return;
    const f = c.friends.find((x) => x.id === row.dataset.f);
    if (b.dataset.a === "rm") { c.friends = c.friends.filter((x) => x !== f); renderFriends(); save(); return; }
    // Safari only allows clipboard and share in the tap itself, so start them before the upload finishes
    const linkP = publish().then((base) => linkFor(base, f));
    linkP.catch(() => {});
    const label = b.textContent; b.disabled = true; b.textContent = "...";
    try {
      if (b.dataset.a === "copy") {
        if (navigator.clipboard && window.ClipboardItem) {
          await navigator.clipboard.write([new ClipboardItem({ "text/plain": linkP.then((l) => new Blob([l], { type: "text/plain" })) })]);
        } else await navigator.clipboard.writeText(await linkP);
        toast(f.name ? `Link for ${f.name} copied` : "Link copied");
      } else if (b.dataset.a === "share") {
        const link = await linkP;
        await navigator.share({ title: "A card for you", text: f.name ? `${f.name}, I made you a card` : "I made you a card", url: link }).catch(() => {});
      } else if (b.dataset.a === "email") {
        const link = await linkP;
        const subject = c.from ? `A card from ${c.from}` : "I made you a card";
        const body = `${f.name ? f.name + ", I" : "I"} made you a card. Open it here:\n\n${link}\n`;
        location.href = `mailto:${encodeURIComponent(f.email || "")}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      } else if (b.dataset.a === "open") {
        window.open(await linkP, "_blank");
      }
    } catch (err) {
      toast(hasPhotos(c) ? "Couldn't upload the photos. Check your connection and try again." : "Couldn't make the link. Try again.");
    } finally { b.disabled = false; b.textContent = label; }
  });
}
$("sendBtn").onclick = openSend;
$("previewBtn").onclick = () => { stopEditing(); select(null); openViewer(shareable(S.card), { name: (S.card.friends[0] || {}).name, note: (S.card.friends[0] || {}).note }, true); };

/* =========================================================
   Viewer
   ========================================================= */
const flipper = $("flipper");
let V = null;
function openViewer(card, who, fromEditor) {
  V = { card, who: who || {}, flipped: false, fromEditor, turned: false };
  applyTheme(card.theme || "lavender"); FX.set(card.fx || "none");
  show($("viewer"), true);
  if (fromEditor) show($("editor"), false);
  show($("vClose"), !!fromEditor);
  show($("vMake"), !fromEditor);
  $("vKicker").textContent = card.from ? `From ${card.from}` : "You got a card";
  $("vTitle").textContent = V.who.name ? `For ${V.who.name}` : "A card for you";
  $("vNote").textContent = V.who.note || "";
  paintSide($("vFront"), card.front, false);
  paintSide($("vBack"), card.back, false);
  ["vHead", "vNote", "vActions"].forEach((id) => $(id).classList.remove("show"));
  show($("tapHint"), true);
  layoutViewer();
  flipper.style.transition = "none";
  flipper.classList.remove("in");
  flipper.style.transform = "";
  void flipper.offsetWidth;
  // the portfolio's flip-in: swing from -15deg to flat over 1.1s
  requestAnimationFrame(() => {
    flipper.style.transition = "transform 1.1s ease-in-out, opacity .6s ease";
    flipper.classList.add("in");
    flipper.style.transform = "rotateY(0deg)";
    $("vHead").classList.add("show");
    setTimeout(() => $("vActions").classList.add("show"), 700);
  });
}
function layoutViewer() {
  if (!V) return;
  const w = Math.min(innerWidth - 40, 620), h = innerHeight - 280;
  const cw = fitCard($("vFront"), V.card.f, w, Math.max(200, h));
  fitCard($("vBack"), V.card.f, cw, 99999);
  flipper.style.width = $("vFront").style.width;
  flipper.style.height = $("vFront").style.height;
}
function turn() {
  if (!V) return;
  V.flipped = !V.flipped;
  flipper.style.transition = "transform 1.1s ease-in-out";
  flipper.style.transform = `rotateY(${V.flipped ? 180 : 0}deg)`;
  show($("tapHint"), false);
  if (!V.turned) { V.turned = true; if (!reduced) setTimeout(confetti, 550); setTimeout(() => $("vNote").classList.add("show"), 900); }
}
flipper.addEventListener("click", turn);
$("vTurn").onclick = turn;
$("vSave").onclick = () => saveImages(V.card, "card");
$("vClose").onclick = () => { show($("viewer"), false); show($("editor"), true); V = null; layoutEditor(); renderSideToggle(); if (S.card) { applyTheme(S.card.theme); FX.set(S.card.fx || "none"); } };
// lean toward the pointer, up to 10deg, like the portfolio cards
flipper.addEventListener("pointermove", (ev) => {
  if (!V || ev.pointerType !== "mouse" || isTurning()) return;
  const r = flipper.getBoundingClientRect();
  const ry = clamp(((ev.clientX - r.left) / r.width) * 20 - 10, -10, 10);
  const rx = clamp(10 - ((ev.clientY - r.top) / r.height) * 20, -10, 10);
  flipper.style.transition = "transform .25s ease-out";
  flipper.style.transform = `rotateX(${rx}deg) rotateY(${(V.flipped ? 180 : 0) + (V.flipped ? -ry : ry)}deg)`;
});
flipper.addEventListener("pointerleave", () => { if (!V) return; flipper.style.transition = "transform .5s ease-out"; flipper.style.transform = `rotateY(${V.flipped ? 180 : 0}deg)`; });
let turnStarted = 0;
flipper.addEventListener("click", () => (turnStarted = Date.now()), true);
const isTurning = () => Date.now() - turnStarted < 1100;
function confetti() {
  const colors = ["#ff5a36", "#f4c430", "#2f6bff", "#2f9e6e", "#e05aa8", "#7b5cff"];
  for (let i = 0; i < 54; i++) {
    const p = document.createElement("div");
    p.className = "confetti";
    const ang = Math.random() * Math.PI * 2, dist = 180 + Math.random() * 280;
    p.style.setProperty("--dx", Math.cos(ang) * dist + "px");
    p.style.setProperty("--dy", Math.sin(ang) * dist + 140 + "px");
    p.style.setProperty("--r", Math.random() * 720 - 360 + "deg");
    p.style.background = colors[i % colors.length];
    p.style.animationDelay = Math.random() * 120 + "ms";
    $("viewer").appendChild(p);
    setTimeout(() => p.remove(), 2200);
  }
}

/* =========================================================
   Start screen
   ========================================================= */
async function showStart() {
  S.card = null;
  show($("editor"), false); show($("viewer"), false); show($("start"), true);
  applyTheme("lavender"); FX.set("sparkles");
  const drafts = (await DB.all()).sort((a, b) => b.updated - a.updated);
  show($("draftsWrap"), drafts.length > 0);
  const host = $("drafts");
  host.innerHTML = "";
  drafts.forEach((d) => {
    const item = document.createElement("div");
    item.className = "draft";
    item.innerHTML = `<button class="thumb" aria-label="Open card"><div class="card"></div></button><div class="meta"><span>${new Date(d.updated).toLocaleDateString(undefined, { month: "short", day: "numeric" })}</span><span><button data-d="copy">Copy</button><button data-d="del">Delete</button></span></div>`;
    const mini = item.querySelector(".card");
    paintSide(mini, d.front, false);
    host.appendChild(item);
    requestAnimationFrame(() => { const r = item.querySelector(".thumb").getBoundingClientRect(); fitCard(mini, d.f, r.width - 28, r.height - 28); });
    item.querySelector(".thumb").onclick = () => openEditor(d);
    item.querySelector('[data-d="copy"]').onclick = async () => { const c = JSON.parse(JSON.stringify(d)); c.id = uid(); c.updated = Date.now(); c.friends = []; await DB.put(c); showStart(); toast("Made a copy"); };
    const del = item.querySelector('[data-d="del"]');
    del.onclick = async () => {
      if (!del.dataset.armed) { del.dataset.armed = "1"; del.textContent = "Tap to confirm"; setTimeout(() => { delete del.dataset.armed; del.textContent = "Delete"; }, 2500); return; }
      await DB.del(d.id); showStart();
    };
  });
}
document.querySelectorAll(".format").forEach((b) => (b.onclick = () => openEditor(newCard(b.dataset.format))));

/* =========================================================
   Misc
   ========================================================= */
let toastTimer;
function toast(msg) {
  let t = document.querySelector(".toast");
  if (!t) { t = document.createElement("div"); t.className = "toast"; document.body.appendChild(t); }
  t.textContent = msg;
  requestAnimationFrame(() => t.classList.add("show"));
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("show"), 2200);
}
new ResizeObserver(() => { if (!$("editor").hidden) { layoutEditor(); renderSideToggle(); } }).observe(holder);
addEventListener("resize", layoutViewer);
addEventListener("hashchange", () => { if (/[#&]c=/.test(location.hash)) location.reload(); });

/* =========================================================
   Boot: a card link opens the viewer, anything else opens the start screen
   ========================================================= */
async function boot() {
  const q = new URLSearchParams(location.search);
  const h = new URLSearchParams(location.hash.slice(1));
  const who = { name: h.get("to") || "", note: h.get("n") || "" };
  const id = q.get("id"), code = h.get("c");
  if (id || code) {
    show($("loading"), true);
    try {
      let data;
      if (id) {
        const r = await fetch(`/api/card?id=${encodeURIComponent(id)}`);
        if (!r.ok) throw new Error("not found");
        data = await r.json();
      } else data = await decodeHash(code);
      if (!who.name && data.to) who.name = data.to; // v1 links kept the name inside
      await document.fonts.ready;
      show($("loading"), false);
      openViewer(upgrade(data), who, false);
      return;
    } catch (e) {
      show($("loading"), false);
      toast("That card link didn't open. Ask for a new one.");
    }
  }
  showStart();
}
boot();
})();
