// Module 4: Unions & Narrowing
MODULES.m04 = {
  id: "m04",
  title: "Unions & Narrowing",
  goal: "Say *this OR that* with union types. Then let TypeScript follow your `if` statements and know exactly which one you have.",
  why: [
    "Real values are often one of several things. A response is **loading**, **success** or **error**. A user is signed in, or not. An id is a number or a string.",
    "This module is where TypeScript starts to feel *smart*. It reads your code like a person and narrows the possibilities line by line.",
  ],
  skills: ["Write union types with `|`", "Limit values with literal unions like `\"sm\" | \"md\" | \"lg\"`", "Narrow with `typeof`, `===`, truthiness and `in`", "Handle `null` and `undefined` safely with `?.` and `??`", "Model states with discriminated unions, and check every case with `never`"],
  lessons: [
    // ─────────────────────────────────────────── Lesson 1
    {
      id: "l1",
      title: "This OR that",
      blurb: "Union types and literal unions.",
      minutes: 9,
      why: [
        "Without unions, you would use a wide type like `string` for a size, and allow nonsense like `\"huge-ish\"`.",
        "Unions let you list exactly what is allowed. Typos become errors, and your editor suggests the valid options.",
      ],
      youWill: ["Read and write `A | B`", "Make a literal union for a fixed set of options", "Explain why a union only allows shared operations"],
      steps: [
        {
          type: "read",
          title: "Union types",
          body: [
            "A **union type** means *one of these types*. Write the types with `|` between them. Read `|` as **or**.",
            {
              anatomy: {
                code: `let id: number | string = 42;`,
                marks: [{ at: "id", label: "name" }, { at: "number", label: "this type" }, { at: "|", label: "OR" }, { at: "string", label: "this type" }],
              },
            },
            { code: `id = 42;        // OK\nid = "A-42";    // OK\nid = true;      // Error: boolean is not number or string` },
            "Think of a type as a **set of allowed values**. A union joins the sets together.",
          ],
        },
        {
          type: "widget",
          widget: "fits",
          title: "Which values fit?",
          intro: ["Type any type in the box, or press a preset. Each value shows if it fits. **This is the real compiler.** Try at least three types."],
          name: "Allowed",
          type: "string | number",
          presets: ["string", "number", "string | number", "\"sm\" | \"md\" | \"lg\"", "boolean | null", "number[]", "string | undefined"],
          values: [`"hello"`, `42`, `true`, `null`, `undefined`, `"md"`, `[1, 2]`, `"lg"`],
          gate: true,
        },
        {
          type: "read",
          title: "Literal unions: a fixed set of options",
          body: [
            "In Module 1 you met **literal types**: a type that is one exact value, like `\"Mars\"`. A union of literals gives a **fixed menu** of options.",
            { code: `type Size = "sm" | "md" | "lg";\n\nlet buttonSize: Size = "md";   // OK\nbuttonSize = "xl";             // Error: "xl" is not a Size\nbuttonSize = "Md";             // Error: case matters` },
            { why: "This is one of the most useful patterns in all of TypeScript. Design systems use it for sizes and variants. APIs use it for status values. Your editor even lists the options as you type." },
            { cards: [{ icon: "palette", title: "Variants", text: "`\"primary\" | \"secondary\" | \"ghost\"`" }, { icon: "traffic-signal", title: "Statuses", text: "`\"pending\" | \"paid\" | \"refunded\"`" }, { icon: "arrows-out-cardinal", title: "Directions", text: "`\"up\" | \"down\" | \"left\" | \"right\"`" }] },
          ],
        },
        {
          type: "read",
          title: "What can you do with a union?",
          body: [
            "If a value is `string | number`, TypeScript does not know which one you have. So it only lets you do things that work for **both**.",
            { code: `function show(value: string | number) {\n  value.toString();      // OK: both have toString\n  value.toUpperCase();   // Error: numbers do not have toUpperCase\n}` },
            "To use `toUpperCase`, you must first **prove** the value is a string. That is called **narrowing**. It is the next lesson.",
          ],
        },
        {
          type: "predict",
          code: `type Status = "pending" | "paid" | "refunded";\nlet s: Status = "pending";\ns = "cancelled";`,
          answer: false,
          explain: "`\"cancelled\"` is not in the list. TypeScript says it is not assignable to type `Status`.",
        },
        {
          type: "mcq",
          prompt: "`value` is `string | number[]`. Which line is allowed?",
          options: ["`value.length`", "`value.toUpperCase()`", "`value.push(1)`", "`value * 2`"],
          answer: 0,
          explain: "Both strings and arrays have `.length`. The other operations only work on one of them.",
        },
        {
          type: "code",
          title: "A button with variants",
          task: ["Create two types:", { list: ["`Variant`: `\"primary\"`, `\"secondary\"` or `\"danger\"`", "`Size`: `\"sm\"`, `\"md\"` or `\"lg\"`"] }, "Then type the parameters of `buttonClass`. Finally, fix the one bad call at the bottom (it has a typo the checker will find)."],
          starter: `// Create Variant and Size\n\n\nfunction buttonClass(variant, size) {\n  return "btn btn-" + variant + " btn-" + size;\n}\n\nconsole.log(buttonClass("primary", "md"));\nconsole.log(buttonClass("danger", "sm"));\nconsole.log(buttonClass("secondery", "lg"));\n`,
          check: {
            noErrors: true,
            types: [
              { name: "`Variant` is the 3 variants", code: `__expect<__Equal<Variant, "primary" | "secondary" | "danger">>();` },
              { name: "`Size` is the 3 sizes", code: `__expect<__Equal<Size, "sm" | "md" | "lg">>();` },
              { name: "`buttonClass` takes a Variant and a Size", code: `__expect<__Equal<Parameters<typeof buttonClass>, [variant: Variant, size: Size]>>();` },
            ],
            stdoutIncludes: ["btn btn-secondary btn-lg"],
          },
          hints: ["`type Variant = \"primary\" | \"secondary\" | \"danger\";`", "`function buttonClass(variant: Variant, size: Size)`", "After you add the types, the typo `\"secondery\"` gets a red line. Fix it."],
          solution: `type Variant = "primary" | "secondary" | "danger";\ntype Size = "sm" | "md" | "lg";\n\nfunction buttonClass(variant: Variant, size: Size) {\n  return "btn btn-" + variant + " btn-" + size;\n}\n\nconsole.log(buttonClass("primary", "md"));\nconsole.log(buttonClass("danger", "sm"));\nconsole.log(buttonClass("secondary", "lg"));\n`,
          success: "The typo was invisible before you added types. That is the value of a literal union in one example.",
        },
        {
          type: "recap",
          points: ["`A | B` means *A or B*. A type is a set of values. A union joins sets.", "A union of literals like `\"sm\" | \"md\" | \"lg\"` is a fixed menu of options.", "With a union, you can only use what **all** members share, until you narrow."],
        },
      ],
    },

    // ─────────────────────────────────────────── Lesson 2
    {
      id: "l2",
      title: "Narrowing",
      blurb: "How TypeScript follows your if statements.",
      minutes: 12,
      why: [
        "You have a `string | number`. You need to call a string method. How do you convince TypeScript?",
        "You write a normal `if`. TypeScript reads it, and inside the `if` the type becomes narrower. No special syntax needed.",
      ],
      youWill: ["Narrow with `typeof`", "Narrow with truthiness and `===`", "Narrow objects with `in`", "Handle `null` and `undefined` with `?.` and `??`"],
      steps: [
        {
          type: "widget",
          widget: "flow",
          title: "Watch the type change",
          intro: ["Press **Next** to move through the code. The box shows the type of `input` **at that exact place**, from the real compiler."],
          code: `function format(«input»: string | number) {\n  if (typeof «input» === "string") {\n    return «input».toUpperCase();\n  }\n  return «input».toFixed(2);\n}`,
          notes: [
            "At the start, `input` can be either type.",
            "Here we ask a question. `typeof` checks the kind of value at run time.",
            "Inside the `if`, TypeScript **knows** it is a string. So `toUpperCase` is allowed.",
            "After the `if`, the string case has already returned. The only thing left is `number`. TypeScript worked that out by itself.",
          ],
          gate: true,
          after: ["This is **narrowing**: a check in your code makes the type smaller. It is not magic. TypeScript simply follows the same logic a careful person would."],
        },
        {
          type: "read",
          title: "The narrowing tools",
          body: [
            "You already know these checks from JavaScript. TypeScript understands all of them.",
            {
              table: {
                cols: ["Check", "Use it for", "Example"],
                rows: [
                  ["`typeof x === \"string\"`", "Primitives: string, number, boolean…", "`if (typeof id === \"number\")`"],
                  ["`x === \"value\"`", "Literal unions", "`if (size === \"lg\")`"],
                  ["`if (x)` (truthiness)", "Removing `null` / `undefined`", "`if (user) { user.name }`"],
                  ["`\"key\" in x`", "Objects with different properties", "`if (\"email\" in contact)`"],
                  ["`Array.isArray(x)`", "Arrays versus other things", "`if (Array.isArray(tags))`"],
                  ["`x instanceof Date`", "Class instances", "`if (d instanceof Date)`"],
                ],
              },
            },
          ],
        },
        {
          type: "read",
          title: "null and undefined",
          body: [
            "Two values mean *nothing*: `undefined` (not set) and `null` (set to empty on purpose).",
            "In **strict mode** (which every modern project uses, and this course uses), they are **not** part of other types. A `string` can never be `null`. If something can be missing, its type says so: `string | null`.",
            "This removes the most common crash in JavaScript: *Cannot read properties of undefined*.",
            { code: `function findUser(id: number): User | undefined { /* ... */ }\n\nconst user = findUser(7);\nuser.name;            // Error: 'user' is possibly 'undefined'\n\nif (user) {\n  user.name;          // OK: narrowed to User\n}\nuser?.name;           // OK: gives undefined if user is missing\nuser?.name ?? "Guest" // OK: a fallback` },
            {
              anatomy: {
                code: `const city = user?.address?.city ?? "Unknown";`,
                marks: [{ at: "?.", n: 0, label: "stop if user is missing" }, { at: "?.", n: 1, label: "stop if address is missing" }, { at: "??", label: "fallback", tone: "ink" }],
              },
            },
            "`?.` is **optional chaining**. It stops and gives `undefined` if the left side is `null` or `undefined`, instead of crashing.",
          ],
        },
        {
          type: "widget",
          widget: "flow",
          title: "Narrowing with in",
          intro: ["Two object shapes. `in` checks if a property exists. Step through and watch `pay`."],
          code: `type Card = { cardNumber: string; expiry: string };\ntype Transfer = { bank: string; account: string };\n\nfunction describe(«pay»: Card | Transfer) {\n  if ("cardNumber" in «pay») {\n    return "Card ending " + «pay».cardNumber.slice(-4);\n  }\n  return "Transfer from " + «pay».bank;\n}`,
          notes: ["`pay` is a Card or a Transfer.", "We check: does it have a `cardNumber` property?", "Yes, so it is a `Card`.", "Otherwise, it must be a `Transfer`."],
        },
        {
          type: "spot",
          prompt: "Which line still has an error?",
          code: `function len(x: string | null) {\n  if (x !== null) {\n    console.log(x.length);\n  }\n  return x.length;\n}`,
          answer: 5,
          explain: "Outside the `if`, `x` can still be `null`. Line 3 is safe because it is inside the check.",
        },
        {
          type: "mcq",
          prompt: "What is the type of `value` inside the `else`?",
          code: `function f(value: string | number | boolean) {\n  if (typeof value === "string") {\n    // ...\n  } else {\n    // here?\n  }\n}`,
          options: ["`number | boolean`", "`string`", "`never`", "`string | number | boolean`"],
          answer: 0,
          explain: "The `if` took away `string`. What is left goes to the `else`.",
        },
        {
          type: "code",
          title: "Safe greeting",
          task: [
            "`getDisplayName` must work for all these users. Some have no `nickname`, some have no `profile` at all.",
            "Return the nickname if there is one, else the full name, else `\"Anonymous\"`. Use `?.` and `??`. Do not use `any` or `!`.",
          ],
          starter: `type User = {\n  profile?: {\n    fullName: string;\n    nickname?: string;\n  };\n};\n\nfunction getDisplayName(user: User | null): string {\n  return user.profile.nickname;\n}\n\nconsole.log(getDisplayName({ profile: { fullName: "Adaora Nwosu", nickname: "Dora" } }));\nconsole.log(getDisplayName({ profile: { fullName: "Kojo Asante" } }));\nconsole.log(getDisplayName({}));\nconsole.log(getDisplayName(null));\n`,
          check: {
            noErrors: true,
            codeIncludes: [["?.", "Uses optional chaining `?.`"], ["??", "Uses the fallback `??`"]],
            notCodeRegex: [["\\bany\\b", "Does not use `any`"], ["[\\w)\\]]!\\.", "Does not use the `!` shortcut"]],
            tests: [
              { name: "nickname first", code: `return getDisplayName({ profile: { fullName: "A B", nickname: "Ab" } }) === "Ab";` },
              { name: "then full name", code: `return getDisplayName({ profile: { fullName: "A B" } }) === "A B";` },
              { name: "no profile → Anonymous", code: `return getDisplayName({}) === "Anonymous";` },
              { name: "null user → Anonymous", code: `return getDisplayName(null) === "Anonymous";` },
            ],
          },
          hints: ["`user?.profile?.nickname` stops safely at any missing part.", "Chain fallbacks: `a ?? b ?? \"Anonymous\"`."],
          solution: `type User = {\n  profile?: {\n    fullName: string;\n    nickname?: string;\n  };\n};\n\nfunction getDisplayName(user: User | null): string {\n  return user?.profile?.nickname ?? user?.profile?.fullName ?? "Anonymous";\n}\n\nconsole.log(getDisplayName({ profile: { fullName: "Adaora Nwosu", nickname: "Dora" } }));\nconsole.log(getDisplayName({ profile: { fullName: "Kojo Asante" } }));\nconsole.log(getDisplayName({}));\nconsole.log(getDisplayName(null));\n`,
        },
        {
          type: "recap",
          points: ["**Narrowing**: a check like `typeof`, `===`, `if (x)` or `in` makes the type smaller inside that block.", "In strict mode, `null` and `undefined` are not part of other types. Missing values are visible in the type.", "`?.` stops safely at a missing value. `??` gives a fallback.", "Avoid the `!` shortcut (it means *trust me*) and `any`. Narrow instead."],
        },
      ],
    },

    // ─────────────────────────────────────────── Lesson 3
    {
      id: "l3",
      title: "Discriminated unions",
      blurb: "The pattern for states: loading, success, error.",
      minutes: 13,
      why: [
        "Apps are full of **states**. A request is loading, or it succeeded with data, or it failed with an error. Never two at once.",
        "This lesson teaches the single most valuable pattern in TypeScript for apps. You will use it in every React component that loads data.",
      ],
      youWill: ["Model states with a shared `kind` / `status` property", "Narrow with `switch`", "Make TypeScript check that you handled **every** case, with `never`"],
      steps: [
        {
          type: "read",
          title: "The problem with loose shapes",
          body: [
            "Here is a common way to describe a request. It looks fine. It is not.",
            { code: `type Request = {\n  isLoading: boolean;\n  data?: string[];\n  error?: string;\n};` },
            "This type allows **impossible** states: loading **and** an error **and** data, all at once. Your UI must guess what to show. Bugs hide in the guesses.",
            { table: { cols: ["isLoading", "data", "error", "Possible?"], rows: [["true", "–", "–", "✓ Loading"], ["false", "✓", "–", "✓ Success"], ["false", "–", "✓", "✓ Error"], ["true", "✓", "✓", "✗ Nonsense, but allowed"], ["false", "–", "–", "✗ Nonsense, but allowed"]] } },
          ],
        },
        {
          type: "read",
          title: "One shape per state",
          body: [
            "Instead, write **one object type for each state**. Give every one a shared property with a **literal** value. This property is the **discriminant**: it tells the states apart.",
            { code: `type RequestState =\n  | { status: "loading" }\n  | { status: "success"; data: string[] }\n  | { status: "error"; error: string };` },
            {
              anatomy: {
                code: `| { status: "success"; data: string[] }`,
                marks: [{ at: `status: "success"`, label: "discriminant: a literal" }, { at: "data: string[]", label: "only exists in this state" }],
              },
            },
            "Now impossible states **cannot be written**. And when you check `status`, TypeScript narrows to the right shape:",
            { code: `function render(s: RequestState) {\n  if (s.status === "success") {\n    return s.data.join(", ");   // data exists here\n  }\n  if (s.status === "error") {\n    return "Error: " + s.error; // error exists here\n  }\n  return "Loading…";\n}` },
            { why: "*Make impossible states impossible.* This idea will make your React components simpler and your bugs rarer." },
          ],
        },
        {
          type: "widget",
          widget: "flow",
          title: "switch narrows each case",
          intro: ["Step through. Watch `s` become a different shape in each `case`."],
          code: `type Shape =\n  | { kind: "circle"; radius: number }\n  | { kind: "square"; side: number }\n  | { kind: "rect"; w: number; h: number };\n\nfunction area(«s»: Shape): number {\n  switch («s».kind) {\n    case "circle":\n      return Math.PI * «s».radius ** 2;\n    case "square":\n      return «s».side ** 2;\n    case "rect":\n      return «s».w * s.h;\n  }\n}`,
          notes: ["`s` is one of three shapes.", "We switch on the discriminant, `kind`.", "In the `circle` case, `s` is the circle shape. It has `radius`.", "In the `square` case, it has `side`.", "In the `rect` case, it has `w` and `h`."],
          gate: true,
        },
        {
          type: "read",
          title: "Check every case with never",
          body: [
            "What happens when someone adds a new shape, `triangle`, next month? You want TypeScript to show you **every switch that forgot it**.",
            "There is a type for *no possible value*: `never`. After all cases are handled, the leftover type is `never`. So we can write:",
            { code: `function area(s: Shape): number {\n  switch (s.kind) {\n    case "circle": return Math.PI * s.radius ** 2;\n    case "square": return s.side ** 2;\n    case "rect":   return s.w * s.h;\n    default: {\n      const unreachable: never = s;   // error if a case is missing\n      return unreachable;\n    }\n  }\n}` },
            "If all cases are handled, `s` is `never` in `default`, and the line is fine. If you add `triangle` to `Shape` and forget a case, `s` is the triangle shape there. A triangle does not fit in `never`, so you get a red line. **The compiler becomes your to-do list.**",
            { tip: "This is called an **exhaustive check**. Exhaustive means *covering everything*." },
          ],
        },
        {
          type: "predict",
          prompt: "`Shape` gets a new member, `{ kind: \"triangle\"; base: number; height: number }`. The switch below was not updated. Does TypeScript complain?",
          code: `type Shape =\n  | { kind: "circle"; radius: number }\n  | { kind: "triangle"; base: number; height: number };\n\nfunction area(s: Shape): number {\n  switch (s.kind) {\n    case "circle":\n      return Math.PI * s.radius ** 2;\n    default: {\n      const unreachable: never = s;\n      return unreachable;\n    }\n  }\n}`,
          answer: false,
          explain: "In `default`, `s` is still the triangle shape. It does not fit in `never`. This is exactly the error you want: *you forgot a case*.",
        },
        {
          type: "mcq",
          prompt: "Which type allows **only** valid states?",
          options: [
            "`{ status: \"idle\" } | { status: \"done\"; result: number }`",
            "`{ isDone: boolean; result?: number }`",
            "`{ status: string; result?: number }`",
            "`{ idle: boolean; done: boolean; result: number | null }`",
          ],
          answer: 0,
          explain: "Each state has its own shape. You cannot have `result` while idle. The other types allow nonsense combinations.",
        },
        {
          type: "code",
          title: "Render a request",
          task: [
            "Write the type `FetchState` with four states:",
            { list: ["`{ status: \"idle\" }`", "`{ status: \"loading\" }`", "`{ status: \"success\"; data: string[] }`", "`{ status: \"error\"; message: string }`"] },
            "Then write `render(state: FetchState): string` with a `switch`, returning:",
            { table: { cols: ["status", "returns"], rows: [["idle", "`\"Press load\"`"], ["loading", "`\"Loading…\"`"], ["success", "the data joined with `\", \"`"], ["error", "`\"Error: \"` + message"]] } },
            "Add a `never` exhaustive check in `default`.",
          ],
          starter: `// FetchState\n\n\nfunction render(state: FetchState): string {\n  // switch on state.status\n}\n\nconsole.log(render({ status: "idle" }));\nconsole.log(render({ status: "success", data: ["Lagos", "Accra"] }));\nconsole.log(render({ status: "error", message: "Network down" }));\n`,
          check: {
            noErrors: true,
            codeRegex: [["\\bswitch\\s*\\(", "Uses `switch`"], [":\\s*never\\b", "Has a `never` exhaustive check"]],
            types: [
              { name: "`FetchState` has the four states", code: `__expect<__Equal<FetchState, { status: "idle" } | { status: "loading" } | { status: "success"; data: string[] } | { status: "error"; message: string }>>();`, fail: "Check the four object types and their properties." },
            ],
            tests: [
              { name: "idle", code: `return render({ status: "idle" }) === "Press load";` },
              { name: "loading", code: `return render({ status: "loading" }) === "Loading…";` },
              { name: "success", code: `return render({ status: "success", data: ["a", "b"] }) === "a, b";` },
              { name: "error", code: `return render({ status: "error", message: "x" }) === "Error: x";` },
            ],
          },
          hints: ["Each state: `| { status: \"success\"; data: string[] }`", "`case \"success\": return state.data.join(\", \");`", "`default: { const unreachable: never = state; return unreachable; }`", "The loading text uses the single character `…`. You can copy it from the task."],
          solution: `type FetchState =\n  | { status: "idle" }\n  | { status: "loading" }\n  | { status: "success"; data: string[] }\n  | { status: "error"; message: string };\n\nfunction render(state: FetchState): string {\n  switch (state.status) {\n    case "idle":\n      return "Press load";\n    case "loading":\n      return "Loading…";\n    case "success":\n      return state.data.join(", ");\n    case "error":\n      return "Error: " + state.message;\n    default: {\n      const unreachable: never = state;\n      return unreachable;\n    }\n  }\n}\n\nconsole.log(render({ status: "idle" }));\nconsole.log(render({ status: "success", data: ["Lagos", "Accra"] }));\nconsole.log(render({ status: "error", message: "Network down" }));\n`,
          success: "This exact shape appears in React apps everywhere. In track 02 you will render it as UI.",
        },
        {
          type: "review",
          title: "Review: order states",
          intro: ["The `Order` type is well designed. The code that uses it is not. There are **2 problems**, and the compiler reports **neither**. Flag them."],
          file: "orders.ts",
          code: `type Order =\n  | { status: "pending" }\n  | { status: "shipped"; trackingId: string }\n  | { status: "delivered"; deliveredAt: string }\n  | { status: "cancelled"; reason: string };\n\nfunction label(o: Order): string {\n  switch (o.status) {\n    case "pending": return "Waiting";\n    case "shipped": return "On the way: " + o.trackingId;\n    case "delivered": return "Delivered";\n  }\n  return "Unknown";\n}\n\nfunction track(o: Order) {\n  return (o as { trackingId: string }).trackingId.toUpperCase();\n}`,
          bugs: [
            { line: 13, alt: [8, 12], note: "The `\"cancelled\"` case is missing. The fallback `return \"Unknown\"` hides it, so users see *Unknown* instead of the reason. Remove the fallback and add a `never` check in `default`: then the compiler finds the missing case." },
            { line: 17, note: "`as` forces every order to look shipped. For a pending order, `trackingId` is `undefined` and `.toUpperCase()` crashes. Narrow instead: `if (o.status === \"shipped\") ...`." },
          ],
          fine: { 10: "Inside `case \"shipped\"`, `trackingId` exists. Narrowing works here." },
          explain: "A good union type is not enough. **A fallback return and `as` both switch off the help it gives you.** Prefer `never` checks and real narrowing.",
        },
        {
          type: "recap",
          points: ["Give each state its own object type, with a shared literal property (`status`, `kind`, `type`). This is a **discriminated union**.", "Checking that property (with `if` or `switch`) narrows to the right shape.", "`never` means *no possible value*. Assigning the leftover to `never` gives an **exhaustive check**.", "*Make impossible states impossible.*"],
          next: "Next: the checkpoint, and then the Part 1 project.",
        },
      ],
    },
  ],

  quiz: [
    { type: "mcq", prompt: "What does `string | number` mean?", options: ["A value that is a string or a number", "A value that is a string and a number at once", "A list of strings and numbers", "A function from string to number"], answer: 0, explain: "`|` means OR." },
    { type: "predict", code: `type Dir = "up" | "down";\nlet d: Dir = "Up";`, answer: false, explain: "Literal types are exact. Case matters." },
    { type: "mcq", prompt: "What is the type of `x` inside the `if`?", code: `function f(x: number | string[]) {\n  if (Array.isArray(x)) {\n    // here\n  }\n}`, options: ["`string[]`", "`number`", "`number | string[]`", "`any[]`"], answer: 0, explain: "`Array.isArray` narrows to the array member." },
    { type: "predict", code: `function first(list: string[] | undefined) {\n  return list?.[0] ?? "none";\n}`, answer: true, explain: "`?.` handles the missing list, `??` gives a fallback." },
    { type: "spot", code: `type Pet = { kind: "dog"; bark: () => void } | { kind: "cat"; meow: () => void };\nfunction speak(p: Pet) {\n  if (p.kind === "dog") p.bark();\n  else p.meow();\n  p.bark();\n}`, answer: 5, explain: "After the if/else, `p` could be a cat again. Cats have no `bark`." },
    { type: "mcq", prompt: "Why is `{ status: \"error\"; message: string } | { status: \"ok\"; data: number }` better than `{ status: string; message?: string; data?: number }`?", options: ["It makes impossible combinations impossible to write", "It runs faster", "It uses less memory", "There is no difference"], answer: 0, explain: "Each state has exactly its own properties." },
    { type: "mcq", prompt: "What does `const x: never = value;` do in a `default` case?", options: ["Makes TypeScript error if any case was not handled", "Throws an error at run time", "Turns off checking", "Converts value to never"], answer: 0, explain: "If a case is missing, `value` is not `never`, so the assignment fails." },
    { type: "mcq", prompt: "In strict mode, can a variable of type `string` hold `null`?", options: ["No. You must write `string | null`", "Yes, always", "Only inside functions", "Only with `let`"], answer: 0, explain: "Strict mode keeps null and undefined out unless the type says so." },
  ],

  build: {
    title: "Payment Status Board",
    tagline: "Model payments as a discriminated union and render every state, with the compiler checking you missed nothing.",
    why: "Payments, orders and deliveries all move through states. Getting this model right is how real fintech and commerce apps avoid confusing users.",
    file: "payments.ts",
    brief: ["You will model a payment that moves through states, and turn each one into a message for the user.", { code: `pending → processing → succeeded\n                    ↘ failed (with a reason and a retry flag)`, label: "states" }],
    starter: `// Payment Status Board\n\n// Milestone 1: the Payment type\n\n\n// Milestone 2: describe\n\n\n// Milestone 3: totals\n\n`,
    milestones: [
      {
        title: "Model the states",
        task: ["Create `type Payment`, a discriminated union on `status`. Every state has `id: string` and `amount: number`. Then:", { list: ["`\"pending\"`: nothing more", "`\"processing\"`: `startedAt: number`", "`\"succeeded\"`: `receiptUrl: string`", "`\"failed\"`: `reason: \"insufficient_funds\" | \"card_declined\" | \"network\"` and `canRetry: boolean`"] }, { tip: "Make a `Base` type for `id` and `amount`, then use `&` for each state." }],
        check: {
          noErrors: true,
          types: [
            { name: "a pending payment fits", code: `const p: Payment = { status: "pending", id: "a", amount: 1 };` },
            { name: "a failed payment has a reason and canRetry", code: `const p: Payment = { status: "failed", id: "a", amount: 1, reason: "network", canRetry: true };` },
            { name: "an unknown reason is rejected", code: `// @ts-expect-error\nconst p: Payment = { status: "failed", id: "a", amount: 1, reason: "aliens", canRetry: true };` },
            { name: "a succeeded payment needs a receiptUrl", code: `// @ts-expect-error\nconst p: Payment = { status: "succeeded", id: "a", amount: 1 };` },
            { name: "processing has startedAt", code: `const p: Payment = { status: "processing", id: "a", amount: 1, startedAt: 0 };` },
          ],
        },
        hints: ["`type Base = { id: string; amount: number };`", "`type Payment = (Base & { status: \"pending\" }) | (Base & { status: \"processing\"; startedAt: number }) | ...`"],
      },
      {
        title: "describe(payment)",
        task: ["Write `describe(p: Payment): string` with a `switch` and an exhaustive `never` check:", { table: { cols: ["status", "returns"], rows: [["pending", "`Waiting to start`"], ["processing", "`Processing…`"], ["succeeded", "`Paid ₦<amount>`"], ["failed + canRetry", "`Failed (<reason>). Try again.`"], ["failed + no retry", "`Failed (<reason>).`"]] } }],
        check: {
          noErrors: true,
          codeRegex: [[":\\s*never\\b", "Has an exhaustive `never` check"]],
          tests: [
            { name: "pending", code: `return describe({ status: "pending", id: "1", amount: 5 }) === "Waiting to start";` },
            { name: "processing", code: `return describe({ status: "processing", id: "1", amount: 5, startedAt: 1 }) === "Processing…";` },
            { name: "succeeded", code: `return describe({ status: "succeeded", id: "1", amount: 2500, receiptUrl: "x" }) === "Paid ₦2500";` },
            { name: "failed, can retry", code: `return describe({ status: "failed", id: "1", amount: 5, reason: "network", canRetry: true }) === "Failed (network). Try again.";` },
            { name: "failed, no retry", code: `return describe({ status: "failed", id: "1", amount: 5, reason: "card_declined", canRetry: false }) === "Failed (card_declined).";` },
          ],
        },
        hints: ["`case \"failed\": return \"Failed (\" + p.reason + \").\" + (p.canRetry ? \" Try again.\" : \"\");`"],
      },
      {
        title: "Totals with narrowing",
        task: ["Write `totalPaid(list: Payment[]): number`. It adds up `amount` for **succeeded** payments only.", "Then write `failedReasons(list: Payment[])` that returns the `reason` of every failed payment. Hover its result: TypeScript should know it is a list of the three reasons, not just `string[]`.", { tip: "`filter` does not narrow by itself. Use a loop with an `if`, or a filter with a type predicate: `(p): p is Extract<Payment, { status: \"failed\" }> => p.status === \"failed\"` (you will learn this properly in Part 2)." }],
        check: {
          noErrors: true,
          tests: [
            { name: "totalPaid adds only succeeded", code: `return totalPaid([{ status: "succeeded", id: "1", amount: 100, receiptUrl: "" }, { status: "pending", id: "2", amount: 50 }, { status: "succeeded", id: "3", amount: 25, receiptUrl: "" }]) === 125;` },
            { name: "failedReasons lists reasons", code: `return JSON.stringify(failedReasons([{ status: "failed", id: "1", amount: 1, reason: "network", canRetry: true }, { status: "pending", id: "2", amount: 1 }])) === '["network"]';` },
          ],
          types: [{ name: "failedReasons returns the reason union", code: `__expect<__Equal<ReturnType<typeof failedReasons>, ("insufficient_funds" | "card_declined" | "network")[]>>();`, fail: "Give the result array a precise type, or let it be inferred from `p.reason` after narrowing." }],
        },
        hints: ["Loop: `for (const p of list) { if (p.status === \"succeeded\") total += p.amount; }`", "For reasons: `const out: Extract<Payment, { status: \"failed\" }>[\"reason\"][] = [];` or use a typed loop."],
      },
    ],
    stretch: ["Add a `\"refunded\"` state. Watch the `never` check point at `describe`.", "Write `retryable(list)` that returns only failed payments where `canRetry` is true.", "Print a board: one line per payment with an emoji per status."],
    solution: `type Base = { id: string; amount: number };\ntype FailReason = "insufficient_funds" | "card_declined" | "network";\n\ntype Payment =\n  | (Base & { status: "pending" })\n  | (Base & { status: "processing"; startedAt: number })\n  | (Base & { status: "succeeded"; receiptUrl: string })\n  | (Base & { status: "failed"; reason: FailReason; canRetry: boolean });\n\nfunction describe(p: Payment): string {\n  switch (p.status) {\n    case "pending":\n      return "Waiting to start";\n    case "processing":\n      return "Processing…";\n    case "succeeded":\n      return "Paid ₦" + p.amount;\n    case "failed":\n      return "Failed (" + p.reason + ")." + (p.canRetry ? " Try again." : "");\n    default: {\n      const unreachable: never = p;\n      return unreachable;\n    }\n  }\n}\n\nfunction totalPaid(list: Payment[]): number {\n  let total = 0;\n  for (const p of list) {\n    if (p.status === "succeeded") total += p.amount;\n  }\n  return total;\n}\n\nfunction failedReasons(list: Payment[]) {\n  const out: FailReason[] = [];\n  for (const p of list) {\n    if (p.status === "failed") out.push(p.reason);\n  }\n  return out;\n}\n`,
  },
};
