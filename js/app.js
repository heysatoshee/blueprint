// Pages and routing.

const app = $("#app");
let current = null; // the active page, so we can clean it up

const P = {
  lessonKey: (m, l) => `${m}/${l}`,
  lessonDone: (m, l) => !!Store.data.lessons[`${m}/${l}`]?.done,
  quizBest: (m) => Store.data.quiz[m]?.best ?? null,
  quizPassed: (m) => (Store.data.quiz[m]?.best ?? 0) >= 0.8,
  projDone: (id) => !!Store.data.project[id]?.done,
  modProgress(mod) {
    const def = MODULES[mod.id];
    if (!def) return 0;
    const items = def.lessons.length + (def.quiz ? 1 : 0) + (def.build ? 1 : 0);
    let done = def.lessons.filter((l) => P.lessonDone(mod.id, l.id)).length;
    if (def.quiz && P.quizPassed(mod.id)) done++;
    if (def.build && P.projDone(`${mod.id}-build`)) done++;
    return items ? done / items : 0;
  },
};

function allModules() {
  return COURSE.tracks[0].parts.flatMap((p) => p.modules.map((m) => ({ ...m, part: p })));
}
function findModule(id) { return allModules().find((m) => m.id === id); }

// The next thing to do, for "Continue".
function nextUp() {
  for (const m of allModules()) {
    const def = MODULES[m.id];
    if (!def) continue;
    // Optional modules are only "next" once you have started them.
    if (def.optional && !def.lessons.some((l) => Store.data.lessons[P.lessonKey(m.id, l.id)])) continue;
    for (const l of def.lessons) if (!P.lessonDone(m.id, l.id)) return { href: `#/m/${m.id}/${l.id}`, label: l.title, sub: `${m.title}` };
    if (def.quiz && !P.quizPassed(m.id)) return { href: `#/m/${m.id}/quiz`, label: "Checkpoint", sub: m.title };
    if (def.build && !P.projDone(`${m.id}-build`)) return { href: `#/m/${m.id}/build`, label: def.build.title, sub: m.title };
    const part = m.part;
    if (part.modules[part.modules.length - 1].id === m.id && part.project && PROJECTS[part.project.id] && !P.projDone(part.project.id))
      return { href: `#/p/${part.project.id}`, label: part.project.title, sub: part.title };
  }
  return null;
}

function setCrumb(html) { $("#crumb").innerHTML = html || ""; }

function route() {
  if (current && current.destroy) current.destroy();
  current = null;
  Tip.hide();
  const parts = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
  window.scrollTo(0, 0);
  document.body.dataset.page = parts[0] || "home";
  if (!parts.length) return home();
  if (parts[0] === "m" && parts[1]) {
    const mod = findModule(parts[1]);
    if (!mod || !MODULES[mod.id]) return home();
    if (!parts[2]) return modulePage(mod);
    if (parts[2] === "quiz") return quizPage(mod);
    if (parts[2] === "ref") return refPage(mod);
    if (parts[2] === "build") return projectPage({ ...MODULES[mod.id].build, id: `${mod.id}-build`, back: `#/m/${mod.id}`, crumb: mod.title, kind: "Module build" });
    const lesson = MODULES[mod.id].lessons.find((l) => l.id === parts[2]);
    if (lesson) return lessonPage(mod, lesson);
  }
  if (parts[0] === "p" && PROJECTS[parts[1]]) {
    const pr = PROJECTS[parts[1]];
    return projectPage({ ...pr, id: parts[1], back: "#/", crumb: pr.partTitle || "Project", kind: "Part project" });
  }
  if (parts[0] === "method") return methodPage();
  if (parts[0] === "review") return reviewPage(parts[1]);
  home();
}

// The drawing-sheet frame with rulers (numbers across, letters down).
function sheet(inner, { cols = 8, rows = 4, cls = "" } = {}) {
  const top = Array.from({ length: cols }, (_, i) => `<span>${i + 1}</span>`).join("");
  const side = Array.from({ length: rows }, (_, i) => `<span>${"ABCDEFGH"[i]}</span>`).join("");
  return `<div class="sheet ${cls}"><div class="ruler top">${top}</div><div class="ruler bottom">${top}</div><div class="ruler left">${side}</div><div class="ruler right">${side}</div><div class="sheet-in">${inner}</div></div>`;
}

function panel(letter, title, meta, body, cls = "") {
  return `<section class="panel ${cls}"><header class="panel-h"><span class="tag">${letter}</span><h3>${title}</h3>${meta ? `<span class="meta">${meta}</span>` : ""}</header><div class="panel-b">${body}</div></section>`;
}

// ───────────────────────── Home ─────────────────────────
function home() {
  setCrumb("");
  const track = COURSE.tracks[0];
  const nx = nextUp();
  const mods = allModules();
  const readyMods = mods.filter((m) => MODULES[m.id] && !MODULES[m.id].optional);
  const lessonsTotal = readyMods.reduce((a, m) => a + MODULES[m.id].lessons.length, 0);
  const lessonsDone = readyMods.reduce((a, m) => a + MODULES[m.id].lessons.filter((l) => P.lessonDone(m.id, l.id)).length, 0);
  const pct = lessonsTotal ? Math.round((lessonsDone / lessonsTotal) * 100) : 0;
  let letter = 4;
  const L = () => "ABCDEFGHIJKLMNOP"[letter++];

  const hero = `<div class="hero">
    <div class="hero-l">
      <div class="eyebrow">Track 01 · ${esc(track.title)}</div>
      <h1>TypeScript,<br/>from zero to <span class="u">confident</span>.</h1>
      <p class="lede">Short lessons in plain words. Diagrams that move. The real TypeScript compiler, right here in the page. After each idea, a check-in. After each group of ideas, you build something.</p>
      <div class="hero-cta">
        ${nx ? `<a class="btn lg" href="${nx.href}">${lessonsDone ? "Continue" : "Start the course"} ${ic("arrow-right")}</a><span class="cta-sub">${lessonsDone ? "Next:" : "First:"} <b>${esc(nx.label)}</b> · ${esc(nx.sub)}</span>` : `<span class="cta-sub">You finished everything that is ready. New modules are coming.</span>`}
      </div>
    </div>
    <div class="hero-r">${heroDiagram()}</div>
  </div>`;

  const method = `<table class="spec-table method">
    <thead><tr><th>Principle</th><th>What it means here</th><th>Status</th></tr></thead>
    <tbody>
      <tr><td><b>Plain words</b></td><td>Written about 80% of the way to <b>ASD-STE100</b>. Short sentences. One idea per sentence. Every new word is explained when it first appears.</td><td class="st ok">${ic("check")} On</td></tr>
      <tr><td><b>Pictures first</b></td><td>Annotated code, step-by-step explainers, and diagrams. You see the idea before you read the rule.</td><td class="st ok">${ic("check")} On</td></tr>
      <tr><td><b>Live, not static</b></td><td>The real compiler (v${TS_VERSION}) checks your code as you type. Hover any name to see its type.</td><td class="st ok">${ic("check")} On</td></tr>
      <tr><td><b>Why, then how</b></td><td>Each lesson starts with the problem it solves. Then the tool. Then practice.</td><td class="st ok">${ic("check")} On</td></tr>
      <tr><td><b>Build to learn</b></td><td>Check-ins after each idea. A build after each module. A real project after each part.</td><td class="st ok">${ic("check")} On</td></tr>
    </tbody></table>`;

  const tracks = `<table class="spec-table tracks">
    <thead><tr><th>#</th><th>Track</th><th>Focus</th><th>Status</th></tr></thead>
    <tbody>${COURSE.tracks
      .map((t, i) => `<tr class="${t.status}"><td class="mono">${String(i + 1).padStart(2, "0")}</td><td><span class="trk">${ic(t.icon)} <b>${esc(t.title)}</b></span></td><td>${esc(t.blurb)}</td><td class="st ${t.status === "live" ? "ok" : "later"}">${t.status === "live" ? `${ic("check")} Live` : t.status === "next" ? `${ic("clock")} Next` : `${ic("circle-dashed")} Planned`}</td></tr>`)
      .join("")}</tbody></table>`;

  const progress = `<div class="prog-block">
    <div class="pb-num"><b>${pct}</b><span>%</span></div>
    <div class="pb-bar"><span style="width:${pct}%"></span></div>
    <dl class="pb-dl"><div><dt>Lessons</dt><dd>${lessonsDone} / ${lessonsTotal}</dd></div><div><dt>XP</dt><dd>${Store.data.xp}</dd></div><div><dt>Streak</dt><dd>${Store.data.streak} day${Store.data.streak === 1 ? "" : "s"}</dd></div></dl>
    ${reviewCard()}
    <div class="backup-row">
      <button class="btn ghost xs" id="exportBtn" title="Save your progress as a file">${ic("download-simple")} Back up progress</button>
      <label class="btn ghost xs" title="Load progress from a backup file">${ic("upload-simple")} Restore<input type="file" id="importInput" accept="application/json,.json" hidden /></label>
      <span class="muted small">Saved in this browser. Back up to move it to another device.</span>
    </div>
  </div>`;

  const partPanels = track.parts
    .map((part) => {
      const rows = part.modules
        .map((m) => {
          const def = MODULES[m.id];
          const pr = P.modProgress(m);
          return `<a class="mod-row ${def ? "" : "locked"}" ${def ? `href="#/m/${m.id}"` : ""}>
            <span class="mr-n">${m.id.replace("m", "")}</span>
            <span class="mr-ic">${ic(m.icon)}</span>
            <span class="mr-t"><b>${esc(m.title)}</b><small>${esc(m.blurb)}</small></span>
            <span class="mr-meta">${def ? `${m.optional ? `<span class="pill">optional</span> ` : ""}${def.lessons.length} lessons` : "coming soon"}</span>
            <span class="mr-p">${def ? `<span class="ring" style="--p:${pr}"></span>` : ic("lock-simple")}</span>
          </a>`;
        })
        .join("");
      const pj = part.project;
      const pjReady = pj && PROJECTS[pj.id];
      const pjRow = pj
        ? `<a class="mod-row project ${pjReady ? "" : "locked"}" ${pjReady ? `href="#/p/${pj.id}"` : ""}><span class="mr-n">${ic("hammer")}</span><span class="mr-ic"></span><span class="mr-t"><b>${esc(pj.title)}</b><small>${esc(pj.blurb)}</small></span><span class="mr-meta">${pjReady ? "Part project" : "coming soon"}</span><span class="mr-p">${pjReady ? (P.projDone(pj.id) ? ic("check-circle", "fill") : ic("arrow-right")) : ic("lock-simple")}</span></a>`
        : "";
      return panel(L(), `Part ${part.n} · ${esc(part.title)}`, esc(part.meta || ""), `<p class="part-blurb">${esc(part.blurb)}</p><div class="mod-list">${rows}${pjRow}</div>`, "part");
    })
    .join("");

  const titleBlock = `<div class="title-block">
    <div class="tb-row full"><small>Title</small><b>TypeScript: zero to confident</b></div>
    <div class="tb-row"><small>Compiler</small><span>TypeScript ${TS_VERSION}, in your browser</span></div>
    <div class="tb-row"><small>Style</small><span>~80% ASD-STE100</span></div>
    <div class="tb-row"><small>Next tracks</small><span>React, Next.js, CSS, Motion</span></div>
    <div class="tb-row"><small>Sheet</small><span>1 of ${COURSE.tracks.length}</span></div>
  </div>`;

  app.innerHTML = sheet(`
    <div class="home-grid">
      ${panel("A", "Overview", "track 01", hero, "span-2 hero-panel")}
      ${panel("B", "Your progress", "saved in this browser", progress + titleBlock)}
      ${panel("C", "How this course teaches", `<a href="#/method">why this way ${ic("arrow-up-right")}</a>`, method, "span-2")}
      ${panel("D", "Tracks", "in order", tracks)}
    </div>
    <div class="parts-grid">${partPanels}</div>
  `, { rows: 6 });
  wireBackup();
}

// Progress lives in this browser. These two buttons move it between browsers or devices.
function wireBackup() {
  const ex = $("#exportBtn"), im = $("#importInput");
  if (!ex || !im) return;
  ex.onclick = () => {
    const data = { app: "blueprint", version: 1, savedAt: new Date().toISOString(), progress: Store.data };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `blueprint-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    toast(`${ic("check")} Progress saved to a file`, "ok");
  };
  im.onchange = async () => {
    const f = im.files && im.files[0];
    im.value = "";
    if (!f) return;
    try {
      const data = JSON.parse(await f.text());
      const p = data && data.app === "blueprint" ? data.progress : null;
      if (!p || typeof p !== "object" || typeof p.lessons !== "object") throw new Error("bad file");
      const n = Object.values(p.lessons).filter((l) => l && l.done).length;
      if (!confirm(`Replace the progress in this browser with the backup from ${data.savedAt ? data.savedAt.slice(0, 10) : "the file"}? (${n} finished lessons, ${p.xp || 0} XP)`)) return;
      Store.data = Object.assign(Store.load(), p);
      Store.save();
      toast(`${ic("check")} Progress restored`, "ok");
      route();
    } catch (e) {
      toast("That file is not a Blueprint backup.");
    }
  };
}

function reviewCard() {
  const due = SRS.due().length, total = Object.keys(SRS.data).length;
  const nd = SRS.nextDue();
  return `<a class="review-card ${due ? "due" : ""}" href="#/review">
    <span class="rc-ic">${ic("cards", due ? "fill" : "bold")}</span>
    <span class="rc-t"><b>${due ? `${due} question${due > 1 ? "s" : ""} to review` : "Review deck"}</b><small>${due ? "A few minutes. Keeps old lessons fresh." : total ? `${total} in your deck · next ${nd ? relDay(nd) : "later"}` : "Questions join after you finish a lesson."}</small></span>
    <span class="rc-go">${ic("arrow-right")}</span></a>`;
}

function heroDiagram() {
  // A small annotated example: the signature look.
  return anatomyHTML({
    code: `function greet(name: string): string {`,
    marks: [
      { at: "greet", label: "function name" },
      { at: "name", n: 0, label: "parameter" },
      { at: ": string", n: 0, label: "its type" },
      { at: ": string", n: 1, label: "what it returns" },
    ],
    caption: "Every lesson shows code like this: each part labeled.",
  }) + `<div class="hero-err">${codeBlock(`greet(42);`, { numbers: false })}<div class="he-msg"><span class="tag-bad">${ic("x")} TS2345</span> You passed a <b>number</b> into the function, but it expects <b>string</b>.</div></div>`;
}

// ───────────────────────── Method page (the "why") ─────────────────────────
function methodPage() {
  setCrumb(`<a href="#/">Home</a> ${ic("caret-right")} How this course teaches`);
  app.innerHTML = sheet(`<div class="method-page">
    ${panel("A", "Why the course is built this way", "method", `<div class="body">
      ${bodyHTML([
        "This course follows a simple idea. As AI tools do more of the typing, your value moves up: to **understanding**, **judging** and **directing** code. So the goal is not to memorize syntax. The goal is to *see* what TypeScript sees.",
        { h: "1. Plain words" },
        "The lessons use a style close to **ASD-STE100**, the Simplified Technical English made for aircraft maintenance manuals. It has strict rules: short sentences, one instruction per sentence, active voice, one word for one meaning. We use about 80% of it. The result is text that is easy to read when the idea is hard.",
        { table: { cols: ["Instead of", "We write"], rows: [["✗ It is imperative that the developer ensures that types are annotated.", "✓ Write the type."], ["✗ Utilize discriminated unions to facilitate exhaustive checking.", "✓ Give each case a `kind`. Then TypeScript can check that you handle every case."]] } },
        { h: "2. Pictures, then words" },
        "Hard ideas are easier to see than to read. So many lessons use annotated code, diagrams and short explainers that you can step through.",
        { h: "3. Live pages, not static text" },
        "The real TypeScript compiler runs inside this page. When the lesson says *TypeScript will complain*, you can see it complain. Hover over a name and you see its type. Nothing is faked.",
        { h: "4. Why before how" },
        "Every lesson starts with the problem. You learn a tool when you know the pain it removes.",
        { h: "5. Build things" },
        "Check-ins after each idea keep you honest. A build after each module makes it stick. A project after each part makes it yours.",
      ])}</div>`)}
  </div>`, { rows: 3 });
}

// ───────────────────────── Module page ─────────────────────────
function modulePage(mod) {
  const def = MODULES[mod.id];
  setCrumb(`<a href="#/">TypeScript</a> ${ic("caret-right")} <span>Part ${mod.part.n}</span> ${ic("caret-right")} <b>${esc(mod.title)}</b>`);
  const lessons = def.lessons
    .map((l, i) => {
      const done = P.lessonDone(mod.id, l.id);
      const st = Store.data.lessons[P.lessonKey(mod.id, l.id)];
      const started = st && st.step > 0 && !done;
      return `<a class="lesson-row ${done ? "done" : ""}" href="#/m/${mod.id}/${l.id}">
        <span class="lr-n">${String(i + 1).padStart(2, "0")}</span>
        <span class="lr-t"><b>${esc(l.title)}</b><small>${esc(l.blurb || "")}</small></span>
        <span class="lr-meta">${l.steps.length} steps · ~${l.minutes || 8} min</span>
        <span class="lr-st">${done ? `${ic("check-circle", "fill")}` : started ? `<span class="pill">in progress</span>` : ic("arrow-right")}</span>
      </a>`;
    })
    .join("");
  const qb = P.quizBest(mod.id);
  const extra = `
    ${REFS[mod.id] ? `<a class="lesson-row special" href="#/m/${mod.id}/ref"><span class="lr-n">${ic("notebook")}</span><span class="lr-t"><b>Reference sheet</b><small>Everything in this module on one page. For looking things up later.</small></span><span class="lr-meta">1 page</span><span class="lr-st">${ic("arrow-right")}</span></a>` : ""}
    ${def.quiz ? `<a class="lesson-row special" href="#/m/${mod.id}/quiz"><span class="lr-n">${ic("seal-check")}</span><span class="lr-t"><b>Checkpoint</b><small>${def.quiz.length} questions. Pass with 80%.</small></span><span class="lr-meta">${qb != null ? `best ${Math.round(qb * 100)}%` : "not taken"}</span><span class="lr-st">${P.quizPassed(mod.id) ? ic("check-circle", "fill") : ic("arrow-right")}</span></a>` : ""}
    ${def.build ? `<a class="lesson-row special build" href="#/m/${mod.id}/build"><span class="lr-n">${ic("hammer")}</span><span class="lr-t"><b>Build: ${esc(def.build.title)}</b><small>${esc(def.build.tagline)}</small></span><span class="lr-meta">${def.build.milestones.length} milestones</span><span class="lr-st">${P.projDone(`${mod.id}-build`) ? ic("check-circle", "fill") : ic("arrow-right")}</span></a>` : ""}`;
  app.innerHTML = sheet(`<div class="module-page">
    <div class="mod-head">
      <div class="mh-num">${mod.id.replace("m", "")}</div>
      <div><div class="eyebrow">Part ${mod.part.n} · ${esc(mod.part.title)}</div><h1>${esc(mod.title)}</h1><p class="lede">${md(def.goal)}</p></div>
    </div>
    <div class="mod-grid">
      ${panel("A", "Lessons", `${def.lessons.length} lessons + checkpoint + build`, `<div class="lesson-list">${lessons}${extra}</div>`, "span-2")}
      <div class="mod-side">
        ${panel("B", "Why this module", "", `<div class="body">${bodyHTML([].concat(def.why))}</div>`)}
        ${panel("C", "You will be able to", "", `<ul class="can-list">${def.skills.map((s) => `<li>${ic("check")}<span>${md(s)}</span></li>`).join("")}</ul>`)}
      </div>
    </div>
  </div>`, { rows: 4 });
}

// ───────────────────────── Spaced review ─────────────────────────
// Questions you answered come back later: after 1, 3, 7, 16, 35, then 90 days.
// A first-try correct answer moves a question to the next box. A miss sends it back to box 0.
const SRS_DAYS = [1, 3, 7, 16, 35, 90];
const REVIEWABLE = new Set(["mcq", "predict", "spot", "fill", "order"]);
const DAY = 864e5;

const SRS = {
  get data() { return (Store.data.srs = Store.data.srs || {}); },
  find(id) {
    const [mod, rest] = id.split("/");
    const [where, idx] = rest.split("#");
    const M = MODULES[mod];
    if (!M) return null;
    if (where === "quiz") return M.quiz && M.quiz[+idx] ? { step: M.quiz[+idx], mod, label: `${findModule(mod)?.title} · checkpoint` } : null;
    const l = M.lessons.find((x) => x.id === where);
    return l && l.steps[+idx] ? { step: l.steps[+idx], mod, label: `${findModule(mod)?.title} · ${l.title}` } : null;
  },
  enrolLesson(modId, lesson) {
    lesson.steps.forEach((s, i) => {
      const id = `${modId}/${lesson.id}#${i}`;
      if (REVIEWABLE.has(s.type) && !this.data[id]) this.data[id] = { box: 0, due: Date.now() + DAY };
    });
    Store.save();
  },
  enrolQuiz(modId) {
    (MODULES[modId].quiz || []).forEach((q, i) => {
      const id = `${modId}/quiz#${i}`;
      if (!this.data[id]) this.data[id] = { box: 0, due: Date.now() + DAY };
    });
    Store.save();
  },
  due() {
    const now = Date.now();
    return Object.entries(this.data).filter(([id, v]) => v.due <= now && this.find(id)).sort((a, b) => a[1].due - b[1].due).map(([id]) => id);
  },
  nextDue() {
    const t = Object.values(this.data).map((v) => v.due).filter((d) => d > Date.now()).sort((a, b) => a - b)[0];
    return t || null;
  },
  grade(id, firstTry) {
    const v = this.data[id] || { box: 0 };
    v.box = firstTry ? Math.min(SRS_DAYS.length - 1, v.box + 1) : 0;
    v.due = Date.now() + SRS_DAYS[firstTry ? v.box : 0] * DAY;
    this.data[id] = v;
    Store.save();
  },
};

function reviewPage(mode) {
  setCrumb(`<a href="#/">TypeScript</a> ${ic("caret-right")} <b>Review</b>`);
  let ids = SRS.due();
  const practice = mode === "practice";
  if (practice) ids = shuffle(Object.keys(SRS.data).filter((id) => SRS.find(id))).slice(0, 8);
  ids = ids.slice(0, 12);
  if (!ids.length) {
    const nd = SRS.nextDue();
    const total = Object.keys(SRS.data).length;
    app.innerHTML = `<div class="player"><div class="pl-stage"><div class="pl-card"><div class="finish">
      <div class="fin-badge">${ic("cards", "fill")}</div>
      <div class="eyebrow">Review</div>
      <h2>${total ? "Nothing due" : "No questions yet"}</h2>
      <p class="lede">${total ? `You have ${total} questions in your deck. The next one comes back ${nd ? relDay(nd) : "later"}. Short reviews spread over days beat long ones on a single day.` : "Finish a lesson. Its questions join your review deck, and come back over the next days and weeks so you do not forget them."}</p>
      <div class="row-actions center"><a class="btn ghost" href="#/">Home</a>${total ? `<a class="btn" href="#/review/practice">Practice anyway ${ic("arrow-right")}</a>` : ""}</div>
    </div></div></div></div>`;
    return;
  }
  let i = 0, right = 0, stepEl = null, answered = false;
  app.innerHTML = `<div class="player quiz">
    <div class="pl-top"><a class="pl-x" href="#/">${ic("x")}</a><div class="pl-bar">${ids.map(() => `<span class="seg"></span>`).join("")}</div><span class="pl-count"></span></div>
    <div class="pl-stage"></div>
    <div class="pl-foot"><div class="pl-foot-in"><span class="quiz-score"></span><span class="pl-hint hide-sm">${practice ? "Practice: does not change your schedule" : "First tries count"}</span><button class="btn next-btn" disabled>Next ${ic("arrow-right")}</button></div></div>
  </div>`;
  const nextBtn = $(".next-btn");
  function render() {
    answered = false;
    const id = ids[i];
    const f = SRS.find(id);
    const ctx = {
      key: `review-${id}`,
      complete(xp) {
        if (answered) return;
        answered = true;
        const first = xp >= 10;
        if (first) right++;
        if (!practice) SRS.grade(id, first);
        Store.addXP(first ? 4 : 1);
        $$(".pl-bar .seg")[i].className = "seg " + (first ? "done" : "miss");
        $(".quiz-score").innerHTML = `Remembered <b>${right}</b> / ${i + 1}`;
        nextBtn.disabled = false;
      },
    };
    stepEl = Steps[f.step.type](f.step, ctx);
    const k = $(".step-kicker", stepEl);
    if (k) k.innerHTML = `${ic("cards")} Review · ${esc(f.label)}`;
    const st = $(".pl-stage");
    st.innerHTML = "";
    const w = document.createElement("div"); w.className = "pl-card"; w.appendChild(stepEl); st.appendChild(w);
    nextBtn.disabled = true;
    nextBtn.innerHTML = i === ids.length - 1 ? `Finish ${ic("flag-checkered")}` : `Next ${ic("arrow-right")}`;
    $(".pl-count").textContent = `${i + 1} / ${ids.length}`;
    $$(".pl-bar .seg")[i].classList.add("on");
  }
  nextBtn.onclick = () => {
    if (i < ids.length - 1) { i++; return render(); }
    $(".pl-foot").hidden = true;
    const nd = SRS.nextDue();
    $(".pl-stage").innerHTML = `<div class="pl-card"><div class="finish">
      <div class="fin-badge">${ic("cards", "fill")}</div><div class="eyebrow">Review done</div>
      <h2>${right} / ${ids.length}</h2>
      <p class="lede">${practice ? "Practice rounds do not change your schedule." : `Remembered questions come back later and later. Missed ones come back tomorrow.${nd ? ` Next review: ${relDay(nd)}.` : ""}`}</p>
      <div class="row-actions center"><a class="btn" href="#/">Home ${ic("arrow-right")}</a></div></div></div>`;
    confetti();
  };
  render();
}

function relDay(t) {
  const d = Math.round((t - Date.now()) / DAY);
  return d <= 0 ? "today" : d === 1 ? "tomorrow" : `in ${d} days`;
}

// ───────────────────────── Reference sheet ─────────────────────────
function refTableHTML(sec) {
  return `<table class="spec-table ref-table"><tbody>${sec.rows
    .map(([code, meaning]) => {
      const avoid = code.startsWith("✗");
      const c = avoid ? code.slice(1).trim() : code;
      const isCode = !/^TS\d+$/.test(c);
      return `<tr class="${avoid ? "avoid" : ""}"><td class="ref-code">${avoid ? `<span class="ref-x">${ic("x")}</span>` : ""}${isCode ? `<pre class="cm-s-forge">${hl(c)}</pre>` : `<b class="mono">${esc(c)}</b>`}</td><td>${md(meaning)}</td></tr>`;
    })
    .join("")}</tbody></table>`;
}

function refPage(mod) {
  const secs = REFS[mod.id] || [];
  setCrumb(`<a href="#/">TypeScript</a> ${ic("caret-right")} <a href="#/m/${mod.id}">${esc(mod.title)}</a> ${ic("caret-right")} <b>Reference</b>`);
  const others = allModules().filter((m) => REFS[m.id]);
  app.innerHTML = sheet(`<div class="ref-page">
    <div class="ref-top">
      <div><div class="eyebrow">Reference sheet · Module ${mod.id.replace("m", "")}</div><h1>${esc(mod.title)}</h1></div>
      <div class="ref-actions">
        <select class="ref-jump">${others.map((m) => `<option value="${m.id}" ${m.id === mod.id ? "selected" : ""}>${m.id.replace("m", "")} · ${esc(m.title)}</option>`).join("")}</select>
        <button class="btn ghost sm" onclick="print()">${ic("printer")} Print</button>
      </div>
    </div>
    <div class="ref-grid">${secs.map((s, i) => panel("ABCDEFGH"[i], esc(s.title), "", refTableHTML(s))).join("")}</div>
    <p class="ref-foot muted small">${ic("x")} rows mark things to avoid. Lessons explain the why.</p>
  </div>`, { rows: 3 });
  $(".ref-jump").onchange = (e) => (location.hash = `#/m/${e.target.value}/ref`);
}

// ───────────────────────── Lesson player ─────────────────────────
function lessonPage(mod, lesson) {
  const def = MODULES[mod.id];
  const key = P.lessonKey(mod.id, lesson.id);
  const st = (Store.data.lessons[key] = Object.assign({ step: 0, done: false, max: 0 }, Store.data.lessons[key] || {}));
  const idx = def.lessons.indexOf(lesson);
  setCrumb(`<a href="#/">TypeScript</a> ${ic("caret-right")} <a href="#/m/${mod.id}">${esc(mod.title)}</a> ${ic("caret-right")} <b>${esc(lesson.title)}</b>`);
  // A lesson starts with its "why" card.
  const steps = [
    { type: "intro", why: lesson.why, youWill: lesson.youWill },
    ...lesson.steps,
  ];
  let i = st.done ? 0 : Math.min(st.step, steps.length - 1);
  let stepEl = null;
  const completed = new Set();
  for (let k = 0; k < Math.min(st.max || 0, steps.length); k++) completed.add(k);

  app.innerHTML = `<div class="player">
    <div class="pl-top">
      <a class="pl-x" href="#/m/${mod.id}" title="Back to module">${ic("x")}</a>
      <div class="pl-bar">${steps.map((s, k) => `<button class="seg" data-k="${k}" title="${esc(stepLabel(s))}"></button>`).join("")}</div>
      <span class="pl-count"></span>
      <div class="ask-wrap">
        <button class="btn ghost sm ask-btn" title="Ask Claude about this step">${ic("chat-circle-dots")} <span class="hide-sm">Ask</span></button>
        <div class="ask-menu" hidden>
          <div class="ask-h">Copies this step (and your code) as a prompt, then opens Claude. Paste it there.</div>
          ${ASK_PRESETS.map((p, k) => `<button data-k="${k}">${ic(p.icon)} ${esc(p.label)}</button>`).join("")}
        </div>
      </div>
    </div>
    <div class="pl-stage"></div>
    <div class="pl-foot"><div class="pl-foot-in">
      <button class="btn ghost back-btn">${ic("arrow-left")} Back</button>
      <span class="pl-hint hide-sm"></span>
      <button class="btn next-btn">Continue ${ic("arrow-right")}</button>
    </div></div>
  </div>`;
  const stage = $(".pl-stage"), nextBtn = $(".next-btn"), backBtn = $(".back-btn");

  function render() {
    if (stepEl && stepEl.destroy) stepEl.destroy();
    Tip.hide();
    const s = steps[i];
    const ctx = {
      key: `${key}#${i}`,
      complete(xp) {
        if (!completed.has(i)) { completed.add(i); if (xp) { Store.addXP(xp); floatXP(xp); } }
        nextBtn.disabled = false;
        paintBar();
      },
      next: () => go(1),
    };
    stepEl = s.type === "intro" ? introStep(mod, lesson, idx, ctx) : (Steps[s.type] || Steps.read)(s, ctx);
    stage.innerHTML = "";
    const wrap = document.createElement("div");
    wrap.className = "pl-card" + (stepEl.wide ? " wide" : "");
    wrap.appendChild(stepEl);
    stage.appendChild(wrap);
    stepEl.onShow && stepEl.onShow();
    nextBtn.disabled = !completed.has(i);
    backBtn.disabled = i === 0;
    nextBtn.innerHTML = i === steps.length - 1 ? `Finish lesson ${ic("flag-checkered")}` : `Continue ${ic("arrow-right")}`;
    $(".pl-count").textContent = `${i + 1} / ${steps.length}`;
    $(".pl-hint").innerHTML = nextBtn.disabled ? `${ic("lock-simple")} Finish this step to continue` : `Press <kbd>Enter</kbd> to continue`;
    st.step = i;
    st.max = Math.max(st.max || 0, i);
    Store.save();
    paintBar();
    window.scrollTo({ top: 0 });
  }
  function paintBar() {
    $$(".pl-bar .seg").forEach((b, k) => {
      b.className = "seg" + (k === i ? " on" : completed.has(k) ? " done" : "") + (steps[k].type === "code" ? " code" : "");
      b.disabled = !(completed.has(k) || k <= (st.max || 0));
    });
    $(".pl-hint").innerHTML = nextBtn.disabled ? `${ic("lock-simple")} Finish this step to continue` : `Press <kbd>Enter</kbd> to continue`;
  }
  function go(d) {
    if (d > 0 && !completed.has(i)) return;
    if (d > 0 && i === steps.length - 1) return finish();
    i = Math.max(0, Math.min(steps.length - 1, i + d));
    render();
  }
  function finish() {
    const first = !st.done;
    st.done = true; st.step = 0;
    if (first) Store.addXP(30);
    SRS.enrolLesson(mod.id, lesson);
    Store.save();
    if (stepEl && stepEl.destroy) stepEl.destroy();
    confetti();
    const nextL = def.lessons[idx + 1];
    const nextHref = nextL ? `#/m/${mod.id}/${nextL.id}` : def.quiz ? `#/m/${mod.id}/quiz` : `#/m/${mod.id}`;
    const nextLabel = nextL ? `Next: ${nextL.title}` : def.quiz ? "Take the checkpoint" : "Back to module";
    stage.innerHTML = `<div class="pl-card"><div class="finish">
      <div class="fin-badge">${ic("seal-check", "fill")}</div>
      <div class="eyebrow">Lesson ${idx + 1} complete</div>
      <h2>${esc(lesson.title)}</h2>
      ${first ? `<div class="fin-xp">+30 XP for finishing</div>` : ""}
      ${lesson.youWill ? `<ul class="can-list">${lesson.youWill.map((s) => `<li>${ic("check")}<span>${md(s)}</span></li>`).join("")}</ul>` : ""}
      <p class="fin-note">${ic("cards")} This lesson's questions joined your review deck. They come back tomorrow, then less and less often.</p>
      <div class="row-actions center"><a class="btn ghost" href="#/m/${mod.id}">Module overview</a><a class="btn" href="${nextHref}">${esc(nextLabel)} ${ic("arrow-right")}</a></div>
    </div></div>`;
    $(".pl-foot").hidden = true;
    $$(".pl-bar .seg").forEach((b) => (b.className = "seg done"));
  }
  nextBtn.onclick = () => go(1);
  backBtn.onclick = () => go(-1);
  wireAsk(() => ({ where: `${mod.title} › ${lesson.title} › step ${i + 1} (${stepLabel(steps[i])})`, el: stepEl }));
  $$(".pl-bar .seg").forEach((b) => (b.onclick = () => { const k = +b.dataset.k; if (k <= (st.max || 0) || completed.has(k)) { i = k; render(); } }));
  const onKey = (e) => {
    if (e.key !== "Enter" || e.metaKey || e.ctrlKey) return;
    const tag = (e.target.tagName || "").toLowerCase();
    if (tag === "input" || tag === "textarea" || tag === "select" || e.target.closest(".CodeMirror")) return;
    if (tag === "button" || tag === "a") return;
    if (stepEl && stepEl.keyNext && stepEl.keyNext()) return;
    if (!nextBtn.disabled) { e.preventDefault(); go(1); }
  };
  document.addEventListener("keydown", onKey);
  current = { destroy() { document.removeEventListener("keydown", onKey); if (stepEl && stepEl.destroy) stepEl.destroy(); } };
  render();
}

// ───────────────────────── Ask Claude about a step ─────────────────────────
const ASK_PRESETS = [
  { label: "Explain this more simply", icon: "lightbulb", q: "Explain this step to me more simply. Use plain words and one small example." },
  { label: "Give me another example", icon: "shuffle", q: "Give me a different real-world example of this idea, from a web app." },
  { label: "Why does this matter?", icon: "compass", q: "Why does this matter in real front-end work? When would I hit this?" },
  { label: "Help with my code", icon: "bug", q: "Look at my code and the errors. Give me a hint to fix it. Do not give the full answer yet." },
  { label: "My own question…", icon: "pencil-simple", q: "My question: " },
];

function wireAsk(getCtx) {
  const btn = $(".ask-btn"), menu = $(".ask-menu");
  if (!btn) return;
  btn.onclick = (e) => { e.stopPropagation(); menu.hidden = !menu.hidden; };
  if (!wireAsk.bound) {
    wireAsk.bound = true;
    document.addEventListener("click", (e) => { const m = $(".ask-menu"); if (m && !e.target.closest(".ask-wrap")) m.hidden = true; });
  }
  $$("button[data-k]", menu).forEach((b) => (b.onclick = async () => {
    const p = ASK_PRESETS[+b.dataset.k];
    const { where, el } = getCtx();
    menu.hidden = true;
    let text = (el ? el.innerText : "").replace(/\n{3,}/g, "\n\n").trim();
    if (text.length > 3500) text = text.slice(0, 3500) + "\n…";
    const cmEl = el && el.querySelector(".CodeMirror");
    const code = cmEl && cmEl.CodeMirror && !cmEl.closest(".readonly") ? cmEl.CodeMirror.getValue() : "";
    const errs = code && TSEngine.state === "ready" ? TSEngine.check(code).map((d) => `Line ${d.line}: ${d.message.split("\n")[0]}`).join("\n") : "";
    const prompt = [
      "I am learning TypeScript with an interactive course. I am a designer moving into front-end engineering. Please answer in plain, simple English, with short sentences.",
      `Where I am: ${where}`,
      `What the step says:\n"""\n${text}\n"""`,
      code ? `My code:\n\`\`\`ts\n${code}\n\`\`\`` : "",
      errs ? `Current type errors:\n${errs}` : "",
      p.q,
    ].filter(Boolean).join("\n\n");
    try {
      await navigator.clipboard.writeText(prompt);
      toast(`${ic("clipboard-text")} Prompt copied. Paste it into Claude${p.q.endsWith(": ") ? " and add your question" : ""}.`, "ok");
    } catch (e) {
      toast("Could not copy. Your browser blocked the clipboard.");
      return;
    }
    window.open("https://claude.ai/new", "_blank", "noopener");
  }));
}

function stepLabel(s) {
  return { intro: "Why", read: s.title || "Read", explainer: "Explainer", mcq: "Check-in", predict: "Predict", fill: "Fill in", order: "Order", code: s.title || "Code", spot: "Spot the error", widget: s.title || "Try it", recap: "Recap", explore: "Explore", review: "Code review", checklist: s.title || "On your computer" }[s.type] || s.type;
}

function introStep(mod, lesson, idx, ctx) {
  const el = document.createElement("div");
  el.className = "step step-intro";
  el.innerHTML = `<div class="intro-top"><span class="intro-n">${String(idx + 1).padStart(2, "0")}</span><div><div class="eyebrow">${esc(mod.title)} · Lesson ${idx + 1}</div><h1>${esc(lesson.title)}</h1></div></div>
    <div class="intro-grid">
      <div class="intro-why"><div class="ih">${ic("compass")} Why you are learning this</div>${bodyHTML([].concat(lesson.why || []))}</div>
      <div class="intro-will"><div class="ih">${ic("target")} By the end, you can</div><ul class="can-list">${(lesson.youWill || []).map((s) => `<li>${ic("check")}<span>${md(s)}</span></li>`).join("")}</ul>
      <div class="intro-meta">${ic("clock")} about ${lesson.minutes || 8} minutes · ${lesson.steps.length} steps</div></div>
    </div>`;
  ctx.complete(0);
  return el;
}

function floatXP(n) {
  const b = $(".next-btn");
  if (!b) return;
  const r = b.getBoundingClientRect();
  const f = document.createElement("span");
  f.className = "float-xp";
  f.textContent = `+${n} XP`;
  f.style.left = r.left + r.width / 2 + "px";
  f.style.top = r.top - 6 + "px";
  document.body.appendChild(f);
  setTimeout(() => f.remove(), 1000);
}

// ───────────────────────── Checkpoint quiz ─────────────────────────
function quizPage(mod) {
  const def = MODULES[mod.id];
  setCrumb(`<a href="#/">TypeScript</a> ${ic("caret-right")} <a href="#/m/${mod.id}">${esc(mod.title)}</a> ${ic("caret-right")} <b>Checkpoint</b>`);
  const qs = shuffle(def.quiz);
  let i = 0, score = 0, stepEl = null, answered = false;
  app.innerHTML = `<div class="player quiz">
    <div class="pl-top"><a class="pl-x" href="#/m/${mod.id}">${ic("x")}</a><div class="pl-bar">${qs.map(() => `<span class="seg"></span>`).join("")}</div><span class="pl-count"></span></div>
    <div class="pl-stage"></div>
    <div class="pl-foot"><div class="pl-foot-in"><span class="quiz-score"></span><span></span><button class="btn next-btn" disabled>Next ${ic("arrow-right")}</button></div></div>
  </div>`;
  const nextBtn = $(".next-btn");
  function render() {
    answered = false;
    const q = qs[i];
    const ctx = {
      key: `quiz-${mod.id}-${i}`,
      complete(xp) {
        if (answered) return;
        answered = true;
        const firstTry = xp >= 10;
        if (firstTry) score++;
        $$(".pl-bar .seg")[i].className = "seg " + (firstTry ? "done" : "miss");
        nextBtn.disabled = false;
        $(".quiz-score").innerHTML = `Score <b>${score}</b> / ${i + 1}`;
      },
    };
    stepEl = (Steps[q.type || "mcq"])(q, ctx);
    $(".step-head .step-kicker", stepEl) && ($(".step-head .step-kicker", stepEl).innerHTML = `${ic("seal-check")} Checkpoint · question ${i + 1}`);
    const st = $(".pl-stage");
    st.innerHTML = "";
    const w = document.createElement("div"); w.className = "pl-card"; w.appendChild(stepEl); st.appendChild(w);
    nextBtn.disabled = true;
    nextBtn.innerHTML = i === qs.length - 1 ? `See result ${ic("flag-checkered")}` : `Next ${ic("arrow-right")}`;
    $(".pl-count").textContent = `${i + 1} / ${qs.length}`;
    $$(".pl-bar .seg").forEach((b, k) => k === i && b.classList.add("on"));
  }
  nextBtn.onclick = () => {
    if (i < qs.length - 1) { i++; render(); return; }
    const r = score / qs.length;
    const prev = Store.data.quiz[mod.id]?.best ?? 0;
    Store.data.quiz[mod.id] = { best: Math.max(prev, r) };
    SRS.enrolQuiz(mod.id);
    if (r >= 0.8 && prev < 0.8) Store.addXP(50);
    Store.save();
    const pass = r >= 0.8;
    if (pass) confetti();
    $(".pl-foot").hidden = true;
    $(".pl-stage").innerHTML = `<div class="pl-card"><div class="finish">
      <div class="fin-badge ${pass ? "" : "miss"}">${ic(pass ? "seal-check" : "arrow-counter-clockwise", "fill")}</div>
      <div class="eyebrow">Checkpoint · ${esc(mod.title)}</div>
      <h2>${Math.round(r * 100)}%</h2>
      <p class="lede">${pass ? "You passed. Only first tries count, so this is a real result." : "You need 80% to pass. Only first tries count. Look back at the lessons, then try again. The questions come in a new order."}</p>
      ${pass && prev < 0.8 ? `<div class="fin-xp">+50 XP</div>` : ""}
      <div class="row-actions center">
        <a class="btn ghost" href="#/m/${mod.id}">Module overview</a>
        ${pass && def.build ? `<a class="btn" href="#/m/${mod.id}/build">Start the build ${ic("hammer")}</a>` : `<button class="btn" onclick="route()">Try again</button>`}
      </div></div></div>`;
  };
  render();
}

// ───────────────────────── Projects (module builds and part projects) ─────────────────────────
function projectPage(pr) {
  setCrumb(`<a href="#/">TypeScript</a> ${ic("caret-right")} <a href="${pr.back}">${esc(pr.crumb)}</a> ${ic("caret-right")} <b>${esc(pr.title)}</b>`);
  const st = (Store.data.project[pr.id] = Object.assign({ milestone: 0, done: false, code: pr.starter }, Store.data.project[pr.id] || {}));
  let hintsShown = {};
  app.innerHTML = `<div class="project-page">
    <div class="pj-head">
      <div class="ask-wrap pj-ask">
        <button class="btn ghost sm ask-btn">${ic("chat-circle-dots")} Ask about this</button>
        <div class="ask-menu" hidden>
          <div class="ask-h">Copies the current milestone and your code as a prompt, then opens Claude.</div>
          ${ASK_PRESETS.map((p, k) => `<button data-k="${k}">${ic(p.icon)} ${esc(p.label)}</button>`).join("")}
        </div>
      </div>
      <div class="eyebrow">${ic("hammer")} ${esc(pr.kind)}</div>
      <h1>${esc(pr.title)}</h1>
      <p class="lede">${md(pr.tagline)}</p>
    </div>
    <div class="pj-grid">
      <aside class="pj-brief">
        ${pr.why ? `<div class="callout why"><span class="co-ic">${ic("compass")}</span><div><b class="co-t">Why build this</b><p>${md(pr.why)}</p></div></div>` : ""}
        ${pr.brief ? `<details class="pj-details" ${st.milestone === 0 && !st.done ? "open" : ""}><summary>${ic("file-text")} The brief</summary><div class="body">${bodyHTML(pr.brief)}</div></details>` : ""}
        <ol class="milestones"></ol>
        <div class="pj-cur"></div>
      </aside>
      <div class="pj-work"></div>
    </div>
  </div>`;
  const wb = Workbench($(".pj-work"), {
    code: st.code,
    file: pr.file || "project.ts",
    height: 520,
    onChange(v) { st.code = v; clearTimeout(wb._t); wb._t = setTimeout(() => Store.save(), 400); },
    onRun: check,
  });
  wb.onReset(() => { if (confirm("Reset the project to the starter code? Your code will be lost.")) wb.ed.setCode(pr.starter); });
  function drawMilestones() {
    $(".milestones").innerHTML = pr.milestones
      .map((m, k) => `<li class="${k < st.milestone || st.done ? "done" : k === st.milestone ? "on" : ""}"><span class="ms-n">${k < st.milestone || st.done ? ic("check") : k + 1}</span><span>${esc(m.title)}</span></li>`)
      .join("");
    const cur = $(".pj-cur");
    if (st.done) {
      cur.innerHTML = `${pr.afterDone ? `<div class="ms-card after-done"><div class="ms-k">Last step</div><div class="body">${bodyHTML(pr.afterDone)}</div></div>` : ""}<div class="callout tip"><span class="co-ic">${ic("confetti")}</span><div><b class="co-t">You built it.</b><p>Every milestone passes. Keep improving it, or compare with a reference solution.</p>${pr.stretch ? `<p><b>Stretch goals:</b></p><ul class="body-list">${pr.stretch.map((s) => `<li>${md(s)}</li>`).join("")}</ul>` : ""}<div class="row-actions"><button class="btn ghost sm show-ref">${ic("eye")} Reference solution</button></div><div class="ref"></div></div></div>`;
      $(".show-ref").onclick = () => ($(".ref").innerHTML = codeBlock(pr.solution));
      return;
    }
    const m = pr.milestones[st.milestone];
    cur.innerHTML = `<div class="ms-card">
      <div class="ms-k">Milestone ${st.milestone + 1} of ${pr.milestones.length}</div>
      <h3>${md(m.title)}</h3>
      <div class="body">${bodyHTML([].concat(m.task))}</div>
      <div class="check-box"><div class="cb-h">${ic("clipboard-text")} Checks</div><div class="check-list">${checksHTML(plannedChecks(m.check))}</div></div>
      <div class="hint-box">${(hintsShown[st.milestone] || []).map((h, k) => `<div class="hint"><span>Hint ${k + 1}</span>${md(h)}</div>`).join("")}</div>
      <div class="row-actions"><button class="btn check-ms">${ic("play", "fill")} Run & check</button>${m.hints ? `<button class="btn ghost sm hint-ms">${ic("lightbulb")} Hint</button>` : ""}</div>
      <div class="feedback"></div>
    </div>`;
    $(".check-ms").onclick = check;
    const hb = $(".hint-ms");
    if (hb) hb.onclick = () => {
      const arr = (hintsShown[st.milestone] = hintsShown[st.milestone] || []);
      if (arr.length < m.hints.length) arr.push(m.hints[arr.length]);
      drawMilestones();
    };
  }
  async function check() {
    if (st.done) {
      wb.busy(true);
      await TSEngine.load();
      const out = pr.noRun ? NO_RUN_OUT : await TSEngine.run(wb.ed.getCode());
      wb.setOutput(out); wb.tab("out"); wb.busy(false);
      return;
    }
    const m = pr.milestones[st.milestone];
    wb.busy(true);
    try {
      const r = await runChecks(wb.ed.getCode(), m.check || {}, { run: !pr.noRun || !!(m.check && m.check.tests && m.check.tests.length) });
      wb.setOutput(pr.noRun ? NO_RUN_OUT : r.out);
      wb.tab(r.diags.length ? "prob" : "out");
      $(".check-list").innerHTML = checksHTML(r.results);
      if (r.pass) {
        Store.addXP(25);
        confetti(innerWidth * 0.25, innerHeight * 0.5);
        st.milestone++;
        if (st.milestone >= pr.milestones.length) { st.done = true; Store.addXP(100); toast(`${ic("seal-check", "fill")} Project complete! +100 XP`, "ok"); }
        else toast(`${ic("check-circle", "fill")} Milestone done. +25 XP`, "ok");
        Store.save();
        setTimeout(drawMilestones, 900);
      } else {
        feedback($(".pj-cur"), false, m.failMsg || "Look at the checks above. Fix the red ones, then run again.", "Not yet.");
      }
    } catch (e) { wb.setOutput({ logs: [], error: e.message, ms: 0 }); }
    wb.busy(false);
  }
  drawMilestones();
  wireAsk(() => ({ where: `${pr.title} › milestone ${Math.min(st.milestone + 1, pr.milestones.length)}`, el: { innerText: $(".pj-cur").innerText, querySelector: () => $(".pj-work .CodeMirror") } }));
  current = { destroy: () => wb.ed.destroy() };
}

// ───────────────────────── Boot ─────────────────────────
function applyTheme() {
  const t = Store.data.theme;
  if (t) document.documentElement.dataset.theme = t; else delete document.documentElement.dataset.theme;
  const dark = t ? t === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
  $("#themeBtn").innerHTML = ic(dark ? "sun" : "moon", "regular");
}
$("#themeBtn").onclick = () => {
  const dark = Store.data.theme ? Store.data.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
  Store.data.theme = dark ? "light" : "dark";
  Store.save();
  applyTheme();
};
applyTheme();
updateStats();
// Lessons finished before the review deck existed still join it.
for (const m of allModules()) {
  const def = MODULES[m.id];
  if (!def) continue;
  def.lessons.forEach((l) => P.lessonDone(m.id, l.id) && SRS.enrolLesson(m.id, l));
  if (P.quizPassed(m.id)) SRS.enrolQuiz(m.id);
}
TSEngine.setState("idle");
window.addEventListener("hashchange", route);
route();
// Offline support and "install as app". Updates still arrive: course files always try the network first.
if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
  navigator.serviceWorker.register("sw.js").catch(() => {});
}
// Warm up the compiler in the background, so it is ready when you need it.
setTimeout(() => TSEngine.load().catch(() => {}), 1200);
