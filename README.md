# Blueprint — TypeScript

An interactive front-end course. Track 01 is TypeScript, from zero to confident.
Next tracks: Modern React, Next.js, Modern CSS, Animation.

- Short lessons in plain words (about 80% of the way to ASD-STE100)
- Annotated code diagrams and step-through explainers
- The real TypeScript compiler (5.9.3) runs in the page: live red lines, hover for types, errors in plain words
- Check-ins after every idea, a checkpoint quiz and a build after every module, a project after every part
- Code reviews: AI-style code with hidden bugs, some the compiler catches and some only a reviewer can
- A spaced review deck: finished questions come back after 1, 3, 7, 16, 35 and 90 days
- A one-page reference sheet per module
- "Ask about this": copies the current step and your code as a prompt for Claude

## Use it

Live at **https://heysatoshee.github.io/blueprint/**

Install it as an app:
- **Chrome / Edge / Arc:** the install icon at the right of the address bar, or menu › *Cast, save and share* › *Install page as app*.
- **Safari (macOS Sonoma or newer):** File › *Add to Dock*.

Updates arrive by themselves: every push to `main` goes live in about a minute, and the app always checks for new files when it is online. It also opens offline.

Progress is saved in your browser and survives updates. To move it to another browser or device, use **Back up progress** and **Restore** on the home page.

## Run it locally

```bash
python3 serve.py
```

Then open http://localhost:8777.

The compiler lives in `vendor/typescript-5.9.3/` (Apache-2.0, © Microsoft), so the course works offline.
Fonts, icons and the editor load from CDNs.

## Structure

```
index.html
css/styles.css          the spec-sheet design system (light + dark)
js/util.js              helpers, progress store
js/ts-engine.js         loads the compiler, checks code, runs code in a worker
js/editor.js            CodeMirror editor with live errors and hover types
js/steps.js             lesson step types (read, explainer, mcq, predict, spot, fill, order, code, explore…)
js/widgets.js           interactive explainers (erase, infer, fits, flow, shape, bugrace, sandbox)
js/app.js               pages: home, module, lesson player, checkpoint, projects
js/course.js            the roadmap
js/modules/m00–m05.js   lesson content (m00 is an optional JS warm-up)
js/projects/p1.js       Part 1 project
js/refs.js              reference sheets
```

## Content status

| Part | Modules | Status |
|---|---|---|
| 1 · Foundations | (JS Warm-up), Why TypeScript, Shaping Data, Typed Functions, Unions & Narrowing + Budget Tracker project | Ready |
| 2 · Real-World TypeScript | Your Real Setup (ready), Generics, Utility Types, Async & APIs, Classes & Modules | In progress |
| 3 · Thinking in Types | Mapped, Conditional, Template Literal types | Planned |
| 4 · Professional TypeScript | Patterns, Tooling, TypeScript for React | Planned |
