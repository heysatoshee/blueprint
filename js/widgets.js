// Interactive explainers. Many of them ask the real TypeScript compiler for answers,
// so what you see is exactly what TypeScript thinks.

const Widgets = {};

function waitTS(host) {
  if (TSEngine.state === "ready") return Promise.resolve(true);
  const note = document.createElement("div");
  note.className = "w-loading";
  note.innerHTML = `${ic("circle-notch")} Loading the TypeScript compiler…`;
  host.appendChild(note);
  return TSEngine.load().then(() => { note.remove(); return true; }).catch(() => { note.innerHTML = "The compiler did not load. Check your connection and reload."; return false; });
}

// ───────────────────────── erase: types disappear when TS becomes JS ─────────────────────────
// Mark type-only parts with ⟨ ⟩, for example: let age⟨: number⟩ = 30;
Widgets.erase = (host, p, ctx) => {
  const code = p.code;
  const html = code.split(/(⟨[\s\S]*?⟩)/g).map((part) => {
    if (part.startsWith("⟨")) return `<span class="er-type">${hl(part.slice(1, -1))}</span>`;
    return hl(part);
  }).join("");
  host.innerHTML = `<div class="w erase">
    <div class="w-bar"><span class="w-file"><b class="ext">.ts</b> TypeScript</span><div class="segctl"><button class="on" data-m="ts">TypeScript</button><button data-m="js">Compile to JavaScript</button></div></div>
    <pre class="er-code cm-s-forge">${html}</pre>
    <div class="er-legend"><span class="sw"></span> type information: only for the checker. It is removed before the code runs.</div>
  </div>`;
  const w = $(".erase", host);
  $$(".segctl button", host).forEach((b) => (b.onclick = () => {
    $$(".segctl button", host).forEach((x) => x.classList.toggle("on", x === b));
    w.classList.toggle("js", b.dataset.m === "js");
    $(".w-file", host).innerHTML = b.dataset.m === "js" ? `<b class="ext js">.js</b> JavaScript (what runs)` : `<b class="ext">.ts</b> TypeScript`;
    if (b.dataset.m === "js") ctx.complete && ctx.complete(3);
  }));
};

// ───────────────────────── infer: what type does TypeScript guess? ─────────────────────────
Widgets.infer = async (host, p, ctx) => {
  host.innerHTML = `<div class="w infer">
    <div class="inf-rows">${p.lines.map((l, i) => `<div class="inf-row" data-i="${i}"><pre class="cm-s-forge">${hl(l)}</pre><span class="inf-arrow">${ic("arrow-right")}</span><button class="inf-type btn ghost xs">Reveal type</button></div>`).join("")}</div>
    ${p.own !== false ? `<div class="inf-own"><label>Try your own:</label><pre class="cm-s-forge"><span class="cm-keyword">${p.ownKw || "let"}</span> mine = </pre><input class="inf-in" value="${esc(p.ownDefault || "[1, 2, 3]")}" spellcheck="false" autocomplete="off" /><span class="inf-out"></span></div>` : ""}
    <div class="row-actions"><button class="btn ghost sm inf-all">Reveal all</button></div>
  </div>`;
  if (!(await waitTS(host))) return;
  const prelude = p.prelude || "";
  const typeOf = (line) => {
    const code = prelude + "\n" + line;
    const m = line.match(/(?:const|let|var)\s+([A-Za-z_$][\w$]*)/) || line.match(/function\s+([A-Za-z_$][\w$]*)/);
    if (!m) return "?";
    const pos = prelude.length + 1 + line.indexOf(m[1]);
    const qi = TSEngine.quickInfo(code, pos);
    if (!qi) return "?";
    // "const x: number" → "number"
    return qi.text.replace(/^(?:const|let|var|function)\s+/, "").replace(new RegExp("^" + m[1] + ":?\\s*"), "").replace(/^\(local (?:var|const|let)\)\s*/, "");
  };
  let shown = 0;
  const reveal = (row) => {
    const b = $(".inf-type", row);
    if (!b) return;
    const t = typeOf(p.lines[+row.dataset.i]);
    b.outerHTML = `<span class="inf-res">${hl(t)}</span>`;
    if (p.notes && p.notes[row.dataset.i]) row.insertAdjacentHTML("beforeend", `<div class="inf-note">${md(p.notes[row.dataset.i])}</div>`);
    if (++shown === p.lines.length) ctx.complete && ctx.complete(3);
  };
  $$(".inf-row", host).forEach((r) => ($(".inf-type", r).onclick = () => reveal(r)));
  $(".inf-all", host).onclick = () => $$(".inf-row", host).forEach(reveal);
  const inp = $(".inf-in", host);
  if (inp) {
    const upd = () => {
      const line = `${p.ownKw || "let"} mine = ${inp.value || "undefined"};`;
      const errs = TSEngine.check(prelude + "\n" + line);
      $(".inf-out", host).innerHTML = errs.length ? `<span class="bad">${esc(errs[0].plain ? errs[0].plain.replace(/\*\*|`/g, "") : "That is not valid code yet.")}</span>` : `${ic("arrow-right")} ${hl(typeOf(line))}`;
    };
    inp.oninput = () => { clearTimeout(inp._t); inp._t = setTimeout(upd, 200); };
    upd();
  }
};

// ───────────────────────── fits: which values fit this type? ─────────────────────────
Widgets.fits = async (host, p, ctx) => {
  host.innerHTML = `<div class="w fits">
    <div class="fits-top"><span class="fits-kw">type</span><span class="fits-name">${esc(p.name || "Allowed")}</span><span class="fits-eq">=</span><input class="fits-in" value="${esc(p.type)}" spellcheck="false" autocomplete="off" /></div>
    ${p.presets ? `<div class="fits-presets">${p.presets.map((t) => `<button class="chip" data-t="${esc(t)}">${esc(t)}</button>`).join("")}</div>` : ""}
    <div class="fits-vals">${p.values.map((v, i) => `<div class="fv" data-i="${i}"><code>${hl(v)}</code><span class="fv-st"></span></div>`).join("")}</div>
    <div class="fits-err"></div>
  </div>`;
  if (!(await waitTS(host))) return;
  const inp = $(".fits-in", host);
  let tried = new Set();
  const upd = () => {
    const t = inp.value.trim() || "never";
    let bad = false;
    p.values.forEach((v, i) => {
      const r = TSEngine.accepts(t, v, p.prelude || "");
      const cell = $(`.fv[data-i="${i}"]`, host);
      if (r.bad) { bad = r.error; cell.className = "fv"; $(".fv-st", cell).innerHTML = ""; return; }
      cell.className = "fv " + (r.ok ? "ok" : "no");
      $(".fv-st", cell).innerHTML = r.ok ? `${ic("check")} fits` : `${ic("x")} no`;
      cell.title = r.ok ? "" : r.error ? r.error.message : "";
    });
    $(".fits-err", host).innerHTML = bad ? `${ic("warning")} That type is not valid yet: ${esc(bad.message.split("\n")[0])}` : "";
    tried.add(t);
    if (tried.size >= 3) ctx.complete && ctx.complete(5);
  };
  inp.oninput = () => { clearTimeout(inp._t); inp._t = setTimeout(upd, 220); };
  $$(".fits-presets .chip", host).forEach((c) => (c.onclick = () => { inp.value = c.dataset.t; $$(".fits-presets .chip", host).forEach((x) => x.classList.toggle("on", x === c)); upd(); }));
  upd();
};

// ───────────────────────── flow: watch a type change line by line (narrowing) ─────────────────────────
// Mark the places to inspect with «name». Each stop has a note.
Widgets.flow = async (host, p, ctx) => {
  const raw = p.code;
  const stops = [];
  let clean = "";
  raw.split(/(«[^»]+»)/g).forEach((part) => {
    if (part.startsWith("«")) { const name = part.slice(1, -1); stops.push({ start: clean.length, len: name.length, name }); clean += name; }
    else clean += part;
  });
  host.innerHTML = `<div class="w flow">
    <div class="flow-grid">
      <pre class="flow-code cm-s-forge"></pre>
      <div class="flow-side">
        <div class="flow-lbl">At this point, <code class="ic flow-var"></code> is</div>
        <div class="flow-type">…</div>
        <div class="flow-note"></div>
        <div class="flow-ctl"><button class="btn ghost sm f-prev">${ic("caret-left")}</button><span class="flow-n"></span><button class="btn sm f-next">Next ${ic("caret-right")}</button></div>
      </div>
    </div>
  </div>`;
  if (!(await waitTS(host))) return;
  let i = 0;
  const lines = clean.split("\n");
  function draw() {
    const s = stops[i];
    // Render code with the current stop highlighted.
    let html = "", pos = 0;
    lines.forEach((ln, li) => {
      const a = pos, b = pos + ln.length;
      let lineHTML;
      if (s.start >= a && s.start <= b) {
        const c0 = s.start - a;
        lineHTML = hl(ln.slice(0, c0)) + `<span class="flow-hit">${esc(ln.slice(c0, c0 + s.len))}</span>` + hl(ln.slice(c0 + s.len));
      } else lineHTML = hl(ln);
      html += `<span class="cb-line${s.start >= a && s.start <= b ? " cur" : ""}"><span class="cb-n">${li + 1}</span><span class="cb-c">${lineHTML || " "}</span></span>`;
      pos = b + 1;
    });
    $(".flow-code", host).innerHTML = html;
    const t = TSEngine.typeAt(clean, s.start + 0) || "?";
    $(".flow-var", host).textContent = s.name;
    const ft = $(".flow-type", host);
    ft.innerHTML = hl(t);
    ft.classList.remove("pulse"); void ft.offsetWidth; ft.classList.add("pulse");
    $(".flow-note", host).innerHTML = md((p.notes || [])[i] || "");
    $(".flow-n", host).textContent = `${i + 1} / ${stops.length}`;
    $(".f-prev", host).disabled = i === 0;
    $(".f-next", host).disabled = i === stops.length - 1;
    if (i === stops.length - 1) ctx.complete && ctx.complete(5);
  }
  $(".f-prev", host).onclick = () => { i--; draw(); };
  $(".f-next", host).onclick = () => { i++; draw(); };
  draw();
};

// ───────────────────────── shape: build an object and see if it fits the type ─────────────────────────
Widgets.shape = async (host, p, ctx) => {
  host.innerHTML = `<div class="w shape">
    <div class="shape-grid">
      <div class="shape-type"><div class="w-sub">The type (the rule)</div>${codeBlock(p.typeDef, { numbers: false })}</div>
      <div class="shape-obj"><div class="w-sub">Your object (the value)</div>
        <div class="shape-fields">${p.fields.map((f, i) => `<div class="sf" data-i="${i}">
          <label class="sw-tg"><input type="checkbox" ${f.on !== false ? "checked" : ""} /><span></span></label>
          <code class="sf-k">${esc(f.key)}:</code>
          <select>${f.values.map((v) => `<option>${esc(v)}</option>`).join("")}</select></div>`).join("")}
        </div>
      </div>
    </div>
    <div class="shape-verdict"></div>
  </div>`;
  if (!(await waitTS(host))) return;
  let changes = 0;
  const upd = () => {
    const props = $$(".sf", host).filter((r) => $("input", r).checked).map((r) => `  ${p.fields[+r.dataset.i].key}: ${$("select", r).value}`);
    const obj = `const value: ${p.typeName} = {\n${props.join(",\n")}\n};`;
    const code = `${p.typeDef}\n${obj}`;
    const errs = TSEngine.check(code);
    $$(".sf", host).forEach((r) => r.classList.toggle("off", !$("input", r).checked));
    const v = $(".shape-verdict", host);
    v.className = "shape-verdict " + (errs.length ? "bad" : "ok");
    v.innerHTML = `<div class="sv-obj">${codeBlock(obj, { numbers: false })}</div><div class="sv-res">${errs.length ? `<b>${ic("x-circle", "fill")} TypeScript says no</b><p>${md(errs[0].plain || errs[0].message)}</p>` : `<b>${ic("check-circle", "fill")} It fits</b><p>This object matches the type <code class="ic">${esc(p.typeName)}</code>.</p>`}</div>`;
    if (++changes >= 4) ctx.complete && ctx.complete(5);
  };
  $$(".sf input, .sf select", host).forEach((x) => (x.onchange = upd));
  upd();
};

// ───────────────────────── sandbox: a small live playground inside a lesson ─────────────────────────
Widgets.sandbox = (host, p, ctx) => {
  const box = document.createElement("div");
  box.className = "w sandbox";
  host.appendChild(box);
  const wb = Workbench(box, {
    code: p.code,
    file: p.file || "playground.ts",
    height: p.height || Math.min(360, p.code.split("\n").length * 22 + 30),
    onRun: async () => {
      wb.busy(true);
      await TSEngine.load();
      const out = await TSEngine.run(wb.ed.getCode());
      wb.setOutput(out); wb.tab("out"); wb.busy(false);
      ctx.complete && ctx.complete(2);
    },
  });
  wb.onReset(() => wb.ed.setCode(p.code));
  setTimeout(() => wb.ed.refresh(), 40);
};

// ───────────────────────── bugrace: the same bug, in JavaScript and in TypeScript ─────────────────────────
Widgets.bugrace = (host, p, ctx) => {
  host.innerHTML = `<div class="w bugrace">
    <div class="br-lanes">
      <div class="br-lane js"><div class="br-h"><b class="ext js">.js</b> JavaScript</div>
        <div class="br-track"><span class="br-stage s1">write</span><span class="br-stage s2">run</span><span class="br-stage s3">users</span><span class="br-dot"></span></div>
        <div class="br-msg"></div></div>
      <div class="br-lane ts"><div class="br-h"><b class="ext">.ts</b> TypeScript</div>
        <div class="br-track"><span class="br-stage s1">write</span><span class="br-stage s2">run</span><span class="br-stage s3">users</span><span class="br-dot"></span></div>
        <div class="br-msg"></div></div>
    </div>
    ${codeBlock(p.code, { numbers: true })}
    <div class="row-actions"><button class="btn br-go">${ic("play", "fill")} Ship this code</button></div>
  </div>`;
  $(".br-go", host).onclick = () => {
    const w = $(".bugrace", host);
    w.classList.remove("go"); void w.offsetWidth; w.classList.add("go");
    $(".br-lane.js .br-msg", host).innerHTML = "";
    $(".br-lane.ts .br-msg", host).innerHTML = "";
    setTimeout(() => ($(".br-lane.ts .br-msg", host).innerHTML = `<span class="tag-ok">${ic("shield-check", "fill")} Caught while you type</span> ${md(p.tsMsg)}`), 700);
    setTimeout(() => ($(".br-lane.js .br-msg", host).innerHTML = `<span class="tag-bad">${ic("bug", "fill")} Crash in production</span> ${md(p.jsMsg)}`), 2300);
    ctx.complete && ctx.complete(3);
  };
};
