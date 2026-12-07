// Every kind of lesson step. Each renderer gets (step, ctx) and returns an element.
// ctx.complete(xp) unlocks "Continue". ctx.key is a unique id for saving drafts.

const Steps = {};

// ───────────────────────── Rich body (used by "read" and others) ─────────────────────────
function bodyHTML(items = []) {
  return items.map(blockHTML).join("");
}

function blockHTML(b) {
  if (typeof b === "string") return `<p>${md(b)}</p>`;
  if (b.h) return `<h4 class="body-h">${md(b.h)}</h4>`;
  if (b.tip) return callout("tip", "lightbulb", b.tip, b.title);
  if (b.warn) return callout("warn", "warning", b.warn, b.title);
  if (b.why) return callout("why", "compass", b.why, b.title || "Why this matters");
  if (b.note) return callout("note", "info", b.note, b.title);
  if (b.code != null) return codeBlock(b.code, { label: b.label, mark: b.mark, mode: b.mode });
  if (b.terminal) return `<div class="terminal"><div class="term-bar"><span></span><span></span><span></span><em>${esc(b.label || "terminal")}</em></div><pre>${esc(b.terminal)}</pre></div>`;
  if (b.list) return `<ul class="body-list">${b.list.map((x) => `<li>${md(x)}</li>`).join("")}</ul>`;
  if (b.steps) return `<ol class="body-steps">${b.steps.map((x) => `<li>${md(x)}</li>`).join("")}</ol>`;
  if (b.cards)
    return `<div class="cards c${Math.min(b.cards.length, 3)}">${b.cards
      .map((c) => `<div class="card">${c.icon ? `<span class="card-ic">${ic(c.icon)}</span>` : ""}<b>${md(c.title)}</b><p>${md(c.text)}</p></div>`)
      .join("")}</div>`;
  if (b.anatomy) return anatomyHTML(b.anatomy);
  if (b.compare) return compareHTML(b.compare);
  if (b.table) return tableHTML(b.table);
  if (b.html) return b.html;
  if (b.widget) return `<div class="inline-widget" data-widget="${esc(b.widget)}" data-props='${esc(JSON.stringify(b))}'></div>`;
  return "";
}

function callout(kind, icon, text, title) {
  return `<div class="callout ${kind}"><span class="co-ic">${ic(icon)}</span><div>${title ? `<b class="co-t">${md(title)}</b>` : ""}${Array.isArray(text) ? text.map((t) => `<p>${md(t)}</p>`).join("") : `<p>${md(text)}</p>`}</div></div>`;
}

// Code with blue brackets and labels under each part (the spec-sheet look).
function anatomyHTML(a) {
  const code = a.code;
  const marks = (a.marks || []).map((m) => {
    let idx = -1;
    for (let k = 0; k <= (m.n || 0); k++) idx = code.indexOf(m.at, idx + 1);
    return { ...m, start: idx, end: idx + m.at.length };
  }).filter((m) => m.start >= 0).sort((x, y) => x.start - y.start);
  // Put labels in rows so they do not overlap.
  const rowsEnd = [];
  marks.forEach((m) => {
    const center = (m.start + m.end) / 2;
    const w = m.label.length * 0.62 + 2;
    const left = Math.max(0, center - w / 2);
    let r = 0;
    while (rowsEnd[r] != null && rowsEnd[r] > left) r++;
    rowsEnd[r] = left + w;
    m.row = r;
    m.labelLeft = left;
  });
  const rows = Math.max(1, rowsEnd.length);
  return `<figure class="anatomy" style="--rows:${rows}">
    ${a.caption ? `<figcaption>${md(a.caption)}</figcaption>` : ""}
    <div class="an-scroll"><div class="an-inner" style="width:${code.length + 4}ch">
      <pre class="an-code cm-s-forge">${hl(code)}</pre>
      ${marks
        .map(
          (m, i) => `<span class="an-br ${m.tone || ""}" style="left:${m.start}ch;width:${m.end - m.start}ch;--row:${m.row};--d:${i * 90}ms"></span>
          <span class="an-lb ${m.tone || ""}" style="left:${m.labelLeft}ch;--row:${m.row};--d:${i * 90 + 120}ms">${md(m.label)}</span>`
        )
        .join("")}
    </div></div>
    ${a.note ? `<div class="an-note">${md(a.note)}</div>` : ""}
  </figure>`;
}

function compareHTML(c) {
  const side = (s, kind) =>
    s
      ? `<div class="cmp ${kind}"><div class="cmp-h">${ic(kind === "bad" ? "x" : "check")} ${md(s.label || (kind === "bad" ? "Before" : "After"))}</div>${s.code != null ? codeBlock(s.code, { numbers: false, mode: s.mode }) : ""}${s.note ? `<p class="cmp-note">${md(s.note)}</p>` : ""}</div>`
      : "";
  return `<div class="compare">${side(c.bad, "bad")}${side(c.good, "good")}</div>`;
}

function tableHTML(t) {
  const cell = (v) => {
    const s = String(v);
    if (s.startsWith("✓")) return `<td class="st ok">${ic("check")} ${md(s.slice(1).trim())}</td>`;
    if (s.startsWith("✗")) return `<td class="st bad">${ic("x")} ${md(s.slice(1).trim())}</td>`;
    if (s.startsWith("`") && s.endsWith("`") && !s.slice(1, -1).includes("`")) return `<td class="mono">${hl(s.slice(1, -1))}</td>`;
    return `<td>${md(s)}</td>`;
  };
  return `<div class="spec-table-wrap"><table class="spec-table"><thead><tr>${t.cols.map((c) => `<th>${esc(c)}</th>`).join("")}</tr></thead><tbody>${t.rows
    .map((r) => `<tr>${r.map(cell).join("")}</tr>`)
    .join("")}</tbody></table></div>${t.note ? `<p class="table-note">${md(t.note)}</p>` : ""}`;
}

function mountInlineWidgets(root, ctx) {
  $$(".inline-widget", root).forEach((el) => {
    const props = JSON.parse(el.dataset.props);
    const w = Widgets[props.widget];
    if (w) w(el, props, ctx || { complete() {} });
  });
}

function stepHead(kicker, title, icon) {
  return `<div class="step-head"><span class="step-kicker">${icon ? ic(icon) : ""}${esc(kicker)}</span>${title ? `<h2>${md(title)}</h2>` : ""}</div>`;
}

// ───────────────────────── read ─────────────────────────
Steps.read = (s, ctx) => {
  const el = document.createElement("div");
  el.className = "step step-read";
  el.innerHTML = `${stepHead(s.kicker || "Read", s.title, "book-open-text")}<div class="body">${bodyHTML(s.body)}</div>`;
  mountInlineWidgets(el, ctx);
  ctx.complete(0);
  return el;
};

// ───────────────────────── recap ─────────────────────────
Steps.recap = (s, ctx) => {
  const el = document.createElement("div");
  el.className = "step step-recap";
  el.innerHTML = `${stepHead("Recap", s.title || "What you now know", "list-checks")}
    <ol class="recap-list">${s.points.map((p, i) => `<li style="--d:${i * 70}ms"><span class="rc-n">${String(i + 1).padStart(2, "0")}</span><span>${md(p)}</span></li>`).join("")}</ol>
    ${s.next ? `<div class="recap-next">${ic("arrow-right")} <span>${md(s.next)}</span></div>` : ""}`;
  ctx.complete(0);
  return el;
};

// ───────────────────────── explainer (animated scenes) ─────────────────────────
Steps.explainer = (s, ctx) => {
  const el = document.createElement("div");
  el.className = "step step-explainer";
  let i = 0, playing = false, timer = null;
  el.innerHTML = `${stepHead("Explainer", s.title, "film-strip")}
    <div class="ex-stage"><div class="ex-grid"></div><div class="ex-visual"></div><div class="ex-count"></div></div>
    <div class="ex-say"></div>
    <div class="ex-controls">
      <button class="btn ghost sm ex-prev">${ic("caret-left")} Back</button>
      <div class="ex-dots">${s.scenes.map(() => "<span></span>").join("")}</div>
      <button class="btn ghost sm ex-play" title="Play all scenes">${ic("play")}</button>
      <button class="btn sm ex-next">Next ${ic("caret-right")}</button>
    </div>`;
  const vis = $(".ex-visual", el), say = $(".ex-say", el), dots = $$(".ex-dots span", el);
  function show(n) {
    i = Math.max(0, Math.min(s.scenes.length - 1, n));
    const sc = s.scenes[i];
    vis.innerHTML = sc.visual || "";
    vis.classList.remove("in"); void vis.offsetWidth; vis.classList.add("in");
    say.innerHTML = `<span class="ex-n">${String(i + 1).padStart(2, "0")}</span><p>${md(sc.say)}</p>`;
    $(".ex-count", el).textContent = `scene ${i + 1} / ${s.scenes.length}`;
    dots.forEach((d, k) => d.className = k < i ? "done" : k === i ? "on" : "");
    $(".ex-prev", el).disabled = i === 0;
    $(".ex-next", el).innerHTML = i === s.scenes.length - 1 ? `Done ${ic("check")}` : `Next ${ic("caret-right")}`;
    if (sc.widget && Widgets[sc.widget]) Widgets[sc.widget](vis, sc, ctx);
    if (i === s.scenes.length - 1) ctx.complete(5);
    if (playing) {
      clearTimeout(timer);
      // Enough time to read the sentence, then move on.
      timer = setTimeout(() => (playing && i < s.scenes.length - 1 ? show(i + 1) : stop()), 1800 + sc.say.length * 42);
    }
  }
  function stop() { playing = false; clearTimeout(timer); $(".ex-play", el).innerHTML = ic("play"); }
  $(".ex-prev", el).onclick = () => { stop(); show(i - 1); };
  $(".ex-next", el).onclick = () => { stop(); if (i < s.scenes.length - 1) show(i + 1); else ctx.next && ctx.next(); };
  $(".ex-play", el).onclick = () => {
    if (playing) return stop();
    playing = true; $(".ex-play", el).innerHTML = ic("pause");
    show(i === s.scenes.length - 1 ? 0 : i);
  };
  el.keyNext = () => { if (i < s.scenes.length - 1) { show(i + 1); return true; } return false; };
  el.destroy = () => stop();
  show(0);
  return el;
};

// ───────────────────────── mcq ─────────────────────────
Steps.mcq = (s, ctx) => {
  const el = document.createElement("div");
  el.className = "step step-mcq";
  const order = s.keepOrder ? s.options.map((_, i) => i) : shuffle(s.options.map((_, i) => i));
  let tries = 0, solved = false;
  el.innerHTML = `${stepHead(s.kicker || "Check-in", "", "question")}
    <h3 class="q-prompt">${md(s.prompt)}</h3>
    ${s.code ? codeBlock(s.code) : ""}
    <div class="options">${order.map((oi, k) => `<button class="opt" data-i="${oi}"><span class="opt-k">${"ABCDEF"[k]}</span><span class="opt-t">${md(s.options[oi])}</span></button>`).join("")}</div>
    <div class="feedback"></div>`;
  $$(".opt", el).forEach((b) => {
    b.onclick = () => {
      if (solved) return;
      const i = +b.dataset.i;
      tries++;
      if (i === s.answer) {
        solved = true;
        b.classList.add("right");
        $$(".opt", el).forEach((o) => o !== b && o.classList.add("dim"));
        feedback(el, true, s.explain);
        ctx.complete(tries === 1 ? 10 : 4);
      } else {
        b.classList.add("wrong");
        b.disabled = true;
        feedback(el, false, (s.why && s.why[i]) || "Not quite. Read the options again and try another one.");
      }
    };
  });
  return el;
};

function feedback(el, ok, text, title) {
  const f = $(".feedback", el);
  f.className = "feedback show " + (ok ? "ok" : "bad");
  f.innerHTML = `<span class="fb-ic">${ic(ok ? "check-circle" : "x-circle", "fill")}</span><div><b>${title || (ok ? pick(["Correct.", "Yes, exactly.", "Right.", "Good."]) : "Not this one.")}</b> ${md(text || "")}</div>`;
}
const pick = (a) => a[Math.floor(Math.random() * a.length)];

// ───────────────────────── predict: will TypeScript accept this? ─────────────────────────
Steps.predict = (s, ctx) => {
  const el = document.createElement("div");
  el.className = "step step-predict";
  el.innerHTML = `${stepHead("Predict", "", "magic-wand")}
    <h3 class="q-prompt">${md(s.prompt || "Will TypeScript accept this code?")}</h3>
    ${codeBlock(s.code)}
    <div class="predict-btns">
      <button class="pbtn ok" data-v="1">${ic("check")} <span>No errors<small>TypeScript accepts it</small></span></button>
      <button class="pbtn bad" data-v="0">${ic("x")} <span>Error<small>TypeScript complains</small></span></button>
    </div>
    <div class="feedback"></div>
    <div class="proof"></div>`;
  let done = false, tries = 0;
  $$(".pbtn", el).forEach((b) => {
    b.onclick = async () => {
      if (done) return;
      tries++;
      const v = b.dataset.v === "1";
      if (v === s.answer) {
        done = true;
        b.classList.add("chosen");
        feedback(el, true, s.explain);
        ctx.complete(tries === 1 ? 10 : 4);
      } else {
        b.classList.add("wrong"); b.disabled = true;
        feedback(el, false, s.hint || "Look at each line again. Compare the types of the values.");
        return;
      }
      // Proof from the real compiler.
      const proof = $(".proof", el);
      proof.innerHTML = `<div class="proof-h">${ic("cpu")} What the real compiler says</div><div class="proof-b muted">Checking…</div>`;
      try {
        await TSEngine.load();
        const d = TSEngine.check(s.code);
        $(".proof-b", proof).outerHTML = `<div class="proof-b">${diagListHTML(d, { max: 3 })}</div>`;
      } catch (e) { $(".proof-b", proof).textContent = "The compiler did not load. You can continue."; }
    };
  });
  return el;
};

// ───────────────────────── spot: click the line with the error ─────────────────────────
Steps.spot = (s, ctx) => {
  const el = document.createElement("div");
  el.className = "step step-spot";
  const lines = s.code.split("\n");
  const answers = [].concat(s.answer);
  el.innerHTML = `${stepHead("Spot the error", "", "crosshair")}
    <h3 class="q-prompt">${md(s.prompt || "Click the line where TypeScript shows an error.")}</h3>
    <div class="spot-code cm-s-forge">${lines.map((l, i) => `<button class="spot-line" data-l="${i + 1}"><span class="cb-n">${i + 1}</span><span class="cb-c">${hl(l) || " "}</span></button>`).join("")}</div>
    <div class="feedback"></div><div class="proof"></div>`;
  let done = false, tries = 0;
  $$(".spot-line", el).forEach((b) => {
    b.onclick = async () => {
      if (done) return;
      tries++;
      const l = +b.dataset.l;
      if (answers.includes(l)) {
        done = true;
        b.classList.add("right");
        feedback(el, true, s.explain);
        ctx.complete(tries === 1 ? 10 : 4);
        try {
          await TSEngine.load();
          const d = TSEngine.check(s.code);
          $(".proof", el).innerHTML = `<div class="proof-h">${ic("cpu")} What the real compiler says</div><div class="proof-b">${diagListHTML(d, { max: 3 })}</div>`;
        } catch (e) {}
      } else {
        b.classList.add("wrong");
        feedback(el, false, s.hint || "That line is fine. Look for a value that does not match its type.");
      }
    };
  });
  return el;
};

// ───────────────────────── review: find the problems in code someone else wrote ─────────────────────────
// bugs: [{ line, alt: [other lines that also count], note }]
Steps.review = (s, ctx) => {
  const el = document.createElement("div");
  el.className = "step step-review";
  const lines = s.code.split("\n");
  const flagged = new Set();
  let done = false;
  el.innerHTML = `${stepHead("Code review", s.title, "magnifying-glass")}
    <div class="body">${bodyHTML([].concat(s.intro || []))}</div>
    <div class="rv">
      <div class="rv-head"><span class="rv-file">${ic("file-ts", "regular")} ${esc(s.file || "change.ts")}</span><span class="rv-by">${ic("robot")} written by an AI assistant</span><span class="rv-count">Hidden problems: <b>${s.bugs.length}</b> · flagged: <b class="rv-n">0</b></span></div>
      <div class="rv-code cm-s-forge">${lines.map((l, i) => `<button class="rv-line" data-l="${i + 1}"><span class="rv-flag">${ic("flag", "fill")}</span><span class="cb-n">${i + 1}</span><span class="cb-c">${hl(l) || " "}</span></button><div class="rv-note" data-for="${i + 1}" hidden></div>`).join("")}</div>
    </div>
    <div class="rv-help muted small">${ic("hand-pointing")} Click a line to flag it. Click again to unflag. Some problems are type errors. Some are logic bugs the compiler cannot see.</div>
    <div class="row-actions"><button class="btn rv-submit">${ic("paper-plane-tilt")} Submit review</button></div>
    <div class="feedback"></div>
    <div class="proof"></div>`;
  const matches = (b, l) => b.line === l || (b.alt || []).includes(l);
  $$(".rv-line", el).forEach((b) => (b.onclick = () => {
    if (done) return;
    const l = +b.dataset.l;
    flagged.has(l) ? flagged.delete(l) : flagged.add(l);
    b.classList.toggle("flagged", flagged.has(l));
    $(".rv-n", el).textContent = flagged.size;
  }));
  $(".rv-submit", el).onclick = async () => {
    if (done) return ctx.next && ctx.next();
    if (!flagged.size) return feedback(el, false, "Flag at least one line first.", "Nothing flagged.");
    done = true;
    let diags = [];
    try { await TSEngine.load(); diags = TSEngine.check(s.code); } catch (e) {}
    const compilerLines = new Set(diags.map((d) => d.line));
    let found = 0;
    s.bugs.forEach((b) => {
      const hit = [...flagged].some((l) => matches(b, l));
      if (hit) found++;
      const row = $(`.rv-line[data-l="${b.line}"]`, el);
      row.classList.add(hit ? "hit" : "missed");
      const caught = compilerLines.has(b.line) || (b.alt || []).some((l) => compilerLines.has(l));
      const note = $(`.rv-note[data-for="${b.line}"]`, el);
      note.hidden = false;
      note.className = "rv-note " + (hit ? "hit" : "missed");
      note.innerHTML = `<span class="rv-tag ${caught ? "tc" : "you"}">${caught ? `${ic("cpu")} compiler catches this` : `${ic("eye")} only a reviewer catches this`}</span><b>${hit ? "You found it." : "Missed."}</b> ${md(b.note)}`;
    });
    const wrong = [...flagged].filter((l) => !s.bugs.some((b) => matches(b, l)));
    wrong.forEach((l) => {
      $(`.rv-line[data-l="${l}"]`, el).classList.add("false");
      const note = $(`.rv-note[data-for="${l}"]`, el);
      note.hidden = false;
      note.className = "rv-note false";
      note.innerHTML = `<b>This line is fine.</b> ${md((s.fine && s.fine[l]) || "")}`;
    });
    const all = found === s.bugs.length && !wrong.length;
    feedback(el, found === s.bugs.length, `You found **${found} of ${s.bugs.length}**${wrong.length ? `, with ${wrong.length} false alarm${wrong.length > 1 ? "s" : ""}` : ""}. ${s.explain || ""}`, all ? "Sharp review." : found ? "Good start." : "Look again next time.");
    $(".rv-submit", el).innerHTML = `Continue ${ic("arrow-right")}`;
    const tc = s.bugs.filter((b) => compilerLines.has(b.line) || (b.alt || []).some((l) => compilerLines.has(l))).length;
    $(".proof", el).innerHTML = `<div class="proof-h">${ic("cpu")} The compiler alone found ${tc} of ${s.bugs.length}</div><div class="proof-b">${diagListHTML(diags, { max: 4 })}</div>`;
    ctx.complete(Math.max(2, found * 6 - wrong.length * 2));
  };
  return el;
};

// ───────────────────────── checklist: things you do on your own computer ─────────────────────────
Steps.checklist = (s, ctx) => {
  const el = document.createElement("div");
  el.className = "step step-checklist";
  const key = "chk:" + ctx.key;
  const saved = (Store.data.checks || {})[key] || [];
  el.innerHTML = `${stepHead(s.kicker || "On your computer", s.title, "desktop-tower")}
    <div class="body">${bodyHTML([].concat(s.intro || []))}</div>
    <ol class="chk-list">${s.items.map((it, i) => `<li class="${saved[i] ? "on" : ""}"><label><input type="checkbox" ${saved[i] ? "checked" : ""} data-i="${i}" /><span class="chk-box">${ic("check")}</span><span class="chk-t"><b>${md(it.do)}</b>${it.cmd ? `<span class="cmd"><code>${esc(it.cmd)}</code><button class="btn ghost xs copy" data-c="${esc(it.cmd)}" title="Copy">${ic("copy")}</button></span>` : ""}${it.see ? `<small>${ic("eye")} You should see: ${md(it.see)}</small>` : ""}</span></label></li>`).join("")}</ol>
    ${s.after ? `<div class="body after">${bodyHTML([].concat(s.after))}</div>` : ""}`;
  const update = () => {
    const st = $$(".chk-list input", el).map((x) => x.checked);
    Store.data.checks = Store.data.checks || {};
    Store.data.checks[key] = st;
    Store.save();
    $$(".chk-list li", el).forEach((li, i) => li.classList.toggle("on", st[i]));
    if (st.every(Boolean)) ctx.complete(10);
  };
  $$(".chk-list input", el).forEach((x) => (x.onchange = update));
  $$(".copy", el).forEach((b) => (b.onclick = (e) => {
    e.preventDefault();
    navigator.clipboard && navigator.clipboard.writeText(b.dataset.c).then(() => toast(`${ic("check")} Copied`));
  }));
  if (saved.length === s.items.length && saved.every(Boolean)) ctx.complete(0);
  return el;
};

// ───────────────────────── fill in the blanks ─────────────────────────
Steps.fill = (s, ctx) => {
  const el = document.createElement("div");
  el.className = "step step-fill";
  const n = s.answers.length;
  // Build the code with input boxes where [0], [1]... are.
  const parts = s.template.split(/\[(\d)\]/g);
  let html = "";
  parts.forEach((p, i) => {
    if (i % 2 === 0) html += hl(p);
    else {
      const k = +p;
      const w = Math.max(3, ...s.answers[k].map((a) => a.length)) + 1;
      html += `<input class="blank" data-k="${k}" style="width:${w}ch" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="blank ${k + 1}" />`;
    }
  });
  const bank = s.bank ? shuffle(s.bank) : null;
  el.innerHTML = `${stepHead("Fill in the blanks", "", "textbox")}
    <h3 class="q-prompt">${md(s.prompt)}</h3>
    <pre class="fill-code cm-s-forge">${html}</pre>
    ${bank ? `<div class="bank"><span class="bank-l">Word bank</span>${bank.map((w) => `<button class="chip" data-w="${esc(w)}">${esc(w)}</button>`).join("")}</div>` : ""}
    <div class="row-actions"><button class="btn check-btn">${ic("check")} Check</button><button class="btn ghost sm reveal-btn" hidden>Show answer</button></div>
    <div class="feedback"></div>`;
  const inputs = $$(".blank", el);
  let focused = inputs[0], tries = 0, done = false;
  inputs.forEach((inp, i) => {
    inp.onfocus = () => (focused = inp);
    inp.oninput = () => inp.classList.remove("wrong", "right");
    inp.onkeydown = (e) => { if (e.key === "Enter") { e.preventDefault(); $(".check-btn", el).click(); } };
  });
  $$(".chip", el).forEach((c) => (c.onclick = () => {
    const target = focused && !focused.value ? focused : inputs.find((x) => !x.value) || focused;
    if (!target) return;
    target.value = c.dataset.w;
    target.classList.remove("wrong");
    const nx = inputs.find((x) => !x.value);
    (nx || target).focus();
  }));
  const norm = (v) => v.trim().replace(/\s+/g, " ").replace(/\s*([:;,()<>|&=])\s*/g, "$1");
  $(".check-btn", el).onclick = () => {
    if (done) return ctx.next && ctx.next();
    tries++;
    let ok = true;
    inputs.forEach((inp) => {
      const k = +inp.dataset.k;
      const good = s.answers[k].some((a) => norm(a) === norm(inp.value));
      inp.classList.toggle("right", good);
      inp.classList.toggle("wrong", !good);
      if (!good) ok = false;
    });
    if (ok) {
      done = true;
      feedback(el, true, s.explain);
      $(".check-btn", el).innerHTML = `Continue ${ic("arrow-right")}`;
      ctx.complete(tries === 1 ? 10 : 4);
    } else {
      feedback(el, false, s.hint || "The red boxes are not right yet.");
      if (tries >= 2) $(".reveal-btn", el).hidden = false;
    }
  };
  $(".reveal-btn", el).onclick = () => inputs.forEach((inp) => { inp.value = s.answers[+inp.dataset.k][0]; inp.classList.remove("wrong"); });
  setTimeout(() => inputs[0] && !matchMedia("(pointer: coarse)").matches && inputs[0].focus({ preventScroll: true }), 50);
  return el;
};

// ───────────────────────── order: tap items into the right order ─────────────────────────
Steps.order = (s, ctx) => {
  const el = document.createElement("div");
  el.className = "step step-order";
  const items = s.items.map((t, i) => ({ t, i }));
  let pool = shuffle(items);
  if (pool.every((x, k) => x.i === k)) pool.reverse();
  let picked = [], done = false, tries = 0;
  el.innerHTML = `${stepHead("Put in order", "", "list-numbers")}
    <h3 class="q-prompt">${md(s.prompt)}</h3>
    <div class="order-wrap"><div class="order-col"><div class="oc-l">Tap in order</div><div class="order-pool"></div></div>
    <div class="order-col"><div class="oc-l">Your order</div><ol class="order-picked"></ol></div></div>
    <div class="row-actions"><button class="btn check-btn" disabled>${ic("check")} Check</button><button class="btn ghost sm reset-btn">Reset</button></div>
    <div class="feedback"></div>`;
  function draw() {
    $(".order-pool", el).innerHTML = pool.map((x) => `<button class="order-item" data-i="${x.i}">${md(x.t)}</button>`).join("") || `<div class="muted small">All placed.</div>`;
    $(".order-picked", el).innerHTML = picked.map((x) => `<li><button class="order-item placed" data-i="${x.i}">${md(x.t)}</button></li>`).join("");
    $(".check-btn", el).disabled = pool.length > 0 || done;
    $$(".order-pool .order-item", el).forEach((b) => (b.onclick = () => { const k = pool.findIndex((x) => x.i == b.dataset.i); picked.push(pool.splice(k, 1)[0]); draw(); }));
    $$(".order-picked .order-item", el).forEach((b) => (b.onclick = () => { if (done) return; const k = picked.findIndex((x) => x.i == b.dataset.i); pool.push(picked.splice(k, 1)[0]); draw(); }));
  }
  $(".reset-btn", el).onclick = () => { if (done) return; pool = pool.concat(picked); picked = []; draw(); };
  $(".check-btn", el).onclick = () => {
    tries++;
    const ok = picked.every((x, k) => x.i === k);
    $$(".order-picked .order-item", el).forEach((b, k) => b.classList.add(picked[k].i === k ? "right" : "wrong"));
    if (ok) { done = true; feedback(el, true, s.explain); ctx.complete(tries === 1 ? 10 : 4); $(".check-btn", el).disabled = true; }
    else {
      feedback(el, false, "Some items are in the wrong place. Tap a red item to send it back.");
      setTimeout(() => $$(".order-picked .order-item", el).forEach((b) => b.classList.remove("right", "wrong")), 1600);
    }
  };
  draw();
  return el;
};

// ───────────────────────── widget step ─────────────────────────
Steps.widget = (s, ctx) => {
  const el = document.createElement("div");
  el.className = "step step-widget";
  el.innerHTML = `${stepHead(s.kicker || "Try it", s.title, "hand-pointing")}${s.intro ? `<div class="body">${bodyHTML([].concat(s.intro))}</div>` : ""}<div class="widget-host"></div>${s.after ? `<div class="body after">${bodyHTML([].concat(s.after))}</div>` : ""}`;
  const w = Widgets[s.widget];
  if (w) w($(".widget-host", el), s, ctx);
  if (!s.gate) ctx.complete(0);
  return el;
};

// ───────────────────────── explore: read-only code, hover to see types ─────────────────────────
Steps.explore = (s, ctx) => {
  const el = document.createElement("div");
  el.className = "step step-explore";
  el.innerHTML = `${stepHead("Explore", s.title, "cursor-click")}<div class="body">${bodyHTML([].concat(s.intro || []))}</div>
    <div class="explore-ed"><div class="ed-bar"><span class="ed-file">${ic("file-ts", "regular")} explore.ts</span><span class="ed-hint">${ic("cursor")} hover any name</span></div><div class="ed-host"></div></div>
    ${s.finds ? `<div class="finds">${s.finds.map((f, i) => `<div class="find" data-i="${i}"><span class="find-q">${md(f.q)}</span><span class="find-a" hidden>${hl(f.a)}</span><button class="btn ghost xs">Reveal</button></div>`).join("")}</div>` : ""}
    ${s.after ? `<div class="body after">${bodyHTML([].concat(s.after))}</div>` : ""}`;
  const ed = TSEditor($(".ed-host", el), { code: s.code, readOnly: !s.editable, lineNumbers: true });
  el.destroy = () => ed.destroy();
  $$(".find button", el).forEach((b) => (b.onclick = () => { $(".find-a", b.parentElement).hidden = false; b.remove(); }));
  setTimeout(() => ed.refresh(), 30);
  ctx.complete(3);
  return el;
};

// ───────────────────────── code: write real TypeScript ─────────────────────────
// check: { noErrors, minErrors, stdoutIncludes, stdoutRegex, codeIncludes, codeRegex, notCodeIncludes, types: [{name, code, fail}], tests: [{name, code, fail}] }
async function runChecks(code, check = {}, { run = true } = {}) {
  await TSEngine.load();
  const diags = TSEngine.check(code);
  const results = [];
  if (check.noErrors) results.push({ name: "No type errors", ok: diags.length === 0, msg: diags.length ? `There ${diags.length === 1 ? "is 1 error" : `are ${diags.length} errors`}. See the Problems tab.` : "" });
  if (check.minErrors) results.push({ name: check.minErrorsLabel || `TypeScript shows at least ${check.minErrors} error${check.minErrors > 1 ? "s" : ""}`, ok: diags.length >= check.minErrors, msg: "TypeScript does not complain yet." });
  if (check.errorCodes) check.errorCodes.forEach((c) => results.push({ name: check.errorCodesLabel || `TypeScript shows error TS${c}`, ok: diags.some((d) => d.code === c), msg: "That error does not appear yet." }));
  const clean = code.replace(/\/\/.*$/gm, "").replace(/\/\*[\s\S]*?\*\//g, "");
  (check.codeIncludes || []).forEach((c) => {
    const [needle, label] = Array.isArray(c) ? c : [c, `Your code uses \`${c}\``];
    results.push({ name: label, ok: clean.includes(needle), msg: "" });
  });
  (check.codeRegex || []).forEach(([re, label]) => results.push({ name: label, ok: new RegExp(re, "m").test(clean), msg: "" }));
  (check.notCodeIncludes || []).forEach(([needle, label]) => results.push({ name: label, ok: !clean.includes(needle), msg: "" }));
  (check.notCodeRegex || []).forEach(([re, label]) => results.push({ name: label, ok: !new RegExp(re, "m").test(clean), msg: "" }));
  if (check.types && check.types.length) results.push(...TSEngine.typeTests(code, check.types));
  let out = null;
  const needsRun = run && (check.stdoutIncludes || check.stdoutRegex || (check.tests && check.tests.length) || check.run);
  if (run) {
    out = await TSEngine.run(code, { tests: check.tests || [] });
    const stdout = out.logs.map((l) => l.text).join("\n");
    (check.stdoutIncludes || []).forEach((t) => results.push({ name: `Prints \`${t}\``, ok: stdout.includes(t), msg: "" }));
    if (check.stdoutRegex) results.push({ name: check.stdoutLabel || "The output looks right", ok: new RegExp(check.stdoutRegex, "m").test(stdout), msg: check.failMsg || "" });
    if (check.tests && check.tests.length) {
      check.tests.forEach((t) => {
        const r = out.tests.find((x) => x.name === t.name);
        results.push(r || { name: t.name, ok: false, msg: out.error ? "Your code stopped with an error before this test." : "" });
      });
    }
    if (check.noRuntimeError !== false && needsRun) results.push({ name: "Runs without crashing", ok: !out.error, msg: out.error || "" });
  }
  return { diags, results, out, pass: results.length ? results.every((r) => r.ok) : true };
}

// For code that needs a real web page (document, buttons…). The sandbox has no page, so we only type-check it.
const NO_RUN_OUT = { logs: [{ kind: "log", text: "This code needs a real web page (document, buttons), so it is not run here.\nThe compiler still checks every type. Run it for real in your Vite project." }], error: null, ms: 0 };

function outputHTML(out) {
  if (!out) return `<div class="out-empty">Press <b>Run</b> to see the output.</div>`;
  const lines = out.logs.map((l) => `<div class="out-line ${l.kind}">${esc(l.text)}</div>`).join("");
  return `${lines || (out.error ? "" : `<div class="out-empty">The program ran, but printed nothing. Use <code class="ic">console.log(...)</code> to print.</div>`)}${out.error ? `<div class="out-line error">${ic("warning-octagon", "fill")} ${esc(out.error)}</div>` : ""}<div class="out-meta">finished in ${out.ms} ms</div>`;
}

function checksHTML(results) {
  if (!results || !results.length) return "";
  return `<ul class="checks">${results.map((r) => `<li class="${r.ok ? "ok" : r.pending ? "pending" : "bad"}">${ic(r.ok ? "check-circle" : r.pending ? "circle-dashed" : "x-circle", r.ok || !r.pending ? "fill" : "bold")}<div><span>${md(r.name)}</span>${!r.ok && r.msg ? `<small>${md(r.msg)}</small>` : ""}</div></li>`).join("")}</ul>`;
}

// A full editor workbench. Used by code steps and by projects.
function Workbench(host, { code, file = "main.ts", onRun, onChange, height = 360, readOnly = false }) {
  host.innerHTML = `<div class="wb">
    <div class="ed-bar"><span class="ed-file">${ic("file-ts", "regular")} ${esc(file)}</span><span class="ed-hint hide-sm">${ic("cursor")} hover for types · ⌘/Ctrl + Enter to run</span><span class="ed-actions"><button class="btn ghost xs reset-btn" title="Start again">${ic("arrow-counter-clockwise")}</button></span></div>
    <div class="ed-host"></div>
    <div class="wb-foot"><button class="btn run-btn">${ic("play", "fill")} Run</button><span class="wb-status"></span></div>
    <div class="wb-panel"><div class="wb-tabs"><button class="tab on" data-t="out">Output</button><button class="tab" data-t="prob">Problems <span class="badge">0</span></button></div>
      <div class="wb-out">${outputHTML(null)}</div><div class="wb-prob" hidden>${diagListHTML([])}</div></div>
  </div>`;
  const ed = TSEditor($(".ed-host", host), {
    code, height, readOnly,
    onRun: () => onRun && onRun(),
    onChange,
    onDiagnostics(d) {
      const b = $(".badge", host);
      b.textContent = d.length; b.classList.toggle("on", d.length > 0);
      $(".wb-prob", host).innerHTML = diagListHTML(d, { max: 8 });
      $$(".wb-prob li[data-line]", host).forEach((li) => (li.onclick = () => ed.jump(+li.dataset.line)));
      $(".wb-status", host).innerHTML = d.length ? `<span class="st-bad">${ic("x-circle", "fill")} ${d.length} type error${d.length > 1 ? "s" : ""}</span>` : `<span class="st-ok">${ic("check-circle", "fill")} types OK</span>`;
    },
  });
  const tab = (t) => {
    $$(".tab", host).forEach((x) => x.classList.toggle("on", x.dataset.t === t));
    $(".wb-out", host).hidden = t !== "out";
    $(".wb-prob", host).hidden = t !== "prob";
  };
  $$(".tab", host).forEach((x) => (x.onclick = () => tab(x.dataset.t)));
  $(".run-btn", host).onclick = () => onRun && onRun();
  return {
    ed,
    tab,
    setOutput(out) { $(".wb-out", host).innerHTML = outputHTML(out); },
    busy(on) { const b = $(".run-btn", host); b.disabled = on; b.innerHTML = on ? `${ic("circle-notch")} Running` : `${ic("play", "fill")} Run`; },
    onReset(fn) { $(".reset-btn", host).onclick = fn; },
  };
}

Steps.code = (s, ctx) => {
  const el = document.createElement("div");
  el.className = "step step-code";
  const draftKey = ctx.key;
  const saved = (Store.data.drafts || {})[draftKey];
  let hintN = 0;
  el.innerHTML = `<div class="code-grid">
    <div class="code-brief">
      ${stepHead(s.kicker || "Your turn", s.title, "code")}
      <div class="body">${bodyHTML([].concat(s.task))}</div>
      <div class="check-box"><div class="cb-h">${ic("clipboard-text")} Checks</div><div class="check-list">${checksHTML(plannedChecks(s.check))}</div></div>
      <div class="hint-box"></div>
      <div class="row-actions">
        ${s.hints && s.hints.length ? `<button class="btn ghost sm hint-btn">${ic("lightbulb")} Hint <span class="muted">${s.hints.length}</span></button>` : ""}
        ${s.solution ? `<button class="btn ghost sm sol-btn" hidden>${ic("eye")} Show solution</button>` : ""}
      </div>
      <div class="feedback"></div>
    </div>
    <div class="code-work"></div>
  </div>`;
  const wb = Workbench($(".code-work", el), {
    code: saved ?? s.starter,
    height: s.height || Math.min(420, Math.max(200, s.starter.split("\n").length * 22 + 40)),
    onChange(v) { Store.data.drafts = Store.data.drafts || {}; Store.data.drafts[draftKey] = v; clearTimeout(el._sv); el._sv = setTimeout(() => Store.save(), 400); },
    onRun: go,
  });
  wb.onReset(() => { if (confirm("Start this exercise again? Your code here will be replaced.")) wb.ed.setCode(s.starter); });
  let fails = 0, passed = false;
  async function go() {
    wb.busy(true);
    try {
      const r = await runChecks(wb.ed.getCode(), s.check || {}, { run: !s.noRun || !!(s.check && s.check.tests && s.check.tests.length) });
      wb.setOutput(s.noRun ? NO_RUN_OUT : r.out);
      wb.tab(r.diags.length && !(s.check || {}).minErrors && !(r.out && r.out.logs.length) ? "prob" : "out");
      $(".check-list", el).innerHTML = checksHTML(r.results);
      if (r.pass) {
        if (!passed) { passed = true; ctx.complete(fails === 0 ? 20 : 12); }
        feedback(el, true, s.success || "All checks pass.", "It works.");
      } else {
        fails++;
        feedback(el, false, s.failMsg || "Some checks do not pass yet. Look at the list above.", "Not yet.");
        if (fails >= 2 && s.solution) $(".sol-btn", el).hidden = false;
      }
    } catch (e) {
      wb.setOutput({ logs: [], error: e.message, ms: 0 });
    }
    wb.busy(false);
  }
  const hb = $(".hint-btn", el);
  if (hb) hb.onclick = () => {
    if (hintN >= s.hints.length) return;
    $(".hint-box", el).insertAdjacentHTML("beforeend", `<div class="hint"><span>Hint ${hintN + 1}</span>${md(s.hints[hintN])}</div>`);
    hintN++;
    hb.querySelector(".muted").textContent = s.hints.length - hintN;
    if (hintN >= s.hints.length) { hb.disabled = true; if (s.solution) $(".sol-btn", el).hidden = false; }
  };
  const sb = $(".sol-btn", el);
  if (sb) sb.onclick = () => {
    $(".hint-box", el).insertAdjacentHTML("beforeend", `<div class="hint sol"><span>Solution</span>${codeBlock(s.solution)}<button class="btn ghost xs use-sol">Put it in the editor</button></div>`);
    $(".use-sol", el).onclick = () => wb.ed.setCode(s.solution);
    sb.remove();
  };
  el.destroy = () => wb.ed.destroy();
  el.wide = true;
  el.onShow = () => wb.ed.refresh();
  return el;
};

function plannedChecks(c = {}) {
  const r = [];
  if (c.noErrors) r.push({ name: "No type errors", ok: false });
  if (c.minErrors) r.push({ name: c.minErrorsLabel || `TypeScript shows at least ${c.minErrors} error`, ok: false });
  if (c.errorCodes) c.errorCodes.forEach((x) => r.push({ name: c.errorCodesLabel || `TypeScript shows error TS${x}`, ok: false }));
  (c.codeIncludes || []).forEach((x) => r.push({ name: Array.isArray(x) ? x[1] : `Your code uses \`${x}\``, ok: false }));
  (c.codeRegex || []).forEach(([, l]) => r.push({ name: l, ok: false }));
  (c.notCodeIncludes || []).forEach(([, l]) => r.push({ name: l, ok: false }));
  (c.notCodeRegex || []).forEach(([, l]) => r.push({ name: l, ok: false }));
  (c.types || []).forEach((t) => r.push({ name: t.name, ok: false }));
  (c.stdoutIncludes || []).forEach((t) => r.push({ name: `Prints \`${t}\``, ok: false }));
  if (c.stdoutRegex) r.push({ name: c.stdoutLabel || "The output looks right", ok: false });
  (c.tests || []).forEach((t) => r.push({ name: t.name, ok: false }));
  return r.map((x) => ({ ...x, pending: true }));
}
