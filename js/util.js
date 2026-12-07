// Small helpers shared by every file.

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

function esc(s) {
  return String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

// Icons come from Phosphor (phosphoricons.com).
const ic = (name, weight = "bold") => `<i class="ph${weight === "regular" ? "" : "-" + weight} ph-${name}"></i>`;

// A tiny Markdown: **bold**, *em*, `code`, [text](url), ==highlight==.
function md(s) {
  if (s == null) return "";
  // Take code spans out first (so ** inside code stays literal), format the rest, then put code back.
  const codes = [];
  const text = String(s).replace(/`([^`]+)`/g, (_, c) => { codes.push(c); return `\u0000${codes.length - 1}\u0000`; });
  return esc(text)
    .replace(/\*\*(.+?)\*\*/g, "<b>$1</b>")
    .replace(/==(.+?)==/g, "<mark>$1</mark>")
    .replace(/(^|[^*])\*(?!\s)(.+?)\*/g, "$1<em>$2</em>")
    .replace(/\[([^\]]+)\]\((https?:[^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>')
    .replace(/\u0000(\d+)\u0000/g, (_, i) => `<code class="ic">${esc(codes[+i])}</code>`);
}

// Syntax highlight a code string with CodeMirror's runMode (no editor).
function hl(code, mode = "text/typescript") {
  const out = document.createElement("div");
  if (window.CodeMirror && CodeMirror.runMode) {
    CodeMirror.runMode(code, mode, out);
    return out.innerHTML;
  }
  return esc(code);
}

function codeBlock(code, opts = {}) {
  const lines = code.split("\n");
  const html = hl(code, opts.mode).split("\n");
  const nums = opts.numbers !== false && lines.length > 1;
  return `<div class="codeblock${opts.cls ? " " + opts.cls : ""}">${opts.label ? `<div class="cb-label">${esc(opts.label)}</div>` : ""}<pre class="cm-s-forge">${html
    .map((l, i) => `<span class="cb-line${(opts.mark || []).includes(i + 1) ? " marked" : ""}">${nums ? `<span class="cb-n">${i + 1}</span>` : ""}<span class="cb-c">${l || " "}</span></span>`)
    .join("")}</pre></div>`;
}

// ───────────────────────── Progress store ─────────────────────────
const Store = {
  key: "blueprint",
  data: null,
  load() {
    let d = {};
    try { d = JSON.parse(localStorage.getItem(this.key) || localStorage.getItem("forgeweb") || "{}"); } catch (e) {}
    this.data = Object.assign({ xp: 0, streak: 0, lastDay: null, lessons: {}, quiz: {}, project: {}, theme: null, narrate: false }, d);
    return this.data;
  },
  save() {
    try { localStorage.setItem(this.key, JSON.stringify(this.data)); } catch (e) {}
    updateStats();
  },
  addXP(n) {
    this.data.xp += n;
    const today = new Date().toDateString();
    if (this.data.lastDay !== today) {
      const y = new Date(Date.now() - 864e5).toDateString();
      this.data.streak = this.data.lastDay === y ? this.data.streak + 1 : 1;
      this.data.lastDay = today;
    }
    this.save();
    const el = $("#xp");
    if (el) { el.parentElement.classList.remove("bump"); void el.offsetWidth; el.parentElement.classList.add("bump"); }
  },
};
Store.load();

function updateStats() {
  const x = $("#xp"), s = $("#streak");
  if (x) x.textContent = Store.data.xp;
  if (s) s.textContent = Store.data.streak;
}

let toastTimer;
function toast(msg, kind = "") {
  const t = $("#toast");
  t.className = "toast show " + kind;
  t.innerHTML = msg;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => (t.className = "toast"), 2600);
}

// Little burst of squares when something is finished.
function confetti(x = innerWidth / 2, y = innerHeight / 3) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const colors = ["var(--blue)", "var(--ink)", "var(--red)", "var(--marker)"];
  for (let i = 0; i < 28; i++) {
    const p = document.createElement("span");
    p.className = "confetti";
    p.style.left = x + "px";
    p.style.top = y + "px";
    p.style.background = colors[i % colors.length];
    const a = Math.random() * Math.PI * 2, d = 80 + Math.random() * 160;
    p.style.setProperty("--dx", Math.cos(a) * d + "px");
    p.style.setProperty("--dy", Math.sin(a) * d - 60 + "px");
    p.style.setProperty("--r", Math.random() * 540 + "deg");
    document.body.appendChild(p);
    setTimeout(() => p.remove(), 1100);
  }
}

function shuffle(a) {
  a = a.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
