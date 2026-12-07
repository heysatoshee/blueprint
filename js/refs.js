// One-page reference sheets, one per module. For looking things up later.
// Each section: { title, rows: [[code, meaning]] }. Rows starting with "✗" in the code column are things to avoid.
window.REFS = {
  m00: [
    {
      title: "Syntax",
      rows: [
        ["const a = 1; let b = 2;", "`const` stays. `let` can change. Avoid `var`."],
        ["`Hi ${name}`", "Template string: backticks, values inside `${ }`."],
        ["const f = (n) => n * 2;", "Arrow function. Returns automatically without `{ }`."],
        ["const f = (n) => { return n * 2; };", "With `{ }`, you need `return`."],
        ["const make = () => ({ id: 1 });", "Return an object: wrap it in `( )`."],
        ["const { name, age } = user;", "Destructuring an object."],
        ["const [first] = list;", "Destructuring an array."],
        ["const b = [...a, 3];", "Spread: copy and add."],
        ["const u2 = { ...u, age: 37 };", "Spread: copy and replace."],
        ["x > 0 ? \"yes\" : \"no\"", "Ternary: if/else in one line."],
      ],
    },
    {
      title: "List methods",
      rows: [
        ["list.map((x) => ...)", "New array, each item changed."],
        ["list.filter((x) => ...)", "New array, some items kept."],
        ["list.find((x) => ...)", "First match, or `undefined`."],
        ["list.some((x) => ...)", "`true` if any item matches."],
        ["list.includes(v)", "`true` if the value is there."],
        ["list.reduce((acc, x) => ..., start)", "One combined value."],
        ["list.toSorted((a, b) => a - b)", "Sorted copy."],
        ["✗ list.sort() / list.push(x)", "These change the original. Prefer copies."],
      ],
    },
  ],
  m05: [
    {
      title: "Commands",
      rows: [
        ["npm create vite@latest app -- --template vanilla-ts", "Create a TypeScript project."],
        ["npm install", "Download the packages in package.json."],
        ["npm run dev", "Start the dev server (no type check!)."],
        ["npx tsc --noEmit", "Check every file. No output = no errors."],
        ["npm run build", "Type check, then build the final files."],
      ],
    },
    {
      title: "tsconfig.json",
      rows: [
        ["\"strict\": true", "All the important checks. Always on."],
        ["\"noUncheckedIndexedAccess\": true", "`list[i]` becomes `T | undefined`."],
        ["\"noEmit\": true", "tsc only checks. Vite makes the files."],
        ["\"lib\": [\"ES2023\", \"DOM\"]", "Which built-in types exist."],
      ],
    },
    {
      title: "VS Code",
      rows: [
        ["F12", "Go to definition."],
        ["F2", "Rename everywhere."],
        ["⌘ . / Ctrl .", "Quick fix on a red line."],
        ["⌘ ⇧ M / Ctrl ⇧ M", "Problems panel."],
      ],
    },
    {
      title: "Page code",
      rows: [
        ["document.querySelector<HTMLInputElement>(\"#x\")", "Type: `HTMLInputElement | null`."],
        ["if (!el) throw new Error(\"#x missing\");", "Handle null once, at the top."],
        ["el.addEventListener(\"click\", (e) => ...)", "`e` is typed from the event name."],
        ["const render = () => { ... };", "Arrow functions keep narrowing."],
        ["✗ function render() { el.x }", "Hoisted: narrowing does not reach inside."],
      ],
    },
  ],
  m01: [
    {
      title: "Basic types",
      rows: [
        ["let name: string = \"Ada\";", "Text"],
        ["let age: number = 36;", "Any number: whole or decimal"],
        ["let ok: boolean = true;", "true or false"],
        ["✗ let n: Number", "Uppercase types are wrong here. Use lowercase."],
      ],
    },
    {
      title: "Inference",
      rows: [
        ["let city = \"Accra\";", "Type `string`. No annotation needed."],
        ["const city = \"Accra\";", "Type `\"Accra\"` (a literal type). const never changes."],
        ["let items: string[] = [];", "Write the type when there is no value to infer from."],
        ["function f(x: number) {}", "Always type parameters. There is nothing to infer from."],
      ],
    },
    {
      title: "The escape hatch",
      rows: [
        ["✗ let data: any", "Turns off checking. Avoid. Use `unknown` (Part 2) instead."],
      ],
    },
    {
      title: "Errors you will see most",
      rows: [
        ["TS2322", "This value is the wrong kind for this place."],
        ["TS2345", "You passed the wrong kind of value into a function."],
        ["TS2339", "This property does not exist. Often a typo."],
        ["TS2554", "Wrong number of arguments."],
        ["TS7006", "Write a type for this parameter."],
      ],
    },
  ],
  m02: [
    {
      title: "Lists",
      rows: [
        ["let ids: number[] = [1, 2];", "A list of numbers. Same as `Array<number>`."],
        ["let p: [number, number] = [6.5, 3.4];", "A tuple: exactly two numbers, in order."],
        ["let tags: readonly string[]", "A list you cannot change (no push, no pop)."],
      ],
    },
    {
      title: "Objects",
      rows: [
        ["let u: { name: string; age: number }", "An inline object type."],
        ["type User = { name: string; age: number };", "A type alias: a name for a shape."],
        ["interface User { name: string; age: number }", "The same shape, as an interface."],
        ["{ phone?: string }", "Optional. Its type is `string | undefined`."],
        ["{ readonly id: string }", "Cannot change after creation."],
      ],
    },
    {
      title: "Combining shapes",
      rows: [
        ["type Admin = User & { role: string };", "All of User, plus role."],
        ["interface Admin extends User { role: string }", "The same, with an interface."],
      ],
    },
    {
      title: "Safe access",
      rows: [
        ["user.phone ?? \"none\"", "Fallback when null or undefined. Keeps 0 and \"\"."],
        ["✗ user.phone || \"none\"", "Also replaces 0 and \"\". A common bug."],
      ],
    },
  ],
  m03: [
    {
      title: "Signatures",
      rows: [
        ["function area(w: number, h: number): number", "Inputs, then the output type after `):`."],
        ["const double = (n: number): number => n * 2;", "Arrow function, same positions."],
        ["function log(msg: string): void", "Returns nothing useful."],
      ],
    },
    {
      title: "Flexible parameters",
      rows: [
        ["function greet(name: string, title?: string)", "Optional: may be `undefined` inside."],
        ["function pad(text: string, width = 10)", "Default value. Type inferred from it."],
        ["function total(...nums: number[])", "Any number of values, as an array."],
      ],
    },
    {
      title: "Functions as values",
      rows: [
        ["type Fmt = (value: number) => string;", "A function type."],
        ["function run(fn: (n: number) => number)", "A callback parameter."],
        ["const f: Fmt = (v) => \"#\" + v;", "`v` gets its type from context."],
      ],
    },
    {
      title: "Array methods",
      rows: [
        ["list.map((x) => ...)", "A new list of whatever the callback returns."],
        ["list.filter((x) => ...)", "Same item type, fewer items."],
        ["list.reduce((acc, x) => ..., start)", "One value, with the type of `start`."],
        ["list.find((x) => ...)", "The item **or undefined**. Handle both."],
      ],
    },
  ],
  m04: [
    {
      title: "Unions",
      rows: [
        ["let id: number | string;", "One of these types."],
        ["type Size = \"sm\" | \"md\" | \"lg\";", "A fixed menu of exact values."],
        ["let name: string | null;", "May be empty. Strict mode makes you check."],
      ],
    },
    {
      title: "Narrowing",
      rows: [
        ["if (typeof x === \"string\")", "Primitives."],
        ["if (size === \"lg\")", "Literal values."],
        ["if (user) { ... }", "Removes null and undefined."],
        ["if (\"email\" in contact)", "Objects with different properties."],
        ["if (Array.isArray(x))", "Arrays."],
        ["user?.address?.city", "Stop safely at a missing value."],
        ["✗ user!.name", "\"Trust me, it is there.\" Avoid. Narrow instead."],
        ["✗ value as Card", "Forces a type. Only when you truly know more than the compiler."],
      ],
    },
    {
      title: "Discriminated unions",
      rows: [
        ["| { status: \"ok\"; data: T }\n| { status: \"error\"; message: string }", "One shape per state, with a shared literal property."],
        ["switch (s.status) { case \"ok\": ... }", "Each case narrows to its shape."],
        ["default: { const x: never = s; }", "Exhaustive check: errors if a case is missing."],
      ],
    },
  ],
};
