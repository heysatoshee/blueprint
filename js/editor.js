// A code editor that talks to the TypeScript compiler.
// - Red wavy lines under errors, as you type.
// - Hover any name to see its type, like in VS Code.

const Tip = {
  el: null,
  show(html, x, y, kind = "") {
    this.el = this.el || document.getElementById("tip");
    const t = this.el;
    t.className = "type-tip " + kind;
    t.innerHTML = html;
    t.hidden = false;
    const r = t.getBoundingClientRect();
    let left = Math.min(x, innerWidth - r.width - 12);
    let top = y - r.height - 10;
    if (top < 60) top = y + 22;
    t.style.left = Math.max(8, left) + "px";
    t.style.top = top + "px";
  },
  hide() { if (this.el) this.el.hidden = true; },
};

function typeTipHTML(info) {
  return `<div class="tt-type">${hl(info.text)}</div>${info.doc ? `<div class="tt-doc">${esc(info.doc)}</div>` : ""}`;
}
function errTipHTML(d) {
  return `<div class="tt-err-k">${ic("x-circle", "fill")} Error TS${d.code}</div>${d.plain ? `<div class="tt-plain">${md(d.plain)}</div>` : ""}<div class="tt-raw">${esc(d.message)}</div>`;
}

function TSEditor(host, opts = {}) {
  const cm = CodeMirror(host, {
    value: opts.code || "",
    mode: "text/typescript",
    theme: "forge",
    lineNumbers: opts.lineNumbers !== false,
    matchBrackets: true,
    autoCloseBrackets: !opts.readOnly,
    readOnly: opts.readOnly ? "nocursor" : false,
    tabSize: 2,
    indentUnit: 2,
    indentWithTabs: false,
    lineWrapping: false,
    viewportMargin: Infinity,
    gutters: ["CodeMirror-linenumbers", "ts-gutter"],
    extraKeys: {
      "Cmd-Enter": () => opts.onRun && opts.onRun(),
      "Ctrl-Enter": () => opts.onRun && opts.onRun(),
      "Cmd-/": "toggleComment",
      "Ctrl-/": "toggleComment",
      Tab: (c) => (c.somethingSelected() ? c.indentSelection("add") : c.replaceSelection("  ", "end")),
    },
  });
  if (opts.height) cm.setSize(null, opts.height);
  host.classList.add("ts-editor");
  if (opts.readOnly) host.classList.add("readonly");

  let diags = [];
  let marks = [];
  let timer = null;
  let alive = true;

  function paint() {
    marks.forEach((m) => m.clear());
    marks = [];
    cm.clearGutter("ts-gutter");
    const doc = cm.getDoc();
    for (const d of diags) {
      const from = doc.posFromIndex(d.start);
      const to = doc.posFromIndex(d.start + Math.max(1, d.length));
      marks.push(doc.markText(from, to, { className: "ts-err" }));
      const g = document.createElement("span");
      g.className = "ts-gut";
      g.title = d.message;
      cm.setGutterMarker(from.line, "ts-gutter", g);
    }
  }

  function check() {
    if (!alive || TSEngine.state !== "ready" || opts.check === false) return;
    diags = TSEngine.check(cm.getValue());
    paint();
    opts.onDiagnostics && opts.onDiagnostics(diags);
  }

  const schedule = () => { clearTimeout(timer); timer = setTimeout(check, 280); };
  cm.on("change", () => {
    opts.onChange && opts.onChange(cm.getValue());
    schedule();
  });

  const onReady = (s) => s === "ready" && check();
  TSEngine.listeners.add(onReady);
  TSEngine.load().then(check).catch(() => {});

  // Hover: show the type, or the error under the mouse.
  let hoverTimer;
  const wrap = cm.getWrapperElement();
  wrap.addEventListener("mousemove", (e) => {
    clearTimeout(hoverTimer);
    hoverTimer = setTimeout(() => {
      const p = cm.coordsChar({ left: e.clientX, top: e.clientY }, "window");
      const c = cm.charCoords(p, "window");
      const lineText = cm.getLine(p.line) || "";
      if (p.outside || e.clientX > c.right + 8 || p.ch >= lineText.length + 1 || /^\s?$/.test(lineText.charAt(p.ch) || " ") && /^\s?$/.test(lineText.charAt(p.ch - 1) || " ")) return Tip.hide();
      const idx = cm.indexFromPos(p);
      const err = diags.find((d) => idx >= d.start && idx <= d.start + Math.max(1, d.length));
      if (err) return Tip.show(errTipHTML(err), e.clientX, c.top, "err");
      if (TSEngine.state !== "ready") return Tip.hide();
      const info = TSEngine.quickInfo(cm.getValue(), idx) || TSEngine.quickInfo(cm.getValue(), Math.max(0, idx - 1));
      if (info) Tip.show(typeTipHTML(info), e.clientX, c.top);
      else Tip.hide();
    }, 110);
  });
  wrap.addEventListener("mouseleave", () => { clearTimeout(hoverTimer); Tip.hide(); });

  return {
    cm,
    get diagnostics() { return diags; },
    getCode: () => cm.getValue(),
    setCode(v) { cm.setValue(v); cm.clearHistory(); },
    check,
    refresh: () => cm.refresh(),
    focus: () => cm.focus(),
    jump(line) { cm.focus(); cm.setCursor({ line: line - 1, ch: 0 }); cm.scrollIntoView({ line: line - 1, ch: 0 }, 60); },
    destroy() { alive = false; TSEngine.listeners.delete(onReady); Tip.hide(); },
  };
}

// The list of errors under an editor.
function diagListHTML(diags, { max = 6 } = {}) {
  if (!diags.length) return `<div class="diag-ok">${ic("check-circle", "fill")} No type errors</div>`;
  return `<ul class="diag-list">${diags
    .slice(0, max)
    .map(
      (d) => `<li data-line="${d.line}"><span class="diag-loc">L${d.line}</span><div><div class="diag-plain">${d.plain ? md(d.plain) : esc(d.message.split("\n")[0])}</div><div class="diag-raw">TS${d.code} · ${esc(d.message.split("\n")[0])}</div></div></li>`
    )
    .join("")}${diags.length > max ? `<li class="more">+ ${diags.length - max} more</li>` : ""}</ul>`;
}
