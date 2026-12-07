// Module 3: Typed Functions
MODULES.m03 = {
  id: "m03",
  title: "Typed Functions",
  goal: "Write functions with clear inputs and outputs. Pass functions to other functions, and let TypeScript type your callbacks for you.",
  why: [
    "Functions are where your app *does* things. A function's types are a **contract**: *give me this, and I give you that*.",
    "Good contracts make code easy to use and hard to misuse, for you, your team, and the AI tools that call your code.",
  ],
  skills: ["Type parameters and return values", "Use `void` for functions that return nothing", "Write optional, default and rest parameters", "Type callbacks and function types", "Use `map`, `filter` and `reduce` with full type safety"],
  lessons: [
    // ─────────────────────────────────────────── Lesson 1
    {
      id: "l1",
      title: "Inputs and outputs",
      blurb: "Parameter types, return types, void and arrow functions.",
      minutes: 9,
      why: [
        "When you read a function, the first questions are: *what goes in?* and *what comes out?*",
        "Types answer both questions in one line. And TypeScript checks that the body keeps the promise.",
      ],
      youWill: ["Write a return type", "Know when the return type is checked", "Use `void`", "Type an arrow function"],
      steps: [
        {
          type: "read",
          title: "The full signature",
          body: [
            "The first line of a function is its **signature**. With types, it tells the whole story.",
            {
              anatomy: {
                code: `function area(width: number, height: number): number {`,
                marks: [{ at: "area", label: "name", tone: "ink" }, { at: "width: number", label: "input 1" }, { at: "height: number", label: "input 2" }, { at: "): number", label: "output: returns a number" }],
              },
            },
            "The return type goes **after** the brackets. TypeScript checks every `return` against it.",
            { code: `function area(width: number, height: number): number {\n  return width * height;   // OK\n}\n\nfunction label(n: number): string {\n  return n;                // Error: number is not a string\n}` },
          ],
        },
        {
          type: "read",
          title: "Should you write the return type?",
          body: [
            "TypeScript can infer the return type from your `return` statements. So it is often optional. But writing it has a real benefit:",
            { compare: { bad: { label: "Inferred", code: `function getAge(user: { age: number }) {\n  return user.age > 0 ? user.age : "unknown";\n}\n// return type: number | "unknown"  (a surprise!)` }, good: { label: "Declared", code: `function getAge(user: { age: number }): number {\n  return user.age > 0 ? user.age : "unknown";\n  //                              ~~~~~~~~~ Error here\n}` } } },
            "With a declared type, the mistake is caught **inside** the function, where you made it. Without it, the strange type leaks out to every caller.",
            { tip: "A good habit: write return types on functions that other files use. Let inference handle small local helpers." },
          ],
        },
        {
          type: "read",
          title: "void: returns nothing useful",
          body: [
            "Some functions do something (print, save, send) but do not return a value. Their return type is `void`.",
            { code: `function logSale(amount: number): void {\n  console.log("Sold for", amount);\n}` },
            "`void` tells the reader: *do not use the result of this function*.",
          ],
        },
        {
          type: "read",
          title: "Arrow functions",
          body: [
            "Modern code often uses **arrow functions**. The types go in the same places.",
            {
              anatomy: {
                code: `const double = (n: number): number => n * 2;`,
                marks: [{ at: "double", label: "name" }, { at: "n: number", label: "input" }, { at: "): number", label: "output" }, { at: "n * 2", n: 0, label: "body: returned automatically", tone: "ink" }],
              },
            },
            "When the body is a single expression (no curly brackets), it is returned automatically. With curly brackets you need `return`.",
          ],
        },
        {
          type: "spot",
          prompt: "Click the line with the error.",
          code: `function initials(first: string, last: string): string {\n  return first[0] + last[0];\n}\nconst a: string = initials("Chi", "Eze");\nconst b: number = initials("Ama", "Ofori");`,
          answer: 5,
          explain: "`initials` returns a `string`. You cannot store it in a `number` variable.",
        },
        {
          type: "predict",
          code: `const isAdult = (age: number): boolean => {\n  if (age >= 18) {\n    return true;\n  }\n};`,
          answer: false,
          explain: "If `age` is under 18, the function reaches the end without a `return`. It would return `undefined`, which is not a boolean. TypeScript says: *Not all code paths return a value.*",
        },
        {
          type: "code",
          title: "Write a typed signature",
          task: ["Write an arrow function `toKobo` that turns naira into kobo (1 naira = 100 kobo).", { list: ["Input: `naira`, a number", "Output: a number (write the return type)"] }, "Then write `formatNaira(amount: number): string` that returns text like `₦1,500.00`. Use `amount.toLocaleString(\"en-NG\", { minimumFractionDigits: 2 })`."],
          starter: `// 1. toKobo\n\n\n// 2. formatNaira\n\n\nconsole.log(toKobo(25));\nconsole.log(formatNaira(1500));\n`,
          check: {
            noErrors: true,
            codeRegex: [["toKobo\\s*=\\s*\\(", "`toKobo` is an arrow function"]],
            types: [
              { name: "`toKobo` is `(naira: number) => number`", code: `__expect<__Equal<typeof toKobo, (naira: number) => number>>();` },
              { name: "`formatNaira` is `(amount: number) => string`", code: `__expect<__Equal<typeof formatNaira, (amount: number) => string>>();` },
            ],
            tests: [{ name: "toKobo(25) is 2500", code: `return toKobo(25) === 2500;` }, { name: "formatNaira(1500) is ₦1,500.00", code: `return formatNaira(1500) === "₦1,500.00";` }],
          },
          hints: ["`const toKobo = (naira: number): number => naira * 100;`", "`function formatNaira(amount: number): string { return \"₦\" + amount.toLocaleString(\"en-NG\", { minimumFractionDigits: 2 }); }`"],
          solution: `const toKobo = (naira: number): number => naira * 100;\n\nfunction formatNaira(amount: number): string {\n  return "₦" + amount.toLocaleString("en-NG", { minimumFractionDigits: 2 });\n}\n\nconsole.log(toKobo(25));\nconsole.log(formatNaira(1500));\n`,
        },
        {
          type: "recap",
          points: ["Parameters get types. The return type goes after the brackets: `(...): number`.", "A declared return type catches mistakes inside the function, where you made them.", "`void` means the function returns nothing useful.", "Arrow functions use the same type positions: `(n: number): number => n * 2`."],
        },
      ],
    },

    // ─────────────────────────────────────────── Lesson 2
    {
      id: "l2",
      title: "Flexible parameters",
      blurb: "Optional, default and rest parameters.",
      minutes: 8,
      why: [
        "Real functions have settings that are often left out. *Format this price, and maybe show the currency.*",
        "TypeScript lets you make parameters optional, give them defaults, or accept any number of values, all safely.",
      ],
      youWill: ["Make a parameter optional with `?`", "Give a parameter a default value", "Accept many values with `...rest`"],
      steps: [
        {
          type: "read",
          title: "Optional and default parameters",
          body: [
            "Put `?` after a parameter name to make it **optional**. Inside the function, its type includes `undefined`, so you must handle that case.",
            { code: `function greet(name: string, title?: string): string {\n  if (title) return "Hello, " + title + " " + name;\n  return "Hello, " + name;\n}\n\ngreet("Okafor");          // OK\ngreet("Okafor", "Dr.");   // OK` },
            "Often a **default value** is simpler. If the caller leaves it out, the default is used. TypeScript infers the type from the default.",
            {
              anatomy: {
                code: `function pad(text: string, width = 10) {`,
                marks: [{ at: "text: string", label: "required" }, { at: "width = 10", label: "default: type number is inferred" }],
              },
            },
            { warn: "Optional parameters must come **after** required ones. `function f(a?: string, b: number)` is an error." },
          ],
        },
        {
          type: "read",
          title: "Rest parameters",
          body: [
            "Use `...` to accept **any number** of values. They arrive as an array, so the type is an array type.",
            { code: `function total(...amounts: number[]): number {\n  let sum = 0;\n  for (const a of amounts) sum += a;\n  return sum;\n}\n\ntotal(100);              // 100\ntotal(100, 250, 75);     // 425\ntotal();                 // 0` },
          ],
        },
        {
          type: "mcq",
          prompt: "Inside this function, what is the type of `currency`?",
          code: `function show(amount: number, currency?: string) {\n  // here\n}`,
          options: ["`string | undefined`", "`string`", "`undefined`", "`any`"],
          answer: 0,
          explain: "Optional means the caller may leave it out. Then it is `undefined`. So the type is `string | undefined`.",
        },
        {
          type: "fill",
          prompt: "Complete the signature: `size` is optional with a default of `\"md\"`, and `classes` collects any number of strings.",
          template: `function button(label: string, size [0], [1]classes: [2]) {\n  return [label, size, ...classes].join(" ");\n}`,
          answers: [["= \"md\"", "= 'md'"], ["..."], ["string[]", "Array<string>"]],
          explain: "`size = \"md\"` gives a default (type `string`). `...classes: string[]` collects the rest.",
        },
        {
          type: "code",
          title: "A price formatter with options",
          task: ["Write `formatPrice(amount: number, symbol = \"₦\", decimals = 2): string`.", "It returns the symbol, then the amount with that many decimals. Use `amount.toFixed(decimals)`.", { code: `formatPrice(1500)          // "₦1500.00"\nformatPrice(9.5, "$")      // "$9.50"\nformatPrice(300, "€", 0)   // "€300"` }],
          starter: `// formatPrice\n\n\nconsole.log(formatPrice(1500), formatPrice(9.5, "$"), formatPrice(300, "€", 0));\n`,
          check: {
            noErrors: true,
            tests: [
              { name: `formatPrice(1500) is "₦1500.00"`, code: `return formatPrice(1500) === "₦1500.00";` },
              { name: `formatPrice(9.5, "$") is "$9.50"`, code: `return formatPrice(9.5, "$") === "$9.50";` },
              { name: `formatPrice(300, "€", 0) is "€300"`, code: `return formatPrice(300, "€", 0) === "€300";` },
            ],
            types: [{ name: "Returns a `string`", code: `__expect<__Equal<ReturnType<typeof formatPrice>, string>>();` }],
          },
          hints: ["`function formatPrice(amount: number, symbol = \"₦\", decimals = 2): string {`", "`return symbol + amount.toFixed(decimals);`"],
          solution: `function formatPrice(amount: number, symbol = "₦", decimals = 2): string {\n  return symbol + amount.toFixed(decimals);\n}\n\nconsole.log(formatPrice(1500), formatPrice(9.5, "$"), formatPrice(300, "€", 0));\n`,
        },
        {
          type: "recap",
          points: ["`title?: string` makes a parameter optional. Inside, it can be `undefined`.", "A default value (`width = 10`) is often simpler. Its type is inferred.", "Optional parameters come after required ones.", "`...amounts: number[]` accepts any number of values as an array."],
        },
      ],
    },

    // ─────────────────────────────────────────── Lesson 3
    {
      id: "l3",
      title: "Functions as values",
      blurb: "Function types, callbacks, and map / filter / reduce.",
      minutes: 12,
      why: [
        "In JavaScript, you pass functions around all the time: to `map`, to `onClick`, to `setTimeout`. These are **callbacks**.",
        "This is also how React works. Learning to type callbacks now makes React much easier later.",
      ],
      youWill: ["Write a function type like `(n: number) => string`", "Accept a callback as a parameter", "See how TypeScript types callback parameters for you", "Use `map`, `filter` and `reduce` safely"],
      steps: [
        {
          type: "read",
          title: "Function types",
          body: [
            "A function is a value. So it has a type too. A **function type** looks like an arrow function without a body.",
            {
              anatomy: {
                code: `type Formatter = (value: number) => string;`,
                marks: [{ at: "Formatter", label: "name of the type" }, { at: "(value: number)", label: "takes a number" }, { at: "=> string", label: "returns a string" }],
              },
            },
            { code: `const asNaira: Formatter = (v) => "₦" + v;\nconst asPercent: Formatter = (v) => v * 100 + "%";\nconst broken: Formatter = (v) => v * 2;   // Error: returns a number` },
            "Look at `(v) => ...`. We did not write `v: number`. TypeScript knows it from `Formatter`. This is called **contextual typing**: the *context* gives the type.",
          ],
        },
        {
          type: "read",
          title: "Callbacks",
          body: [
            "A **callback** is a function you pass to another function, so it can call it later.",
            { code: `function applyToAll(values: number[], fn: (n: number) => number): number[] {\n  const out: number[] = [];\n  for (const v of values) out.push(fn(v));\n  return out;\n}\n\napplyToAll([1, 2, 3], (n) => n * 10);   // [10, 20, 30]\napplyToAll([1, 2, 3], (n) => n + "!");  // Error: returns a string` },
            { why: "In React, `onClick`, `onChange` and every `useEffect` take callbacks. The types of their parameters (like the click event) come from context, exactly like here." },
          ],
        },
        {
          type: "explore",
          title: "TypeScript types your callbacks",
          intro: ["Array methods take callbacks. TypeScript knows the item type, so it types the callback parameter for you. **Hover `p`, `name` and `total`** below."],
          code: `type Product = { name: string; price: number; inStock: boolean };\n\nconst products: Product[] = [\n  { name: "Kettle", price: 12000, inStock: true },\n  { name: "Fan", price: 30000, inStock: false },\n  { name: "Iron", price: 9000, inStock: true },\n];\n\nconst names = products.map((p) => p.name);\nconst available = products.filter((p) => p.inStock);\nconst total = products.reduce((sum, p) => sum + p.price, 0);\n\nfor (const name of names) console.log(name);`,
          finds: [{ q: "What is the type of `names`?", a: "string[]" }, { q: "What is the type of `available`?", a: "Product[]" }, { q: "What is the type of `total`?", a: "number" }],
        },
        {
          type: "read",
          title: "map, filter, reduce in one picture",
          body: [
            {
              table: {
                cols: ["Method", "What it does", "Result type"],
                rows: [
                  ["`list.map(fn)`", "Changes each item into something new", "An array of whatever `fn` returns"],
                  ["`list.filter(fn)`", "Keeps items where `fn` returns true", "The same item type, fewer items"],
                  ["`list.reduce(fn, start)`", "Combines all items into one value", "The type of `start`"],
                  ["`list.find(fn)`", "The first item where `fn` returns true", "The item type **or `undefined`**"],
                ],
              },
            },
            { warn: "`find` may not find anything. So it returns `Product | undefined`. TypeScript will make you handle the `undefined` case. This prevents a very common crash." },
          ],
        },
        {
          type: "mcq",
          prompt: "What is the type of `found`?",
          code: `const ids = [10, 20, 30];\nconst found = ids.find((id) => id > 15);`,
          options: ["`number | undefined`", "`number`", "`number[]`", "`boolean`"],
          answer: 0,
          explain: "`find` might find nothing. So the result is `number | undefined`.",
        },
        {
          type: "predict",
          code: `const words = ["hi", "hello"];\nconst lengths: number[] = words.map((w) => w.length);\nconst loud: number[] = words.map((w) => w.toUpperCase());`,
          answer: false,
          explain: "The second `map` returns strings, so its type is `string[]`, not `number[]`.",
        },
        {
          type: "code",
          title: "Shop report with map, filter and reduce",
          task: [
            "Use array methods, not loops, to compute three things:",
            { list: ["`inStockNames`: the **names** of products that are in stock (`string[]`)", "`stockValue`: the total `price * qty` of all products (`number`)", "`cheapest`: the product with the lowest price (use `reduce`)"] },
          ],
          starter: `type Product = { name: string; price: number; qty: number; inStock: boolean };\n\nconst products: Product[] = [\n  { name: "Kettle", price: 12000, qty: 4, inStock: true },\n  { name: "Fan", price: 30000, qty: 0, inStock: false },\n  { name: "Iron", price: 9000, qty: 10, inStock: true },\n];\n\nconst inStockNames = [];\nconst stockValue = 0;\nconst cheapest = products[0];\n\nconsole.log(inStockNames, stockValue, cheapest.name);\n`,
          check: {
            noErrors: true,
            codeIncludes: [[".filter(", "Uses `filter`"], [".map(", "Uses `map`"], [".reduce(", "Uses `reduce`"]],
            types: [{ name: "`inStockNames` is `string[]`", code: `__expect<__Equal<typeof inStockNames, string[]>>();` }],
            tests: [
              { name: `inStockNames is ["Kettle", "Iron"]`, code: `return JSON.stringify(inStockNames) === '["Kettle","Iron"]';` },
              { name: "stockValue is 138000", code: `return stockValue === 138000;` },
              { name: "cheapest is Iron", code: `return cheapest.name === "Iron";` },
            ],
          },
          hints: ["`products.filter((p) => p.inStock).map((p) => p.name)`", "`products.reduce((sum, p) => sum + p.price * p.qty, 0)`", "`products.reduce((best, p) => (p.price < best.price ? p : best))`"],
          solution: `type Product = { name: string; price: number; qty: number; inStock: boolean };\n\nconst products: Product[] = [\n  { name: "Kettle", price: 12000, qty: 4, inStock: true },\n  { name: "Fan", price: 30000, qty: 0, inStock: false },\n  { name: "Iron", price: 9000, qty: 10, inStock: true },\n];\n\nconst inStockNames = products.filter((p) => p.inStock).map((p) => p.name);\nconst stockValue = products.reduce((sum, p) => sum + p.price * p.qty, 0);\nconst cheapest = products.reduce((best, p) => (p.price < best.price ? p : best));\n\nconsole.log(inStockNames, stockValue, cheapest.name);\n`,
          success: "Notice you wrote almost no types in the callbacks. Context did the work. This is what fluent TypeScript feels like.",
        },
        {
          type: "review",
          title: "Review: a shopping cart",
          intro: ["An assistant wrote three cart functions. There are **3 problems**: one type error and two logic bugs. Flag them."],
          file: "cart.ts",
          code: `type Item = { name: string; price: number; qty: number };\n\nfunction cartTotal(items: Item[]): number {\n  return items.reduce((sum, item) => sum + item.price, 0);\n}\n\nfunction cheapest(items: Item[]): Item {\n  return items.find((i) => i.price < 1000);\n}\n\nfunction applyDiscount(items: Item[], pct: number): void {\n  items.forEach((i) => (i.price = i.price * pct));\n}`,
          bugs: [
            { line: 4, note: "It forgets `qty`. Three kettles cost three times the price. Should be `sum + item.price * item.qty`. Types cannot see this. Only a reviewer who knows the goal can." },
            { line: 8, note: "Two problems. `find` returns `Item | undefined`, but the function promises `Item` (compiler catches this). Also, it returns the *first* item under 1000, not the cheapest." },
            { line: 12, note: "It changes the caller's items (a hidden side effect), and `price * pct` with `pct = 0.1` makes everything 90% cheaper instead of 10%. Return new items with `map`, and use `price * (1 - pct)`." },
          ],
          fine: { 1: "A clear item shape.", 11: "`void` is right: this function returns nothing." },
          explain: "Types catch *shape* mistakes. Logic mistakes need you to know what the code is **for**. Good names (`cheapest`, `applyDiscount`) are promises too.",
        },
        {
          type: "recap",
          points: ["A function type looks like `(value: number) => string`.", "A callback is a function passed to another function.", "**Contextual typing**: TypeScript gives callback parameters their types from context.", "`map` changes items, `filter` keeps some, `reduce` combines them, `find` may return `undefined`."],
          next: "Next: the checkpoint, then build a grade book.",
        },
      ],
    },
  ],

  quiz: [
    { type: "mcq", prompt: "Where does the return type go?", options: ["After the parameter brackets: `(a: number): number`", "Before the function name", "Inside the body", "After the closing curly bracket"], answer: 0, explain: "`function f(a: number): number { ... }`" },
    { type: "predict", code: `function half(n: number): number {\n  return n / 2 + "";\n}`, answer: false, explain: "`n / 2 + \"\"` is a string, but the return type is number." },
    { type: "mcq", prompt: "What does `void` mean as a return type?", options: ["The function returns nothing useful", "The function never ends", "The function returns null", "The function has no parameters"], answer: 0, explain: "Use it for functions that only do something, like printing." },
    { type: "predict", code: `function tag(name: string, color = "blue") {\n  return name + ":" + color;\n}\ntag("new");`, answer: true, explain: "`color` has a default, so it can be left out." },
    { type: "mcq", prompt: "What is the type of `upper`?", code: `const names = ["ada", "obi"];\nconst upper = names.map((n) => n.toUpperCase());`, options: ["`string[]`", "`string`", "`number[]`", "`any[]`"], answer: 0, explain: "`map` returns an array of what the callback returns: strings." },
    { type: "mcq", prompt: "Why does `users.find(...)` return `User | undefined`?", options: ["Because it might find nothing", "Because TypeScript is unsure about users", "Because find always returns undefined first", "It does not. It returns User."], answer: 0, explain: "If no item matches, the result is `undefined`." },
    { type: "spot", code: `type Check = (value: string) => boolean;\nconst isEmpty: Check = (v) => v.length === 0;\nconst isLong: Check = (v) => v.length > 20;\nconst count: Check = (v) => v.length;`, answer: 4, explain: "`v.length` is a number. A `Check` must return a boolean." },
    { type: "mcq", prompt: "In `const fmt: (n: number) => string = (x) => \"#\" + x;`, what is the type of `x`?", options: ["`number`, from context", "`any`", "`string`", "It is an error. You must write the type."], answer: 0, explain: "Contextual typing: the function type gives `x` its type." },
  ],

  build: {
    title: "Grade Book",
    tagline: "Typed functions and callbacks that turn raw scores into a class report.",
    why: "This build practices the function skills you will use most: clear signatures, defaults, and callbacks with map, filter and reduce.",
    file: "gradebook.ts",
    brief: ["A teacher has a list of students and their scores. You will write the functions that make the report.", { code: `type Student = { name: string; scores: number[] };`, label: "the data" }],
    starter: `type Student = { name: string; scores: number[] };\n\nconst students: Student[] = [\n  { name: "Adaeze", scores: [92, 88, 95] },\n  { name: "Kwame", scores: [71, 64, 80] },\n  { name: "Fatima", scores: [55, 48, 61] },\n  { name: "Jabari", scores: [84, 90, 78] },\n];\n\n// Milestone 1: average\n\n// Milestone 2: letterGrade\n\n// Milestone 3: curve\n\n// Milestone 4: report\n`,
    milestones: [
      {
        title: "average",
        task: ["Write `average(scores: number[]): number`. It returns the mean. For an empty array, return `0`.", { tip: "Use `reduce` to add, then divide by `scores.length`." }],
        check: {
          noErrors: true,
          types: [{ name: "`average` is `(scores: number[]) => number`", code: `__expect<__Accepts<Parameters<typeof average>[0], number[]>>();\n__expect<__Equal<ReturnType<typeof average>, number>>();` }],
          tests: [{ name: "average([90, 80, 70]) is 80", code: `return average([90, 80, 70]) === 80;` }, { name: "average([]) is 0", code: `return average([]) === 0;` }],
        },
        hints: ["`if (scores.length === 0) return 0;`", "`return scores.reduce((a, b) => a + b, 0) / scores.length;`"],
      },
      {
        title: "letterGrade",
        task: ["Write `letterGrade(avg: number): string`:", { table: { cols: ["Average", "Grade"], rows: [["70 or more", "A"], ["60 to 69", "B"], ["50 to 59", "C"], ["below 50", "F"]] } }],
        check: {
          noErrors: true,
          tests: [
            { name: "70 → A", code: `return letterGrade(70) === "A";` },
            { name: "65 → B", code: `return letterGrade(65) === "B";` },
            { name: "50 → C", code: `return letterGrade(50) === "C";` },
            { name: "49.9 → F", code: `return letterGrade(49.9) === "F";` },
          ],
          types: [{ name: "returns `string`", code: `__expect<__Equal<ReturnType<typeof letterGrade>, string>>();` }],
        },
      },
      {
        title: "curve, with a callback",
        task: ["Write `curve(students: Student[], adjust: (score: number) => number): Student[]`.", "It returns **new** students, with `adjust` applied to every score. Do not change the old array.", { code: `curve(students, (s) => Math.min(100, s + 5));`, label: "example" }],
        check: {
          noErrors: true,
          types: [{ name: "`adjust` has the type `(score: number) => number`", code: `__expect<__Equal<Parameters<typeof curve>[1], (score: number) => number>>();` }],
          tests: [
            { name: "applies the callback to every score", code: `const r = curve([{ name: "T", scores: [10, 20] }], (s) => s * 2); return r[0].scores[0] === 20 && r[0].scores[1] === 40;` },
            { name: "does not change the original", code: `const orig = [{ name: "T", scores: [10] }]; curve(orig, (s) => s + 1); return orig[0].scores[0] === 10;` },
          ],
        },
        hints: ["`return students.map((st) => ({ ...st, scores: st.scores.map(adjust) }));`", "`{ ...st }` copies an object. Then you replace `scores` with a new array."],
      },
      {
        title: "Print the report",
        task: ["Curve everyone by +5 (max 100). Then print one line per student, like:", { terminal: "Adaeze: 96.7 (A)\nFatima: 59.7 (C)" }, "Round the average to 1 decimal with `toFixed(1)`."],
        check: { noErrors: true, stdoutIncludes: ["Adaeze: 96.7 (A)", "Kwame: 76.7 (A)", "Fatima: 59.7 (C)"] },
        hints: ["`const curved = curve(students, (s) => Math.min(100, s + 5));`", "`` for (const st of curved) { const avg = average(st.scores); console.log(`${st.name}: ${avg.toFixed(1)} (${letterGrade(avg)})`); } ``"],
      },
    ],
    stretch: ["Print the class average.", "Write `topStudent(list: Student[]): Student | undefined` and handle the empty case.", "Make `letterGrade` return the type `\"A\" | \"B\" | \"C\" | \"F\"` instead of `string`. (Preview of Module 4.)"],
    solution: `type Student = { name: string; scores: number[] };\n\nconst students: Student[] = [\n  { name: "Adaeze", scores: [92, 88, 95] },\n  { name: "Kwame", scores: [71, 64, 80] },\n  { name: "Fatima", scores: [55, 48, 61] },\n  { name: "Jabari", scores: [84, 90, 78] },\n];\n\nfunction average(scores: number[]): number {\n  if (scores.length === 0) return 0;\n  return scores.reduce((a, b) => a + b, 0) / scores.length;\n}\n\nfunction letterGrade(avg: number): string {\n  if (avg >= 70) return "A";\n  if (avg >= 60) return "B";\n  if (avg >= 50) return "C";\n  return "F";\n}\n\nfunction curve(students: Student[], adjust: (score: number) => number): Student[] {\n  return students.map((st) => ({ ...st, scores: st.scores.map(adjust) }));\n}\n\nconst curved = curve(students, (s) => Math.min(100, s + 5));\nfor (const st of curved) {\n  const avg = average(st.scores);\n  console.log(\`\${st.name}: \${avg.toFixed(1)} (\${letterGrade(avg)})\`);\n}\n`,
  },
};
