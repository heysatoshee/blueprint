// Module 5: Your Real Setup
// The course playground is training wheels. Here you move to a real editor, terminal and project.
MODULES.m05 = {
  id: "m05",
  title: "Your Real Setup",
  goal: "Run TypeScript on your own computer: Node, a Vite project, VS Code and `tsconfig.json`. Then make a real page respond to clicks, with every element safely typed.",
  why: [
    "Confidence does not come from a playground. It comes from opening your own editor, starting a project, and seeing it run.",
    "This module is short on theory and long on doing. From here on, you can try every lesson's code in your own project too.",
  ],
  skills: ["Install Node and create a Vite + TypeScript project", "Know which tool erases types and which tool checks them", "Read a `tsconfig.json` and know the options that matter", "Use VS Code's TypeScript power moves", "Type page elements safely with `querySelector`"],
  lessons: [
    // ─────────────────────────────────────────── Lesson 1
    {
      id: "l1",
      title: "Your machine, ready",
      blurb: "Node, npm, Vite and VS Code. Your first real project.",
      minutes: 15,
      why: [
        "Until now, the course ran TypeScript for you. Real work happens in a **project folder** on your computer, with real tools.",
        "Each tool has one job. When you know the jobs, error messages and setup guides stop being scary.",
      ],
      youWill: ["Name the job of Node, npm, Vite and VS Code", "Create and run a Vite + TypeScript project", "Know that Vite does **not** check types, and what does"],
      steps: [
        {
          type: "read",
          title: "Four tools, four jobs",
          body: [
            {
              cards: [
                { icon: "hexagon", title: "Node.js", text: "Runs JavaScript outside the browser. All the other tools are programs that Node runs." },
                { icon: "package", title: "npm", text: "Comes with Node. Downloads packages (code other people wrote) into your project, and runs your scripts." },
                { icon: "lightning", title: "Vite", text: "A dev server. It serves your app, strips the types out of your .ts files very fast, and reloads the page when you save." },
              ],
            },
            { cards: [{ icon: "code", title: "VS Code", text: "Your editor. TypeScript is built in: red lines, hover types and quick fixes, like in this course." }, { icon: "cpu", title: "tsc", text: "The TypeScript compiler. In a Vite project, its only job is to **check** types. It is installed with the project." }] },
          ],
        },
        {
          type: "explainer",
          title: "What happens when you run npm run dev",
          scenes: [
            { say: "You save `main.ts` in VS Code. VS Code runs the type checker in the background, so you see red lines while you type.", visual: `<div class="x-row"><div class="x-box x-pop"><b>VS Code</b>main.ts</div><div class="x-arrow blue x-pop x-d1"></div><div class="x-box blue x-pop x-d2"><b>tsc (in the editor)</b>red lines while you type</div></div>` },
            { say: "At the same time, Vite takes the file. It **removes the types**, without checking them. This is why Vite is so fast.", visual: `<div class="x-row"><div class="x-box x-pop"><b>main.ts</b>let n: number = 1;</div><div class="x-arrow x-pop x-d1"></div><div class="x-box x-pop x-d2"><b>Vite</b>strip types only</div><div class="x-arrow x-pop x-d2"></div><div class="x-box x-pop x-d3"><b>browser gets</b>let n = 1;</div></div>` },
            { say: "So here is the trap. **Code with type errors still runs** in the browser. Vite does not stop you. The red lines in the editor are your warning.", visual: `<div class="x-row"><div class="x-box red x-pop"><b>main.ts</b><span class="x-wavy">let n: number = "1";</span></div><div class="x-arrow x-pop x-d1"></div><div class="x-box x-pop x-d2"><b>Vite</b>${ic("check")} serves it anyway</div></div>` },
            { say: "To check the whole project, you run `tsc` yourself: `npx tsc --noEmit`. *No emit* means: check only, do not write files. Teams run this before every merge.", visual: `<div class="x-row"><div class="x-box blue x-pop"><b>npx tsc --noEmit</b>check every file</div><div class="x-arrow red x-pop x-d1"></div><div class="x-box red x-pop x-d2" style="text-align:left"><b>1 error</b>src/main.ts:1:5<small>Type 'string' is not assignable to type 'number'.</small></div></div>` },
            { say: "And `npm run build` makes the final files for your real website. Vite's TypeScript template runs `tsc` first in `build`, so a type error stops the release.", visual: `<div class="x-row"><div class="x-box x-pop"><b>npm run build</b></div><div class="x-arrow x-pop x-d1"></div><div class="x-box blue x-pop x-d2"><b>1. tsc</b>check</div><div class="x-arrow x-pop x-d2"></div><div class="x-box x-pop x-d3"><b>2. vite build</b>dist/ folder</div></div>` },
          ],
        },
        {
          type: "mcq",
          prompt: "Your app runs fine with `npm run dev`. Does that mean there are no type errors?",
          options: ["No. Vite strips types without checking them. Run `npx tsc --noEmit` to check.", "Yes. Vite would stop if there were type errors.", "Yes, because the browser checks types.", "Only if you use Chrome."],
          answer: 0,
          explain: "Vite's dev server never checks types. Only `tsc` (in your editor, or in the terminal) does.",
        },
        {
          type: "checklist",
          title: "Install the tools",
          intro: ["Do these on your computer. Tick each one when it works. (Already installed? Just check the versions.)"],
          items: [
            { do: "Install **Node.js** (the LTS version) from nodejs.org.", see: "an installer. Accept the defaults." },
            { do: "Open a terminal and check Node.", cmd: "node -v", see: "a version like `v22.x` or newer." },
            { do: "Check npm, which comes with Node.", cmd: "npm -v", see: "a version like `10.x` or newer." },
            { do: "Install **VS Code** from code.visualstudio.com, and open it once." },
          ],
          after: [{ tip: "On a Mac, the Terminal app is in Applications › Utilities. In VS Code, you can also open a terminal with **Ctrl + `** (backtick)." }],
        },
        {
          type: "checklist",
          title: "Create your first project",
          intro: ["Now create a project called `ts-lab`. You will use it for the rest of the course."],
          items: [
            { do: "Go to a folder for your projects (for example your Desktop).", cmd: "cd ~/Desktop" },
            { do: "Create a Vite project with the TypeScript template.", cmd: "npm create vite@latest ts-lab -- --template vanilla-ts", see: "\"Scaffolding project in …/ts-lab\". If it asks questions, choose the defaults." },
            { do: "Go into the folder and install the packages.", cmd: "cd ts-lab && npm install", see: "a new `node_modules` folder, and \"added … packages\"." },
            { do: "Start the dev server.", cmd: "npm run dev", see: "\"Local: http://localhost:5173/\". Open that address. You see a Vite + TypeScript page with a counter button." },
            { do: "Open the project in VS Code (in a second terminal tab, or with File › Open Folder).", cmd: "code .", see: "the project files in the sidebar. (If `code` is unknown: in VS Code, open the Command Palette and run *Shell Command: Install 'code' command in PATH*.)" },
          ],
        },
        {
          type: "read",
          title: "A tour of the project",
          body: [
            "Open the sidebar in VS Code. Here is what each file is for.",
            {
              table: {
                cols: ["File", "What it is", "Do you edit it?"],
                rows: [
                  ["`index.html`", "The page. It loads `src/main.ts`.", "✓ Yes"],
                  ["`src/main.ts`", "Where your code starts.", "✓ Yes, a lot"],
                  ["`src/style.css`", "Styles for the page.", "✓ Yes"],
                  ["`package.json`", "The project's name, its packages, and its **scripts** (`dev`, `build`).", "Sometimes"],
                  ["`tsconfig.json`", "Settings for the type checker. Next lesson.", "Sometimes"],
                  ["`node_modules/`", "Downloaded packages. Huge.", "✗ Never. Never commit it to git."],
                ],
              },
            },
            "`npm run dev` works because `package.json` has a script named `dev`:",
            { code: `"scripts": {\n  "dev": "vite",\n  "build": "tsc && vite build",\n  "preview": "vite preview"\n}`, mode: "application/json", label: "package.json (part)" },
          ],
        },
        {
          type: "order",
          prompt: "Put the steps to start a new TypeScript project in order.",
          items: ["`npm create vite@latest my-app -- --template vanilla-ts`", "`cd my-app`", "`npm install`", "`npm run dev`", "Open http://localhost:5173"],
          explain: "Create, enter the folder, install packages, start the server, open the page. You will do this many times.",
        },
        {
          type: "recap",
          points: ["**Node** runs JavaScript tools. **npm** installs packages and runs scripts. **Vite** serves your app and strips types. **VS Code** shows types and errors.", "Vite does **not** check types. Code with type errors still runs.", "`npx tsc --noEmit` checks the whole project. `npm run build` runs it first.", "Never edit or commit `node_modules`."],
          next: "Next: `tsconfig.json`, the settings for the checker.",
        },
      ],
    },

    // ─────────────────────────────────────────── Lesson 2
    {
      id: "l2",
      title: "tsconfig in plain words",
      blurb: "The settings file for the type checker, and the few options that matter.",
      minutes: 10,
      why: [
        "Every TypeScript project has a `tsconfig.json`. It decides **how strict** the checker is. The same code can be fine in one project and full of errors in another.",
        "You do not need to know every option. You need to know the handful that change your daily work.",
      ],
      youWill: ["Read a `tsconfig.json`", "Explain what `strict` turns on", "Add a useful extra check, `noUncheckedIndexedAccess`", "Add a `typecheck` script"],
      steps: [
        {
          type: "read",
          title: "The options that matter",
          body: [
            "Open `tsconfig.json` in your project. It has more lines than this, but these are the important ones.",
            { code: `{\n  "compilerOptions": {\n    "target": "ES2022",\n    "lib": ["ES2023", "DOM", "DOM.Iterable"],\n    "module": "ESNext",\n    "moduleResolution": "bundler",\n    "noEmit": true,\n    "strict": true,\n    "noUnusedLocals": true,\n    "noUnusedParameters": true\n  },\n  "include": ["src"]\n}`, mode: "application/json", label: "tsconfig.json (simplified)" },
            {
              table: {
                cols: ["Option", "In plain words"],
                rows: [
                  ["`strict`", "Turn on all the important checks. **Always `true`.** This course uses strict mode."],
                  ["`target`", "Which JavaScript version to output. Modern browsers handle `ES2022`."],
                  ["`lib`", "Which built-in types exist. `DOM` gives you `document`, `HTMLElement`, `fetch`…"],
                  ["`module` / `moduleResolution`", "How `import` works. With Vite, use `ESNext` and `bundler`."],
                  ["`noEmit`", "Only check. Do not write .js files. Vite makes the files."],
                  ["`noUnused…`", "Errors for variables and parameters you never use. Keeps code tidy."],
                  ["`include`", "Which folders to check."],
                ],
              },
            },
          ],
        },
        {
          type: "read",
          title: "What strict actually does",
          body: [
            "`strict: true` is a shortcut. It turns on a family of checks. You have already met the two most important ones in this course:",
            {
              table: {
                cols: ["Check", "What it catches", "You saw it in"],
                rows: [
                  ["`noImplicitAny`", "Parameters with no type become an error, not a silent `any`.", "Module 1 (TS7006)"],
                  ["`strictNullChecks`", "`null` and `undefined` are not part of other types.", "Module 4"],
                  ["`strictFunctionTypes`", "Callbacks must really fit their function type.", "Module 3"],
                  ["`useUnknownInCatchVariables`", "Caught errors are `unknown`, not `any`.", "Part 2"],
                ],
              },
            },
            { warn: "Some older projects have `strict: false`. TypeScript then lets many bugs through, and feels less useful. When you start a project, keep strict on. When you join one without it, that is a sign to be careful." },
          ],
        },
        {
          type: "read",
          title: "One extra check worth adding",
          body: [
            "Even strict mode trusts you on one thing: reading from a list by position.",
            { code: `const names: string[] = [];\nconst first = names[0];   // type: string  (but it is undefined!)\nfirst.toUpperCase();      // no error, crashes at run time` },
            "The option `noUncheckedIndexedAccess` fixes this. With it, `names[0]` has the type `string | undefined`, and you must check it first.",
            { code: `// with "noUncheckedIndexedAccess": true\nconst first = names[0];   // string | undefined\nfirst?.toUpperCase();     // you must handle it` },
            "Many experienced teams turn it on. It catches real crashes.",
          ],
        },
        {
          type: "mcq",
          prompt: "With `noUncheckedIndexedAccess` on, what is the type of `total`?",
          code: `const prices: number[] = [500, 1200];\nconst total = prices[5];`,
          options: ["`number | undefined`", "`number`", "`undefined`", "`never`"],
          answer: 0,
          explain: "There may be no item at that position. The option makes this honest.",
        },
        {
          type: "checklist",
          title: "Tune your project",
          intro: ["In your `ts-lab` project:"],
          items: [
            { do: "Open `tsconfig.json`. Find `\"strict\": true`." },
            { do: "Add `\"noUncheckedIndexedAccess\": true,` inside `compilerOptions`, next to `strict`." },
            { do: "In `package.json`, add a script: `\"typecheck\": \"tsc --noEmit\"` (inside `scripts`, with a comma after the line before it)." },
            { do: "Run it.", cmd: "npm run typecheck", see: "no output at all. No output means no errors." },
            { do: "Break something on purpose: in `src/main.ts`, add `const n: number = \"oops\";` and run the check again.", cmd: "npm run typecheck", see: "`error TS2322: Type 'string' is not assignable to type 'number'.` Then delete the line." },
          ],
        },
        {
          type: "recap",
          points: ["`tsconfig.json` sets how strict the checker is.", "Always use `\"strict\": true`.", "`noUncheckedIndexedAccess` makes `list[i]` honest: `T | undefined`.", "`npm run typecheck` (`tsc --noEmit`) checks the whole project. No output means no errors."],
        },
      ],
    },

    // ─────────────────────────────────────────── Lesson 3
    {
      id: "l3",
      title: "VS Code and the page",
      blurb: "Editor power moves, and typing real page elements.",
      minutes: 14,
      why: [
        "VS Code's TypeScript features save hours every week, but many developers never learn them.",
        "Then the main event: typing **real elements on a page**. `document.querySelector` can find nothing, and TypeScript will make you handle that. Everything from Module 4 pays off here.",
      ],
      youWill: ["Use hover, go to definition, rename and quick fix", "Type elements with `querySelector<HTMLButtonElement>`", "Handle the `null` case once, cleanly", "Know why narrowing does not reach into a `function` declaration"],
      steps: [
        {
          type: "read",
          title: "Power moves",
          body: [
            {
              table: {
                cols: ["Move", "Mac", "Windows / Linux", "Why"],
                rows: [
                  ["Hover", "mouse", "mouse", "See any type. You know this one."],
                  ["Go to definition", "F12 or ⌘ click", "F12 or Ctrl click", "Jump to where a type or function is made."],
                  ["Rename symbol", "F2", "F2", "Rename everywhere it is used. Safe, unlike find-and-replace."],
                  ["Quick fix", "⌘ .", "Ctrl .", "On a red line: add an import, fix a typo, add a missing property."],
                  ["Suggestions", "Ctrl Space", "Ctrl Space", "List the valid names and options here."],
                  ["Problems panel", "⌘ ⇧ M", "Ctrl ⇧ M", "Every error in the project, in one list."],
                ],
              },
            },
            { tip: "**F2 rename** is the one to learn first. It is how you change a name across 40 files without fear." },
          ],
        },
        {
          type: "checklist",
          title: "Try them",
          intro: ["Open `src/main.ts` and `src/counter.ts` in your project."],
          items: [
            { do: "Hover over `setupCounter` in `main.ts`. Read its type." },
            { do: "Put the cursor on `setupCounter` and press **F12**. VS Code jumps to `counter.ts`." },
            { do: "In `counter.ts`, put the cursor on `counter` (the variable) and press **F2**. Rename it to `count`. Every use changes." },
            { do: "Type `const x: number = \"a\";` and press **⌘ .** (Ctrl .) on the red line. Look at what VS Code offers. Then delete the line." },
          ],
        },
        {
          type: "read",
          title: "Elements can be missing",
          body: [
            "To find an element on a page, you use `document.querySelector`. But the selector might match nothing. So TypeScript gives it a type that **includes `null`**.",
            { code: `const button = document.querySelector("#save");\n// type: Element | null` },
            "Two problems: it might be `null`, and `Element` is too general (it has no `.disabled`, no `.value`). Fix both:",
            {
              anatomy: {
                code: `const button = document.querySelector<HTMLButtonElement>("#save");`,
                marks: [{ at: "querySelector", label: "find one element" }, { at: "<HTMLButtonElement>", label: "say what kind it is" }, { at: `"#save"`, label: "CSS selector", tone: "ink" }],
              },
            },
            "The part in `< >` is a **type argument**. You will learn how it works in the Generics module. For now: it tells TypeScript which kind of element you expect.",
            "Now the type is `HTMLButtonElement | null`. Handle `null` **once**, at the top:",
            { code: `const button = document.querySelector<HTMLButtonElement>("#save");\nif (!button) throw new Error("#save not found");\n\nbutton.disabled = true;   // button is HTMLButtonElement from here on` },
            { table: { cols: ["Element", "Type"], rows: [["`<button>`", "`HTMLButtonElement`"], ["`<input>`", "`HTMLInputElement` (has `.value`, `.checked`)"], ["`<output>`", "`HTMLOutputElement`"], ["`<div>`, `<p>`, any element", "`HTMLElement`"], ["`<form>`", "`HTMLFormElement`"]] } },
          ],
        },
        {
          type: "explore",
          title: "Hover the page code",
          intro: ["This is real page code. **Hover** `input`, `e`, `e.key` and `value`. Notice that nobody wrote the type of `e`: it comes from the event name `\"keydown\"`."],
          code: `const input = document.querySelector<HTMLInputElement>("#search");\nif (!input) throw new Error("#search not found");\n\ninput.addEventListener("keydown", (e) => {\n  if (e.key === "Enter") {\n    const value = input.value.trim();\n    console.log("Search for", value);\n  }\n});\n\nwindow.addEventListener("resize", (e) => {\n  console.log(window.innerWidth);\n});`,
          finds: [{ q: "What is the type of `e` in the keydown handler?", a: "KeyboardEvent" }, { q: "What is the type of `input` after the `if`?", a: "HTMLInputElement" }],
        },
        {
          type: "read",
          title: "A trap: function declarations",
          body: [
            "Narrowing reaches into **arrow functions** made after the check. It does **not** reach into a `function` declaration.",
            { code: `const output = document.querySelector<HTMLOutputElement>("#count");\nif (!output) throw new Error("missing");\n\nconst renderA = () => { output.textContent = "1"; };      // OK\n\nfunction renderB() { output.textContent = "1"; }          // Error: possibly 'null'` },
            "Why? A `function` declaration is **hoisted**: JavaScript makes it before any other line runs, even before the `if`. So TypeScript cannot be sure the check happened. An arrow function stored in a `const` is made at that line, after the check.",
            { tip: "In page code, write handlers and helpers as `const name = () => { ... }` after your null checks." },
          ],
        },
        {
          type: "spot",
          prompt: "Which line has the error?",
          code: `const box = document.querySelector<HTMLDivElement>(".box");\nif (!box) throw new Error("no box");\nconst show = () => { box.hidden = false; };\nfunction hide() { box.hidden = true; }\nshow();`,
          answer: 4,
          explain: "`hide` is a function declaration. It is hoisted above the `if`, so `box` might still be `null` inside it.",
        },
        {
          type: "code",
          title: "Type a small form",
          noRun: true,
          task: [
            "This code runs on a page with an `<input id=\"name\">`, a `<button id=\"greet\">` and a `<p id=\"out\">`. It has **4 type errors**.",
            "Fix them **without** `any`, `as` or `!`. Give each `querySelector` the right element type, and handle `null` once.",
            { note: "This code needs a real page, so it is only type-checked here. Paste it into your Vite project to see it work." },
          ],
          starter: `const nameInput = document.querySelector("#name");\nconst greetButton = document.querySelector("#greet");\nconst out = document.querySelector("#out");\n\nfunction greet() {\n  const name = nameInput.value.trim();\n  out.textContent = name ? \`Hello, \${name}!\` : "Type a name first.";\n}\n\ngreetButton.addEventListener("click", greet);\n`,
          check: {
            noErrors: true,
            notCodeRegex: [["\\bany\\b", "No `any`"], ["\\bas\\s+[A-Z]", "No `as` casts"], ["[\\w)\\]]!\\.", "No `!` shortcut"]],
            types: [
              { name: "`nameInput` is an input element", code: `const t: HTMLInputElement = nameInput;` },
              { name: "`greetButton` is not null after your check", code: `const t: HTMLButtonElement | HTMLElement = greetButton;` },
              { name: "`out` is not null after your check", code: `const t: HTMLElement = out;` },
            ],
          },
          hints: ["`document.querySelector<HTMLInputElement>(\"#name\")`", "`if (!nameInput || !greetButton || !out) throw new Error(\"Missing elements\");`", "Change `function greet()` to `const greet = () => { ... };` so narrowing reaches inside."],
          solution: `const nameInput = document.querySelector<HTMLInputElement>("#name");\nconst greetButton = document.querySelector<HTMLButtonElement>("#greet");\nconst out = document.querySelector<HTMLParagraphElement>("#out");\nif (!nameInput || !greetButton || !out) throw new Error("Missing elements");\n\nconst greet = () => {\n  const name = nameInput.value.trim();\n  out.textContent = name ? \`Hello, \${name}!\` : "Type a name first.";\n};\n\ngreetButton.addEventListener("click", greet);\n`,
          success: "That pattern (type the element, check for null once, use arrow functions after) is how you write safe page code.",
        },
        {
          type: "recap",
          points: ["Learn F12, F2 and ⌘ . (Ctrl .) first.", "`querySelector` may return `null`. Use `querySelector<HTMLButtonElement>(...)` to say the kind of element.", "Check for `null` once, near the top, and throw if missing.", "Event parameters like `e` get their type from the event name.", "Narrowing reaches arrow functions, not hoisted `function` declarations."],
          next: "Next: the checkpoint, then build a real app on your machine.",
        },
      ],
    },
  ],

  quiz: [
    { type: "mcq", prompt: "Which tool checks your types in a Vite project?", options: ["`tsc` (in the editor, or `tsc --noEmit`)", "Vite's dev server", "The browser", "npm"], answer: 0, explain: "Vite only strips types." },
    { type: "mcq", prompt: "What does `npm install` do?", options: ["Downloads the packages listed in package.json into node_modules", "Starts the dev server", "Checks types", "Publishes your app"], answer: 0, explain: "It installs dependencies." },
    { type: "mcq", prompt: "What should `strict` be in tsconfig.json?", options: ["`true`", "`false`", "It does not matter", "Remove it"], answer: 0, explain: "Strict turns on the checks that make TypeScript useful." },
    { type: "mcq", prompt: "What is the type of `el`?", code: `const el = document.querySelector<HTMLInputElement>("#email");`, options: ["`HTMLInputElement | null`", "`HTMLInputElement`", "`Element`", "`string`"], answer: 0, explain: "It may find nothing, so `null` is included." },
    { type: "spot", code: `const btn = document.querySelector<HTMLButtonElement>("#go");\nif (!btn) throw new Error("no #go");\nconst enable = () => { btn.disabled = false; };\nfunction disable() { btn.disabled = true; }`, answer: 4, explain: "The function declaration is hoisted, so narrowing does not reach it." },
    { type: "mcq", prompt: "Which VS Code key renames a variable everywhere it is used?", options: ["F2", "F12", "⌘ .", "⌘ ⇧ M"], answer: 0, explain: "F2 is Rename Symbol." },
    { type: "mcq", prompt: "Your page shows the right thing, but `npm run typecheck` shows 3 errors. What do you do?", options: ["Fix them. The code works by luck, and the build will fail.", "Ignore them, the page works", "Set strict to false", "Delete tsconfig.json"], answer: 0, explain: "`npm run build` runs tsc first. And type errors are often real bugs waiting." },
  ],

  build: {
    title: "Tip Splitter",
    tagline: "A real page on your machine: inputs, a button and a live result, with every element and event safely typed.",
    why: "This is your first app that runs outside the course. Small, but real: typed elements, events and calculations, in a Vite project you own.",
    file: "main.ts",
    noRun: true,
    brief: [
      "You will write `src/main.ts` for a tip calculator. Build it here (the compiler checks each step), then paste it into your `ts-lab` project to use it.",
      { code: `<label>Bill <input id="bill" type="number" value="12000" /></label>\n<label>Tip % <input id="tip" type="number" value="10" /></label>\n<label>People <input id="people" type="number" value="3" /></label>\n<button id="calc">Split</button>\n<output id="result"></output>`, mode: "text/html", label: "index.html (inside <body>, replacing <div id=\"app\">)" },
    ],
    starter: `// Tip Splitter: src/main.ts\n\n// Milestone 1: find the elements\n\n\n// Milestone 2: the calculation\n\n\n// Milestone 3: wire up the events\n\n`,
    milestones: [
      {
        title: "Find the elements",
        task: ["Get the five elements with `querySelector` and the right element types: `billInput`, `tipInput`, `peopleInput` (inputs), `calcButton` (a button), `result` (an `HTMLOutputElement`).", "Then check them all for `null` in one `if`, and throw an `Error` if any is missing."],
        check: {
          noErrors: true,
          types: [
            { name: "the three inputs are `HTMLInputElement`", code: `const a: HTMLInputElement = billInput; const b: HTMLInputElement = tipInput; const c: HTMLInputElement = peopleInput;`, fail: "Use `querySelector<HTMLInputElement>(...)` and check for null." },
            { name: "`calcButton` is an `HTMLButtonElement`", code: `const a: HTMLButtonElement = calcButton;` },
            { name: "`result` is an `HTMLOutputElement`", code: `const a: HTMLOutputElement = result;` },
          ],
          notCodeRegex: [["[\\w)\\]]!\\.", "No `!` shortcut"], ["\\bas\\s+HTML", "No `as` casts"]],
        },
        hints: ["`const billInput = document.querySelector<HTMLInputElement>(\"#bill\");`", "`if (!billInput || !tipInput || !peopleInput || !calcButton || !result) throw new Error(\"Missing elements\");`"],
      },
      {
        title: "The calculation",
        task: [
          "Write a pure function (no page code inside) with a result type:",
          { code: `type Split =\n  | { ok: true; perPerson: number; tip: number }\n  | { ok: false; error: string };\n\nconst split = (bill: number, tipPercent: number, people: number): Split => { ... };`, label: "shape" },
          { list: ["If `bill` is not more than 0: error `\"Enter a bill\"`", "If `people` is less than 1 or not a whole number: error `\"People must be 1 or more\"`", "Otherwise `tip = bill * tipPercent / 100` and `perPerson = (bill + tip) / people`"] },
          { tip: "`Number.isInteger(n)` checks for a whole number." },
        ],
        check: {
          noErrors: true,
          types: [{ name: "`split` returns `Split`", code: `__expect<__Equal<ReturnType<typeof split>, Split>>();` }],
          tests: [
            { name: "split(12000, 10, 3): tip 1200, 4400 each", code: `const r = split(12000, 10, 3); return r.ok && r.tip === 1200 && r.perPerson === 4400;` },
            { name: "a bill of 0 gives \"Enter a bill\"", code: `const r = split(0, 10, 3); return !r.ok && r.error === "Enter a bill";` },
            { name: "1.5 people gives the people error", code: `const r = split(100, 10, 1.5); return !r.ok && r.error === "People must be 1 or more";` },
            { name: "0 people gives the people error", code: `const r = split(100, 10, 0); return !r.ok && r.error === "People must be 1 or more";` },
          ],
        },
        hints: ["`if (bill <= 0) return { ok: false, error: \"Enter a bill\" };`", "`const tip = (bill * tipPercent) / 100; return { ok: true, tip, perPerson: (bill + tip) / people };`"],
      },
      {
        title: "Wire up the events",
        task: [
          "Make an arrow function `update` that reads the three inputs with `.valueAsNumber`, calls `split`, and writes to `result.textContent`:",
          { list: ["ok: `Tip ₦1200 · ₦4400 each` (round with `Math.round`)", "error: the error message"] },
          "Call `update` when the button is clicked, and when any input fires `\"input\"`. Call it once at the start too.",
        ],
        check: {
          noErrors: true,
          codeRegex: [["addEventListener\\(\\s*[\"']click[\"']", "Listens for `click`"], ["addEventListener\\(\\s*[\"']input[\"']", "Listens for `input`"], ["valueAsNumber", "Reads numbers with `valueAsNumber`"]],
          types: [{ name: "`update` is a function with no parameters", code: `__expect<__Equal<Parameters<typeof update>, []>>();` }],
        },
        hints: ["`const update = () => { const r = split(billInput.valueAsNumber, tipInput.valueAsNumber, peopleInput.valueAsNumber); result.textContent = r.ok ? ... : r.error; };`", "`for (const el of [billInput, tipInput, peopleInput]) el.addEventListener(\"input\", update);`"],
      },
    ],
    afterDone: [
      "Now make it real. In your `ts-lab` project:",
      { steps: ["Put the HTML from the brief into `index.html` (replace `<div id=\"app\"></div>`).", "Replace everything in `src/main.ts` with your code. Delete `src/counter.ts` and its import if VS Code complains.", "Run `npm run dev` and open the page. Change the numbers.", "Run `npm run typecheck`. No output means no errors."] },
      "You just shipped a typed web page from your own editor.",
    ],
    stretch: ["Add tip buttons (10%, 15%, 20%) that set the tip input.", "Show the result in red when it is an error (add a CSS class).", "Format money with `toLocaleString(\"en-NG\", { style: \"currency\", currency: \"NGN\" })`."],
    solution: `// Tip Splitter: src/main.ts\nconst billInput = document.querySelector<HTMLInputElement>("#bill");\nconst tipInput = document.querySelector<HTMLInputElement>("#tip");\nconst peopleInput = document.querySelector<HTMLInputElement>("#people");\nconst calcButton = document.querySelector<HTMLButtonElement>("#calc");\nconst result = document.querySelector<HTMLOutputElement>("#result");\nif (!billInput || !tipInput || !peopleInput || !calcButton || !result) {\n  throw new Error("Missing elements");\n}\n\ntype Split =\n  | { ok: true; perPerson: number; tip: number }\n  | { ok: false; error: string };\n\nconst split = (bill: number, tipPercent: number, people: number): Split => {\n  if (!(bill > 0)) return { ok: false, error: "Enter a bill" };\n  if (people < 1 || !Number.isInteger(people)) return { ok: false, error: "People must be 1 or more" };\n  const tip = (bill * tipPercent) / 100;\n  return { ok: true, tip, perPerson: (bill + tip) / people };\n};\n\nconst update = () => {\n  const r = split(billInput.valueAsNumber, tipInput.valueAsNumber, peopleInput.valueAsNumber);\n  result.textContent = r.ok\n    ? \`Tip ₦\${Math.round(r.tip)} · ₦\${Math.round(r.perPerson)} each\`\n    : r.error;\n};\n\ncalcButton.addEventListener("click", update);\nfor (const el of [billInput, tipInput, peopleInput]) el.addEventListener("input", update);\nupdate();\n`,
  },
};
