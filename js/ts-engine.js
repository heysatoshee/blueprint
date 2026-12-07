// The real TypeScript compiler, running in your browser.
// It loads once (about 3 MB, then cached), and then checks code as you type.

// A copy lives in vendor/typescript, so the course works offline. The CDN is a backup.
const TS_VERSION = "5.9.3";
const TS_LOCAL = `vendor/typescript-${TS_VERSION}/`; // versioned, so a new compiler gets a new cached path
const TS_CDN = `https://cdn.jsdelivr.net/npm/typescript@${TS_VERSION}/lib/`;
let TS_BASE = TS_LOCAL;
const MAIN = "/main.ts";

// Plain-English notes for the error messages you will see most.
// Each one says what is wrong in simple words. The raw message stays visible too.
const PLAIN = {
  2322: (m) => {
    const x = m.match(/Type '(.+?)' is not assignable to type '(.+?)'/);
    return x ? `You gave a **${x[1]}**, but this place only accepts **${x[2]}**.` : "The value does not match the type this place accepts.";
  },
  2345: (m) => {
    const x = m.match(/Argument of type '(.+?)' is not assignable to parameter of type '(.+?)'/);
    return x ? `You passed a **${x[1]}** into the function, but it expects **${x[2]}**.` : "You passed the wrong kind of value into a function.";
  },
  2339: (m) => {
    const x = m.match(/Property '(.+?)' does not exist on type '(.+?)'/);
    return x ? `The type **${x[2]}** has no property called \`${x[1]}\`. Check the spelling, or add it to the type.` : "You asked for a property that this type does not have.";
  },
  2551: (m) => {
    const x = m.match(/Property '(.+?)' does not exist .* Did you mean '(.+?)'/);
    return x ? `There is no \`${x[1]}\`. You probably meant \`${x[2]}\`.` : "A property name is misspelled.";
  },
  2552: (m) => { const x = m.match(/Cannot find name '(.+?)'. Did you mean '(.+?)'/); return x ? `\`${x[1]}\` does not exist. You probably meant \`${x[2]}\`.` : "A name is misspelled."; },
  2304: (m) => { const x = m.match(/Cannot find name '(.+?)'/); return x ? `TypeScript does not know any name \`${x[1]}\`. Did you create it? Is it spelled right?` : "You used a name that does not exist."; },
  2554: (m) => { const x = m.match(/Expected (.+?) arguments?, but got (\d+)/); return x ? `The function needs **${x[1]}** value(s) in the brackets. You gave **${x[2]}**.` : "Wrong number of values passed to the function."; },
  2555: () => "You passed too few values into the function.",
  7006: (m) => { const x = m.match(/Parameter '(.+?)'/); return `TypeScript cannot guess the type of \`${x ? x[1] : "this parameter"}\`. Write its type, for example \`${x ? x[1] : "x"}: string\`.`; },
  7031: (m) => { const x = m.match(/Binding element '(.+?)'/); return `TypeScript cannot guess the type of \`${x ? x[1] : "this value"}\`. Give the parameter a type.`; },
  18047: (m) => { const x = m.match(/'(.+?)' is possibly 'null'/); return `\`${x ? x[1] : "This value"}\` might be **null** (empty). Check it first, for example \`if (${x ? x[1] : "value"}) { ... }\`.`; },
  18048: (m) => { const x = m.match(/'(.+?)' is possibly 'undefined'/); return `\`${x ? x[1] : "This value"}\` might be **undefined** (missing). Check it first before you use it.`; },
  2532: () => "This value might be **undefined** (missing). Check it first before you use it.",
  2531: () => "This value might be **null** (empty). Check it first before you use it.",
  2741: (m) => { const x = m.match(/Property '(.+?)' is missing in type '(.+?)' but required in type '(.+?)'/); return x ? `Your object has no \`${x[1]}\`, but the type **${x[3]}** requires it.` : "Your object is missing a property that the type requires."; },
  2739: () => "Your object is missing some properties that the type requires.",
  2353: (m) => { const x = m.match(/'(.+?)' does not exist in type '(.+?)'/); return x ? `The type **${x[2]}** has no \`${x[1]}\`. Remove it, fix the spelling, or add it to the type.` : "This object has an extra property that the type does not allow."; },
  2561: () => "This object has an extra property that the type does not allow. Check the spelling.",
  2367: () => "This comparison is always false. The two sides can never be equal, because their types do not overlap.",
  2366: () => "The function promises to return a value, but some paths reach the end with no `return`.",
  2355: () => "The function says it returns a value, but it never returns one.",
  2588: (m) => { const x = m.match(/Cannot assign to '(.+?)'/); return `\`${x ? x[1] : "This"}\` was made with \`const\`. You cannot change it. Use \`let\` if it must change.`; },
  2540: (m) => { const x = m.match(/Cannot assign to '(.+?)'/); return `\`${x ? x[1] : "This property"}\` is **readonly**. You can read it, but not change it.`; },
  2349: () => "You tried to call something that is not a function.",
  2365: () => "You cannot use this operator on these types. For example, you cannot subtract a string.",
  2362: () => "The left side of this math must be a number.",
  2363: () => "The right side of this math must be a number.",
  2769: () => "No version of this function accepts these values.",
  2307: () => "Imports from packages do not work in this playground. Everything must be in this one file.",
  2451: (m) => { const x = m.match(/'(.+?)'/); return `You made \`${x ? x[1] : "this name"}\` twice. Each name can be made only once in the same place.`; },
  2448: () => "You used this name before the line that creates it.",
  2454: () => "This variable is used before it gets a value.",
  1005: (m) => { const x = m.match(/'(.+?)' expected/); return `TypeScript expected a \`${x ? x[1] : "symbol"}\` here. Something is missing.`; },
  1128: () => "TypeScript expected a full statement here. Something is incomplete.",
  1109: () => "An expression is missing here.",
  2564: () => "This class property never gets a value. Give it one, or set it in the constructor.",
  2344: () => "This type does not meet the rule (constraint) set by the generic.",
  2352: () => "This conversion with `as` is too big a jump. The types are too different.",
  2571: () => "This value is **unknown**. Check what it is before you use it.",
  18046: (m) => { const x = m.match(/'(.+?)' is of type 'unknown'/); return `\`${x ? x[1] : "This value"}\` is **unknown**. Narrow it first, for example with \`typeof\`.`; },
  2820: (m) => { const x = m.match(/Type '(.+?)' is not assignable to type '(.+?)'. Did you mean '(.+?)'/); return x ? `\`${x[1]}\` is not allowed. You probably meant \`${x[3]}\`.` : "This value is not allowed. Check the spelling."; },
  2678: () => "This case can never match, because the types do not overlap.",
  6133: (m) => { const x = m.match(/'(.+?)'/); return `\`${x ? x[1] : "This"}\` is made but never used.`; },
};

const TSEngine = {
  ts: null,
  ready: null,
  libs: new Map(),
  snaps: new Map(),
  text: "",
  version: 0,
  service: null,
  listeners: new Set(),
  state: "idle",

  setState(s) {
    this.state = s;
    const el = document.getElementById("tsStatus"), t = document.getElementById("tsStatusText");
    if (el) el.dataset.state = s;
    if (t) t.textContent = s === "ready" ? `TS ${TS_VERSION}` : s === "loading" ? "Loading TS…" : s === "error" ? "TS offline" : "TS idle";
    this.listeners.forEach((f) => f(s));
  },

  load() {
    if (this.ready) return this.ready;
    this.setState("loading");
    this.ready = (async () => {
      const loadFrom = (base) => new Promise((res, rej) => {
        const s = document.createElement("script");
        s.src = base + "typescript.js";
        s.onload = res;
        s.onerror = () => { s.remove(); rej(new Error("Could not load the TypeScript compiler. Check your internet connection.")); };
        document.head.appendChild(s);
      });
      try { await loadFrom(TS_LOCAL); TS_BASE = TS_LOCAL; }
      catch (e) { await loadFrom(TS_CDN); TS_BASE = TS_CDN; }
      this.ts = window.ts;
      await this.loadLibs(["es2023", "dom", "dom.iterable"]);
      this.makeService();
      this.setState("ready");
      return this;
    })().catch((e) => {
      this.setState("error");
      this.ready = null;
      throw e;
    });
    return this.ready;
  },

  async fetchText(url, tries = 3) {
    for (let i = 0; i < tries; i++) {
      try {
        const r = await fetch(url);
        if (r.ok) return await r.text();
        if (r.status === 404) return "";
      } catch (e) {}
      await new Promise((res) => setTimeout(res, 300 * (i + 1)));
    }
    throw new Error("Could not load " + url.split("/").pop());
  },

  async loadLibs(roots) {
    const seen = new Set();
    let queue = roots;
    while (queue.length) {
      const batch = [...new Set(queue)].filter((n) => !seen.has(n));
      batch.forEach((n) => seen.add(n));
      queue = [];
      const texts = await Promise.all(
        batch.map((n) => this.fetchText(`${TS_BASE}lib.${n}.d.ts`))
      );
      batch.forEach((n, i) => {
        this.libs.set(`/lib.${n}.d.ts`, texts[i]);
        for (const m of texts[i].matchAll(/\/\/\/\s*<reference lib="([^"]+)"\s*\/>/g)) queue.push(m[1].toLowerCase());
      });
    }
  },

  options() {
    const ts = this.ts;
    return {
      target: ts.ScriptTarget.ES2022,
      module: ts.ModuleKind.ESNext,
      moduleDetection: ts.ModuleDetectionKind.Force, // each file is its own module, so names like `name` do not clash with the browser
      strict: true,
      noImplicitReturns: true,
      noFallthroughCasesInSwitch: true,
      exactOptionalPropertyTypes: false,
      lib: ["lib.es2023.d.ts", "lib.dom.d.ts", "lib.dom.iterable.d.ts"],
      noEmit: true,
      skipLibCheck: true,
    };
  },

  makeService() {
    const ts = this.ts;
    const self = this;
    const host = {
      getScriptFileNames: () => [MAIN],
      getScriptVersion: (f) => (f === MAIN ? String(self.version) : "1"),
      getScriptSnapshot(f) {
        if (f === MAIN) return ts.ScriptSnapshot.fromString(self.text);
        if (!self.libs.has(f)) return undefined;
        if (!self.snaps.has(f)) self.snaps.set(f, ts.ScriptSnapshot.fromString(self.libs.get(f)));
        return self.snaps.get(f);
      },
      getCurrentDirectory: () => "/",
      getCompilationSettings: () => self.options(),
      getDefaultLibFileName: () => "/lib.es2023.d.ts",
      fileExists: (f) => f === MAIN || self.libs.has(f),
      readFile: (f) => (f === MAIN ? self.text : self.libs.get(f)),
      directoryExists: () => true,
      getDirectories: () => [],
    };
    this.service = ts.createLanguageService(host, ts.createDocumentRegistry());
  },

  setText(code) {
    if (code !== this.text) {
      this.text = code;
      this.version++;
    }
  },

  // Returns a list of errors, each with a line, a column and a plain-English note.
  check(code) {
    if (!this.service) return [];
    const ts = this.ts;
    this.setText(code);
    const all = [...this.service.getSyntacticDiagnostics(MAIN), ...this.service.getSemanticDiagnostics(MAIN)];
    return all
      .filter((d) => d.code !== 6133)
      .map((d) => this.fmt(d, code));
  },

  fmt(d, code) {
    const ts = this.ts;
    const message = ts.flattenDiagnosticMessageText(d.messageText, "\n");
    const start = d.start ?? 0;
    const before = code.slice(0, start).split("\n");
    const head = message.split("\n")[0];
    const plainFn = PLAIN[d.code] || (d.code === 2322 || d.code === 2345 ? PLAIN[d.code] : null);
    return {
      start,
      length: d.length ?? 1,
      line: before.length,
      col: before[before.length - 1].length + 1,
      code: d.code,
      message,
      plain: plainFn ? plainFn(head) : null,
      warn: d.category === ts.DiagnosticCategory.Warning,
    };
  },

  quickInfo(code, pos) {
    if (!this.service) return null;
    this.setText(code);
    const info = this.service.getQuickInfoAtPosition(MAIN, pos);
    if (!info) return null;
    return {
      text: this.ts.displayPartsToString(info.displayParts),
      doc: this.ts.displayPartsToString(info.documentation || []),
      start: info.textSpan.start,
      length: info.textSpan.length,
    };
  },

  // The type TypeScript sees at one position, as a short string.
  typeAt(code, pos) {
    if (!this.service) return null;
    this.setText(code);
    const program = this.service.getProgram();
    const sf = program.getSourceFile(MAIN);
    const checker = program.getTypeChecker();
    const ts = this.ts;
    let node = sf;
    const find = (n) => (pos >= n.getStart(sf) && pos < n.getEnd() ? ts.forEachChild(n, find) || n : undefined);
    node = ts.forEachChild(sf, find) || sf;
    const t = checker.getTypeAtLocation(node);
    return checker.typeToString(t, undefined, ts.TypeFormatFlags.NoTruncation);
  },

  // Does `value` fit in type `type`? Used by the "which values fit" widgets.
  accepts(typeText, valueText, prelude = "") {
    const code = `${prelude}\ntype __T = ${typeText};\nconst __v: __T = ${valueText};\n`;
    const errs = this.check(code);
    const typeErrs = errs.filter((e) => e.start < code.indexOf("const __v"));
    if (typeErrs.length) return { bad: true, error: typeErrs[0] };
    return { ok: errs.length === 0, error: errs[0] };
  },

  // Hidden type tests. Each test is a line of TypeScript added after your code.
  // If that line has an error, the test fails.
  typeTests(code, tests) {
    const prelude = `\n\n// ── hidden checks ──\ntype __Equal<A, B> = (<T>() => T extends A ? 1 : 2) extends (<T>() => T extends B ? 1 : 2) ? true : false;\nfunction __expect<T extends true>() {}\ntype __IsAny<T> = 0 extends 1 & T ? true : false;\ntype __Accepts<Param, Arg> = [Arg] extends [Param] ? (__IsAny<Param> extends true ? false : true) : false;\n`;
    let full = code + prelude;
    const ranges = tests.map((t) => {
      const start = full.length;
      full += `{ ${t.code} }\n`;
      return [start, full.length];
    });
    const errs = this.check(full);
    return tests.map((t, i) => {
      const [a, b] = ranges[i];
      const e = errs.find((x) => x.start >= a && x.start < b);
      return { name: t.name, ok: !e, msg: e ? t.fail || e.message : "" };
    });
  },

  transpile(code) {
    const ts = this.ts;
    return ts.transpileModule(code, {
      compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS, removeComments: false },
      reportDiagnostics: false,
    }).outputText;
  },

  // Runs the JavaScript output in a separate worker, with a time limit.
  run(code, { tests = [], timeout = 3000 } = {}) {
    const js = this.transpile(code).replace(/^"use strict";\s*/, "").replace(/Object\.defineProperty\(exports, "__esModule".*\n/, "");
    const testSrc = tests
      .map((t, i) => `try { const __r = await (async () => { ${t.code} })(); __tests.push({ i: ${i}, ok: __r !== false }); } catch (__e) { __tests.push({ i: ${i}, ok: false, msg: String(__e && __e.message || __e) }); }`)
      .join("\n");
    const body = `${js}\n;__done(); ${tests.length ? "\n" + testSrc : ""}`;
    return new Promise((resolve) => {
      const w = new Worker(RUNNER_URL);
      const t0 = performance.now();
      const timer = setTimeout(() => {
        w.terminate();
        resolve({ logs: [], error: "Your code ran for too long and was stopped. Is there a loop that never ends?", tests: [], timedOut: true, ms: timeout });
      }, timeout);
      w.onmessage = (e) => {
        clearTimeout(timer);
        w.terminate();
        const r = e.data;
        r.ms = Math.round(performance.now() - t0);
        r.tests = (r.tests || []).map((x) => ({ name: tests[x.i].name, ok: x.ok, msg: x.ok ? "" : tests[x.i].fail || x.msg || "" }));
        resolve(r);
      };
      w.postMessage({ code: body });
    });
  },
};

// The worker that runs code. It captures console.log and catches errors.
const RUNNER_SRC = `
const out = [];
let pendingTimers = 0, mainDone = false, errored = null, testList = [];
const seen = () => new WeakSet();
function show(v, depth, ws, top) {
  if (typeof v === "string") return top ? v : JSON.stringify(v);
  if (v === undefined) return "undefined";
  if (v === null) return "null";
  if (typeof v === "number" || typeof v === "boolean" || typeof v === "bigint") return String(v) + (typeof v === "bigint" ? "n" : "");
  if (typeof v === "symbol") return v.toString();
  if (typeof v === "function") return v.toString().startsWith("class") ? "[class " + (v.name || "anonymous") + "]" : "[Function " + (v.name || "anonymous") + "]";
  if (v instanceof Error) return v.name + ": " + v.message;
  if (ws.has(v)) return "[Circular]";
  if (depth > 3) return Array.isArray(v) ? "[Array]" : "[Object]";
  ws.add(v);
  if (Array.isArray(v)) return v.length ? "[ " + v.map(x => show(x, depth + 1, ws)).join(", ") + " ]" : "[]";
  if (v instanceof Map) return "Map(" + v.size + ") { " + [...v].map(([k, x]) => show(k, depth + 1, ws) + " => " + show(x, depth + 1, ws)).join(", ") + " }";
  if (v instanceof Set) return "Set(" + v.size + ") { " + [...v].map(x => show(x, depth + 1, ws)).join(", ") + " }";
  if (v instanceof Date) return v.toISOString();
  if (v instanceof Promise) return "Promise { … }";
  const name = v.constructor && v.constructor !== Object ? v.constructor.name + " " : "";
  const keys = Object.keys(v);
  if (!keys.length) return name + "{}";
  return name + "{ " + keys.map(k => (/^[A-Za-z_$][\\w$]*$/.test(k) ? k : JSON.stringify(k)) + ": " + show(v[k], depth + 1, ws)).join(", ") + " }";
}
const fmt = (args) => args.map(a => show(a, 0, seen(), true)).join(" ");
const cons = {
  log: (...a) => out.push({ kind: "log", text: fmt(a) }),
  info: (...a) => out.push({ kind: "log", text: fmt(a) }),
  warn: (...a) => out.push({ kind: "warn", text: fmt(a) }),
  error: (...a) => out.push({ kind: "error", text: fmt(a) }),
  table: (...a) => out.push({ kind: "log", text: fmt(a) }),
};
const _st = self.setTimeout, _ct = self.clearTimeout;
const live = new Set();
const setT = (fn, ms, ...a) => { const id = _st(() => { live.delete(id); try { fn(...a); } catch (e) { errored = errored || String(e && e.message || e); } finish(); }, ms); live.add(id); return id; };
const clearT = (id) => { live.delete(id); _ct(id); finish(); };
let finished = false;
function finish() {
  if (finished || !mainDone || live.size) return;
  finished = true;
  _st(() => postMessage({ logs: out, error: errored, tests: testList }), 0);
}
self.addEventListener("unhandledrejection", (e) => { errored = errored || String(e.reason && e.reason.message || e.reason); });
// A pretend page, so page code (document.querySelector…) can run here without crashing.
// Elements accept any property and ignore events. It is only for testing your plain functions.
const fakeEl = () => new Proxy({}, {
  get(t, p) {
    if (p in t) return t[p];
    if (["addEventListener", "removeEventListener", "focus", "click", "append", "remove", "setAttribute", "replaceChildren"].includes(p)) return () => {};
    if (p === "classList") return (t[p] = { add() {}, remove() {}, toggle() {}, contains() { return false; } });
    if (p === "valueAsNumber") return NaN;
    if (p === "value" || p === "textContent" || p === "innerHTML") return "";
    if (p === "style" || p === "dataset") return (t[p] = {});
    return undefined;
  },
  set(t, p, v) { t[p] = v; return true; },
});
const fakeDoc = { querySelector: fakeEl, getElementById: fakeEl, querySelectorAll: () => [], createElement: fakeEl, body: fakeEl() };
const fakeWin = { addEventListener() {}, removeEventListener() {}, innerWidth: 1024, innerHeight: 768 };
onmessage = async (e) => {
  const AsyncFunction = (async () => {}).constructor;
  try {
    const fn = new AsyncFunction("console", "exports", "module", "require", "setTimeout", "clearTimeout", "__done", "__tests", "document", "window", e.data.code);
    await fn(cons, {}, { exports: {} }, () => { throw new Error("import does not work in this playground"); }, setT, clearT, () => {}, testList, fakeDoc, fakeWin);
  } catch (err) {
    errored = (err && err.name && err.name !== "Error" ? err.name + ": " : "") + String(err && err.message || err);
  }
  mainDone = true;
  _st(finish, 0);
};
`;
const RUNNER_URL = URL.createObjectURL(new Blob([RUNNER_SRC], { type: "text/javascript" }));
