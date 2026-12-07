// The full roadmap. Modules with content live in js/modules/. Projects live in js/projects/.
// Icons are Phosphor icon names (phosphoricons.com).
window.MODULES = window.MODULES || {};
window.PROJECTS = window.PROJECTS || {};

window.COURSE = {
  tracks: [
    {
      id: "ts",
      title: "TypeScript",
      icon: "file-ts",
      status: "live",
      blurb: "From zero to confident. The base for everything after it.",
      parts: [
        {
          n: 1,
          title: "Foundations",
          meta: "no experience needed",
          blurb: "What TypeScript is, why teams use it, and the core types you will write every day.",
          modules: [
            { id: "m00", title: "JavaScript Warm-up", icon: "fire", blurb: "Optional. A fast refresher on modern JS syntax and list methods.", optional: true },
            { id: "m01", title: "Why TypeScript", icon: "lightbulb", blurb: "JavaScript with a checker. Basic types and inference." },
            { id: "m02", title: "Shaping Data", icon: "cube", blurb: "Arrays, objects, type aliases, interfaces, optional and readonly." },
            { id: "m03", title: "Typed Functions", icon: "function", blurb: "Parameters, return types, optional values and callbacks." },
            { id: "m04", title: "Unions & Narrowing", icon: "git-fork", blurb: "One of several types, and how TypeScript tracks which one." },
          ],
          project: { id: "p1", title: "Project: Budget Tracker Core", blurb: "A typed data model and logic for a real money app." },
        },
        {
          n: 2,
          title: "Real-World TypeScript",
          meta: "the everyday toolkit",
          blurb: "Move to your own editor and terminal. Then the tools you use in real apps: generics, utility types, async code and data from the outside world.",
          modules: [
            { id: "m05", title: "Your Real Setup", icon: "desktop-tower", blurb: "Node, Vite, VS Code and tsconfig. Run TypeScript on your own computer." },
            { id: "m06", title: "Generics", icon: "brackets-angle", blurb: "Write one function that works for many types, safely." },
            { id: "m07", title: "Utility Types", icon: "toolbox", blurb: "keyof, typeof, Partial, Pick, Omit, Record and friends." },
            { id: "m08", title: "Async & APIs", icon: "cloud-arrow-down", blurb: "Promises, fetch, unknown data and type guards." },
            { id: "m09", title: "Classes & Modules", icon: "stack", blurb: "Classes, import/export and how files work together." },
          ],
          project: { id: "p2", title: "Project: Typed API Client", blurb: "Fetch, validate and use real data, with no lies in your types." },
        },
        {
          n: 3,
          title: "Thinking in Types",
          meta: "type-level programming",
          blurb: "Make types that build other types. This is how great libraries get their magic.",
          modules: [
            { id: "m10", title: "Mapped Types", icon: "arrows-split", blurb: "Transform every property of a type." },
            { id: "m11", title: "Conditional Types & infer", icon: "flow-arrow", blurb: "If/else for types, and pulling types out of types." },
            { id: "m12", title: "Template Literal Types", icon: "text-aa", blurb: "Types made from strings: routes, events, CSS values." },
          ],
          project: { id: "p3", title: "Project: Type-Safe Event System", blurb: "An event emitter where every name and payload is checked." },
        },
        {
          n: 4,
          title: "Professional TypeScript",
          meta: "ready for real teams",
          blurb: "Patterns, strictness and judgment. The bridge to React and Next.js.",
          modules: [
            { id: "m13", title: "Patterns That Scale", icon: "blueprint", blurb: "satisfies, as const, branded types, Result types and state machines." },
            { id: "m14", title: "Strict Code & Validation", icon: "shield-check", blurb: "Strict flags, linting, declaration files and Zod at the edges." },
            { id: "m15", title: "TypeScript for React", icon: "atom", blurb: "Typing props, state, events and hooks. The bridge to track 02." },
          ],
          project: { id: "p4", title: "Capstone: Typed Form Engine", blurb: "A small form-validation library with types that infer everything." },
        },
      ],
    },
    { id: "react", title: "Modern React", icon: "atom", status: "next", blurb: "Refresh and level up: hooks, Server Components, Suspense, React 19 actions." },
    { id: "next", title: "Next.js", icon: "triangle", status: "planned", blurb: "App Router, server actions, caching, data and deployment." },
    { id: "css", title: "Modern CSS", icon: "paint-brush", status: "planned", blurb: "Grid, container queries, :has(), cascade layers, color and type." },
    { id: "motion", title: "Animation", icon: "wave-sine", status: "planned", blurb: "CSS motion, Motion for React, springs, layout and view transitions." },
  ],
};
