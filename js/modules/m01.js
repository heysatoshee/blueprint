// Module 1: Why TypeScript
// Writing rule for all lessons: short sentences, one idea per sentence,
// simple words, active voice (about "80% of the way to ASD-STE100").

MODULES.m01 = {
  id: "m01",
  title: "Why TypeScript",
  goal: "Understand what TypeScript is and why teams use it. Write your first types, and let TypeScript guess the rest.",
  why: [
    "Almost every serious front-end job today asks for TypeScript. React, Next.js and most libraries are written in it.",
    "But the real reason is simple: **it finds your mistakes while you type**, before a user finds them.",
  ],
  skills: ["Explain what TypeScript adds to JavaScript", "Write `string`, `number` and `boolean` types", "Know when to write a type and when to let TypeScript guess", "Read an error message and fix it"],
  lessons: [
    // ─────────────────────────────────────────── Lesson 1
    {
      id: "l1",
      title: "JavaScript's blind spot",
      blurb: "The problem TypeScript solves.",
      minutes: 7,
      why: [
        "Before you learn a tool, you must know the pain it removes.",
        "In this lesson you see a bug that JavaScript cannot catch, and how TypeScript catches it.",
      ],
      youWill: ["Explain the difference between JavaScript and TypeScript", "Say what happens to types when your code runs", "Say why companies use TypeScript"],
      steps: [
        {
          type: "read",
          title: "JavaScript trusts you completely",
          body: [
            "JavaScript is the language of the web. Every browser runs it.",
            "JavaScript is very flexible. A variable can hold a number now and text later. A function accepts any value you give it.",
            "This is nice for small scripts. But it has a cost: **JavaScript does not check your code before it runs.** It finds a mistake only when that line runs. Sometimes that is on a user's phone.",
            { code: `function total(price, quantity) {\n  return price * quantity;\n}\n\ntotal(1500, "2");   // 3000  (lucky: "2" became 2)\ntotal(1500, "two"); // NaN   (not a number. No warning.)\ntotal(1500);        // NaN   (quantity is missing. No warning.)`, label: "checkout.js" },
            "Look at the last two lines. The code runs. There is no error. But the answer is wrong, and nobody is told.",
            { why: "Bugs like this reach real users. A cart shows **NaN**. A payment fails. The team finds out from angry messages, not from their editor." },
          ],
        },
        {
          type: "widget",
          widget: "bugrace",
          title: "The same bug, two languages",
          intro: "Press the button. Watch where each language finds the bug.",
          code: `const user = { name: "Ada", email: "ada@mail.com" };\nsendWelcome(user.emial); // typo: "emial"`,
          tsMsg: "TypeScript underlines `emial` in red. *Property 'emial' does not exist. Did you mean 'email'?*",
          jsMsg: "JavaScript sends `undefined` as the email. The welcome message never arrives. Nobody knows why.",
          after: ["The bug is the same. The **time** you find it is different. TypeScript finds it in seconds, in your editor. JavaScript finds it days later, in production."],
        },
        {
          type: "explainer",
          title: "What TypeScript actually is",
          scenes: [
            {
              say: "TypeScript is JavaScript with one addition: **types**. A type describes what kind of value something is. For example, text or a number.",
              visual: `<div class="x-row"><div class="x-box x-pop"><b>JavaScript</b>let price = 1500;</div><div class="x-big x-pop x-d1">+</div><div class="x-box blue x-pop x-d2"><b>types</b>: number</div><div class="x-big x-pop x-d2">=</div><div class="x-box x-pop x-d3"><b>TypeScript</b>let price<span style="color:var(--blue)">: number</span> = 1500;</div></div>`,
            },
            {
              say: "You write TypeScript in files that end in **.ts**. All normal JavaScript is also valid TypeScript. You do not need to learn a new language. You add to the one you know.",
              visual: `<div class="x-col"><div class="x-box blue x-pop" style="padding:22px 28px"><b>TypeScript (.ts)</b><div class="x-box x-pop x-d2" style="margin-top:10px"><b>JavaScript (.js)</b>everything you know</div></div><div class="x-cap">TypeScript is a superset: JavaScript, plus types</div></div>`,
            },
            {
              say: "A program called the **type checker** reads your code. It runs all the time in your editor, while you type. It compares each value with its type.",
              visual: `<div class="x-row"><div class="x-box x-pop"><b>your code</b>app.ts</div><div class="x-arrow x-pop x-d1"></div><div class="x-box blue x-pop x-d2"><b>type checker</b>${ic("cpu")} tsc</div></div>`,
            },
            {
              say: "If a value does not match its type, the checker shows a red line under it. It tells you what is wrong. The code has not run yet. Nobody is hurt.",
              visual: `<div class="x-row"><div class="x-box blue"><b>type checker</b>${ic("cpu")}</div><div class="x-arrow red x-pop x-d1"></div><div class="x-box red x-pop x-d2" style="text-align:left"><b>Error</b><span class="x-wavy">total(1500, "two")</span><small>"two" is a string. quantity must be a number.</small></div></div>`,
            },
            {
              say: "When the code is correct, TypeScript makes a plain JavaScript file. It removes all the types. Browsers and Node.js only run JavaScript, so this step is necessary.",
              visual: `<div class="x-row"><div class="x-box x-pop"><b>app.ts</b>let price: number = 1500;</div><div class="x-arrow blue x-pop x-d1"></div><div class="x-box x-pop x-d2"><b>app.js</b>let price = 1500;</div></div><div class="x-cap x-pop x-d3">types are erased · the logic stays the same</div>`,
            },
            {
              say: "So remember this: **types exist only while you write code**. They help you and your editor. They are gone when the code runs. They cost nothing for your users.",
              visual: `<div class="x-row"><div class="x-col x-pop"><div class="x-box blue"><b>write time</b>types help you</div></div><div class="x-arrow x-pop x-d1"></div><div class="x-col x-pop x-d2"><div class="x-box"><b>run time</b>only JavaScript</div></div></div>`,
            },
          ],
        },
        {
          type: "mcq",
          prompt: "When does TypeScript find most of your mistakes?",
          options: ["While you write the code, before it runs", "Only when a user opens the page", "After you deploy the website", "It does not find mistakes. It only makes code faster"],
          answer: 0,
          explain: "The type checker works in your editor, while you type. That is the whole point: find the bug before anyone runs the code.",
          why: { 1: "That is JavaScript's problem. TypeScript moves the discovery much earlier.", 2: "By then it is too late. TypeScript checks before you deploy.", 3: "TypeScript does not change speed. Types are removed before the code runs." },
        },
        {
          type: "widget",
          widget: "erase",
          title: "Watch the types disappear",
          intro: "This is TypeScript. The blue parts are types. Press **Compile to JavaScript** and watch what runs in the browser.",
          code: `let city⟨: string⟩ = "Lagos";\nlet population⟨: number⟩ = 15_000_000;\n\nfunction describe(name⟨: string⟩, people⟨: number⟩)⟨: string⟩ {\n  return name + " has " + people + " people";\n}\n\nconsole.log(describe(city, population));`,
          after: ["Only the blue parts go away. Everything else stays the same. TypeScript **adds checks, not behavior**."],
        },
        {
          type: "mcq",
          prompt: "A friend says: *TypeScript makes my app slower because the browser must check all the types.* Is that right?",
          options: ["No. The types are removed before the code runs. The browser runs plain JavaScript.", "Yes. The browser checks each type when the line runs.", "Yes, but only in Chrome.", "No, because TypeScript code runs on a special TypeScript engine."],
          answer: 0,
          explain: "Browsers never see your types. TypeScript checks first, then erases the types. The user gets normal JavaScript.",
        },
        {
          type: "read",
          title: "Why teams choose TypeScript",
          body: [
            "Finding bugs early is the first reason. There are others, and they matter just as much in daily work.",
            {
              cards: [
                { icon: "bug-beetle", title: "Fewer bugs", text: "Typos, missing values and wrong kinds of data are caught while you type." },
                { icon: "cursor-click", title: "Better editor", text: "Your editor knows every property. It completes names for you and shows docs on hover." },
                { icon: "arrows-clockwise", title: "Safe changes", text: "Rename a field and the checker shows every place that must change. Big refactors become calm." },
              ],
            },
            "Types are also **documentation that cannot lie**. A comment can be out of date. A type is checked every time you save.",
            { note: "AI tools write a lot of code now. Types help you **judge** that code fast. When an AI changes a function, the checker tells you at once if something no longer fits.", title: "In the age of AI" },
          ],
        },
        {
          type: "order",
          prompt: "Put the life of a TypeScript file in order.",
          items: ["You write code in a .ts file", "The type checker reads it and marks mistakes", "You fix the mistakes", "TypeScript removes the types and makes .js", "The browser runs the JavaScript"],
          explain: "Write, check, fix, erase, run. In real projects, a tool like Vite or Next.js does the erase step for you.",
        },
        {
          type: "recap",
          points: [
            "JavaScript does not check your code before it runs. Bugs can reach users quietly.",
            "TypeScript is JavaScript plus **types**. A type says what kind of value something is.",
            "The **type checker** compares values with types while you type, and marks mistakes in red.",
            "Types are **erased** before the code runs. Users get plain JavaScript. There is no speed cost.",
            "Teams also use TypeScript for autocomplete, safe refactors and types as documentation.",
          ],
          next: "Next, you write your first types.",
        },
      ],
    },

    // ─────────────────────────────────────────── Lesson 2
    {
      id: "l2",
      title: "Your first types",
      blurb: "string, number, boolean, and how to write them.",
      minutes: 10,
      why: [
        "Most values in an app are text, numbers or yes/no answers. A name. A price. *Is the user signed in?*",
        "In this lesson you learn the three types for these values. You will write them hundreds of times.",
      ],
      youWill: ["Write a type annotation", "Use `string`, `number` and `boolean`", "Fix a value that does not match its type"],
      steps: [
        {
          type: "read",
          title: "The type annotation",
          body: [
            "To give a variable a type, write a **colon** and the type after its name. We call this a **type annotation**.",
            {
              anatomy: {
                code: `let age: number = 30;`,
                marks: [
                  { at: "let", label: "keyword", tone: "ink" },
                  { at: "age", label: "variable name" },
                  { at: ": number", label: "type annotation" },
                  { at: "30", label: "value" },
                ],
                caption: "anatomy of a typed variable",
              },
            },
            "Read it like this: *age is a number, and it starts at 30.*",
            "From now on, `age` can only hold numbers. If you try to put text in it, the checker stops you.",
            { code: `let age: number = 30;\nage = 31;      // OK: 31 is a number\nage = "31";    // Error: "31" is text, not a number` },
          ],
        },
        {
          type: "read",
          title: "The three basic types",
          body: [
            "These three types are called **primitive types**. *Primitive* means simple: one single value, not a group of values.",
            {
              table: {
                cols: ["Type", "What it holds", "Examples"],
                rows: [
                  ["`string`", "Text. Always in quotes.", "`\"Ada\"`, `'hello'`, `\"\"` (empty)"],
                  ["`number`", "Any number. Whole or decimal.", "`42`, `3.14`, `-7`, `1_000_000`"],
                  ["`boolean`", "Only true or false.", "`true`, `false`"],
                ],
              },
            },
            { warn: "Write the types in **lowercase**: `string`, `number`, `boolean`. The uppercase `String` and `Number` are something else. Do not use them as types." },
            "JavaScript has only one number type. There is no separate type for whole numbers and decimals. `3` and `3.5` are both `number`.",
          ],
        },
        {
          type: "explore",
          title: "Hover to see what TypeScript sees",
          intro: ["This editor is connected to the real TypeScript compiler. **Move your mouse over any name** (for example `price` or `isPaid`). A box shows its type."],
          code: `let customer: string = "Ada Obi";\nlet price: number = 2500;\nlet quantity: number = 3;\nlet isPaid: boolean = false;\n\nlet total = price * quantity;\nlet label = customer + " owes " + total;`,
          finds: [
            { q: "What type does `total` have? (Nobody wrote it.)", a: "number" },
            { q: "What type does `label` have?", a: "string" },
          ],
          after: ["Look at `total` and `label`. Nobody wrote their types, but TypeScript knows them. It worked them out from the values. You will learn about this in the next lesson."],
        },
        {
          type: "fill",
          prompt: "Add the correct type to each variable.",
          template: `let username: [0] = "kemi_dev";\nlet followers: [1] = 1280;\nlet isVerified: [2] = true;`,
          answers: [["string"], ["number"], ["boolean"]],
          bank: ["string", "number", "boolean", "String", "text", "int"],
          explain: "Text is `string`. A count is `number`. A yes/no answer is `boolean`. All lowercase.",
        },
        {
          type: "predict",
          code: `let temperature: number = 31.5;\ntemperature = 29;`,
          answer: true,
          explain: "Both `31.5` and `29` are numbers. TypeScript has one `number` type for whole numbers and decimals.",
        },
        {
          type: "predict",
          code: `let isOpen: boolean = "true";`,
          answer: false,
          explain: "`\"true\"` has quotes, so it is a **string**. A boolean is `true` with no quotes.",
        },
        {
          type: "code",
          title: "Write your first types",
          task: [
            "The variables below describe a product. Give each one a **type annotation**.",
            "Then press **Run**. The checks list shows what passes.",
            { tip: "Hover over a name in the editor at any time to see its type." },
          ],
          starter: `// Add a type annotation to each variable.\nlet productName = "Wireless Mouse";\nlet priceInNaira = 18500;\nlet inStock = true;\n\nconsole.log(productName, priceInNaira, inStock);\n`,
          check: {
            noErrors: true,
            codeRegex: [
              ["productName\\s*:\\s*string", "`productName` has the type `string`"],
              ["priceInNaira\\s*:\\s*number", "`priceInNaira` has the type `number`"],
              ["inStock\\s*:\\s*boolean", "`inStock` has the type `boolean`"],
            ],
          },
          hints: ["Put the type between the name and the `=` sign.", "For example: `let productName: string = \"Wireless Mouse\";`"],
          solution: `// Add a type annotation to each variable.\nlet productName: string = "Wireless Mouse";\nlet priceInNaira: number = 18500;\nlet inStock: boolean = true;\n\nconsole.log(productName, priceInNaira, inStock);\n`,
        },
        {
          type: "spot",
          prompt: "Click the line where TypeScript shows an error.",
          code: `let title: string = "Dune";\nlet pages: number = 412;\nlet isRead: boolean = false;\npages = "412 pages";\nisRead = true;`,
          answer: 4,
          explain: "`pages` is a `number`. `\"412 pages\"` is a string, so it does not fit.",
        },
        {
          type: "code",
          title: "Fix the red lines",
          task: [
            "This code has **two type errors**. The red lines show where.",
            "Hover over a red line to read the error in plain words. Then fix the **values**. Keep the types as they are.",
          ],
          starter: `let score: number = 0;\nlet playerName: string = 42;\nlet hasWon: boolean = false;\n\nscore = "ten";\nhasWon = true;\n\nconsole.log(playerName + " scored " + score);\n`,
          check: {
            noErrors: true,
            codeRegex: [
              ["score\\s*:\\s*number", "`score` is still a `number`"],
              ["playerName\\s*:\\s*string", "`playerName` is still a `string`"],
            ],
          },
          hints: ["`playerName` must be text. Put the name in quotes.", "`score` must be a number. Write `10`, not `\"ten\"`."],
          solution: `let score: number = 0;\nlet playerName: string = "Tunde";\nlet hasWon: boolean = false;\n\nscore = 10;\nhasWon = true;\n\nconsole.log(playerName + " scored " + score);\n`,
          success: "You changed the values, not the rules. That is usually the right fix: the type describes what you *meant*.",
        },
        {
          type: "recap",
          points: [
            "A **type annotation** is a colon and a type after a name: `let age: number = 30`.",
            "`string` is text, `number` is any number, `boolean` is `true` or `false`.",
            "Write types in lowercase.",
            "When a value does not fit its type, fix the value (usually), not the type.",
          ],
          next: "Next: you do not need to write every type. TypeScript can guess.",
        },
      ],
    },

    // ─────────────────────────────────────────── Lesson 3
    {
      id: "l3",
      title: "Let TypeScript guess",
      blurb: "Inference, literal types, and the danger of any.",
      minutes: 10,
      why: [
        "If you had to write a type on every line, TypeScript would be slow and noisy. Good TypeScript code has **fewer** types than you think.",
        "This lesson shows when to write a type, and when to let TypeScript work it out.",
      ],
      youWill: ["Explain what **type inference** is", "Know the difference between `let` and `const` types", "Know where you must write types (function parameters)", "Explain why `any` is dangerous"],
      steps: [
        {
          type: "read",
          title: "Type inference",
          body: [
            "When you give a variable a value, TypeScript looks at the value and **works out the type**. We call this **type inference**. *Infer* means to work something out from the facts.",
            { compare: { bad: { label: "Noisy", code: `let city: string = "Accra";\nlet year: number = 2026;` }, good: { label: "Clean, same types", code: `let city = "Accra";   // string\nlet year = 2026;      // number` } } },
            "Both versions give the same types. The right one is easier to read. Most TypeScript developers write it this way.",
            { tip: "Rule of thumb: if the value makes the type obvious, do not write the type." },
          ],
        },
        {
          type: "widget",
          widget: "infer",
          title: "What will TypeScript guess?",
          intro: ["For each line, guess the type in your head. Then press **Reveal type**. The answer comes from the real compiler."],
          lines: [`let message = "hello";`, `let count = 10 * 3;`, `let ready = count > 20;`, `let parts = ["a", "b", "c"];`, `const planet = "Mars";`, `const lucky = 7;`],
          notes: { 4: "Look! With `const`, the type is not `string`. It is the exact value `\"Mars\"`. Read the next step to see why.", 5: "The same thing: `const` gives the exact value `7`." },
          ownDefault: `{ name: "Ada", age: 36 }`,
        },
        {
          type: "read",
          title: "let versus const",
          body: [
            "A `let` variable can change later. So TypeScript gives it a **wide** type: any string, any number.",
            "A `const` variable can never change. So TypeScript gives it the **exact** value as its type. We call this a **literal type**.",
            {
              table: {
                cols: ["Code", "Type", "Why"],
                rows: [
                  ["`let size = \"large\";`", "`string`", "It can change to any other string later."],
                  ["`const size = \"large\";`", "`\"large\"`", "It can never change. The only possible value is \"large\"."],
                  ["`let n = 5;`", "`number`", "Any number can come later."],
                  ["`const n = 5;`", "`5`", "It stays 5 forever."],
                ],
              },
            },
            "A literal type sounds strange now. Later you will see it is very useful. For example, a button can only be `\"small\"`, `\"medium\"` or `\"large\"`.",
          ],
        },
        {
          type: "mcq",
          prompt: "What type does TypeScript give to `status`?",
          code: `const status = "active";`,
          options: [`"active"`, "`string`", "`const`", "`any`"],
          answer: 0,
          explain: "`const` means the value never changes. So the type is the exact value: the literal type `\"active\"`.",
        },
        {
          type: "read",
          title: "Where you must write types",
          body: [
            "Inference needs a value to look at. A **function parameter** has no value yet when you write the function. So TypeScript cannot guess its type. You must write it.",
            {
              anatomy: {
                code: `function greet(name: string) {`,
                marks: [{ at: "greet", label: "function", tone: "ink" }, { at: "name", label: "parameter: no value yet" }, { at: ": string", label: "so you write its type" }],
              },
            },
            "If you forget, TypeScript shows an error: *Parameter 'name' implicitly has an 'any' type.* This means: *I cannot guess this. Please tell me.*",
            {
              table: {
                cols: ["Where", "Write the type?"],
                rows: [
                  ["Variable with a value", "✗ Usually no. Inference works."],
                  ["Function parameter", "✓ Yes. Always."],
                  ["Variable with no value yet", "✓ Yes. `let total: number;`"],
                  ["Function return value", "Optional. Useful for public functions."],
                ],
              },
            },
          ],
        },
        {
          type: "read",
          title: "any: the type that turns the checker off",
          body: [
            "There is a special type called `any`. It means *anything is allowed*. When a value has the type `any`, **TypeScript stops checking it**.",
            { code: `let data: any = "hello";\ndata.toFixed(2);    // No error! But this crashes when it runs.\ndata.anything.at.all; // No error either.` },
            "`any` is like turning off a smoke alarm because it is loud. It is quiet now. It is also not protecting you.",
            { warn: "Avoid `any`. If you do not know a type yet, there is a safe choice called `unknown`. You will meet it in Part 2." },
          ],
        },
        {
          type: "predict",
          prompt: "Will TypeScript show an error here?",
          code: `let value: any = 42;\nvalue.toUpperCase();`,
          answer: true,
          explain: "With `any`, TypeScript checks nothing. There is no error now. But when the code runs, it crashes: numbers do not have `toUpperCase`. This is why `any` is dangerous.",
        },
        {
          type: "code",
          title: "Clean up the types",
          task: [
            "This code works, but it has problems:",
            { list: ["Two variables have types that inference can do for you. Remove those annotations.", "The function parameters have no types. That makes them `any`. Add the types."] },
            "Keep the code working. The output must stay the same.",
          ],
          starter: `let shopName: string = "Mama Put";\nlet dishes: number = 12;\n\nfunction describeShop(name, count) {\n  return name + " serves " + count + " dishes";\n}\n\nconsole.log(describeShop(shopName, dishes));\n`,
          check: {
            noErrors: true,
            notCodeRegex: [["shopName\\s*:", "`shopName` uses inference (no annotation)"], ["dishes\\s*:", "`dishes` uses inference (no annotation)"]],
            types: [{ name: "parameters are `string` and `number`", code: `__expect<__Equal<Parameters<typeof describeShop>, [string, number]>>();`, fail: "The first parameter should be a string, the second a number." }],
            stdoutIncludes: ["Mama Put serves 12 dishes"],
          },
          hints: ["Write `let shopName = \"Mama Put\";` without the type.", "Parameters need types: `function describeShop(name: string, count: number)`."],
          solution: `let shopName = "Mama Put";\nlet dishes = 12;\n\nfunction describeShop(name: string, count: number) {\n  return name + " serves " + count + " dishes";\n}\n\nconsole.log(describeShop(shopName, dishes));\n`,
          success: "This is how professional TypeScript looks: types where they add information, inference everywhere else.",
        },
        {
          type: "recap",
          points: [
            "**Type inference**: TypeScript works out a type from the value. You do not need to write it.",
            "`let` gives a wide type (`string`). `const` gives a **literal type** (`\"Mars\"`).",
            "Always write types for **function parameters**. There is no value to infer from.",
            "`any` turns off the checker. Avoid it.",
          ],
          next: "Next: how to read error messages without fear.",
        },
      ],
    },

    // ─────────────────────────────────────────── Lesson 4
    {
      id: "l4",
      title: "Reading errors calmly",
      blurb: "The error message is a coach, not a judge.",
      minutes: 8,
      why: [
        "You will see thousands of TypeScript errors. Some messages are long and scary.",
        "If you can read them fast, you will fix them fast. This skill makes you calm and quick.",
      ],
      youWill: ["Find the important part of any error", "Know the most common error types", "Fix several errors in one file"],
      steps: [
        {
          type: "read",
          title: "The parts of an error",
          body: [
            "Here is a real TypeScript error. It looks long, but it has only three parts.",
            { terminal: `src/cart.ts:4:7 - error TS2322: Type 'string' is not assignable to type 'number'.\n\n4   let quantity: number = "3";\n          ~~~~~~~~`, label: "terminal" },
            {
              anatomy: {
                code: `src/cart.ts:4:7 - error TS2322: Type 'string' is not assignable to type 'number'.`,
                marks: [
                  { at: "src/cart.ts:4:7", label: "where: file, line 4, column 7" },
                  { at: "TS2322", label: "error code" },
                  { at: "Type 'string' is not assignable to type 'number'.", label: "what is wrong", tone: "red" },
                ],
              },
            },
            "*Not assignable* means *does not fit*. So this says: **a string does not fit where a number must go.**",
            { tip: "Always read the **first line** first. The rest is detail. In your editor, just hover over the red line." },
          ],
        },
        {
          type: "read",
          title: "The errors you will see most",
          body: [
            "About five errors cover most of what you will see. Learn their plain meaning once.",
            {
              table: {
                cols: ["Code", "The message says", "In plain words"],
                rows: [
                  ["TS2322", "Type 'X' is not assignable to type 'Y'", "This value is the wrong kind for this place."],
                  ["TS2345", "Argument of type 'X' is not assignable to parameter…", "You passed the wrong kind of value into a function."],
                  ["TS2339", "Property 'x' does not exist on type 'Y'", "This thing has no property with that name. Often a typo."],
                  ["TS2554", "Expected 2 arguments, but got 1", "You gave the function too few or too many values."],
                  ["TS7006", "Parameter 'x' implicitly has an 'any' type", "Write a type for this parameter."],
                ],
              },
            },
            "In this course, every error also shows a **plain-words** version under the real message. Look at both. Soon the real message will feel plain too.",
          ],
        },
        {
          type: "mcq",
          prompt: "What does this error mean?",
          code: `Argument of type 'number' is not assignable to parameter of type 'string'.`,
          options: ["You passed a number into a function that wants a string", "You made a variable with no type", "The function does not exist", "You must convert the whole file to strings"],
          answer: 0,
          explain: "*Argument* is the value you pass in. *Parameter* is the slot in the function. A number went into a string slot.",
        },
        {
          type: "spot",
          prompt: "TypeScript will show **TS2339: Property does not exist**. Click that line.",
          code: `const city = "Kano";\nconst loud = city.toUpperCase();\nconst size = city.length;\nconst first = city.chartAt(0);\nconsole.log(loud, size, first);`,
          answer: 4,
          explain: "`chartAt` is a typo. The method is `charAt`. TypeScript even suggests it: *Did you mean 'charAt'?*",
        },
        {
          type: "code",
          title: "Fix three errors",
          task: [
            "This small file has **three errors**. Open the **Problems** tab under the editor to see the list. Click an error to jump to its line.",
            "Fix all three. The program must print `Order #1042: 3 x Jollof Rice = 7500`.",
          ],
          starter: `let orderId = 1042;\nlet dish = "Jollof Rice";\nlet unitPrice = 2500;\nlet quantity: number = "3";\n\nfunction lineTotal(price: number, qty: number) {\n  return price * qty;\n}\n\nconst total = lineTotal(unitPrice);\nconsole.log("Order #" + orderId + ": " + quantity + " x " + dish.toUppercase() + " = " + total);\n`,
          check: { noErrors: true, stdoutIncludes: ["Order #1042: 3 x Jollof Rice = 7500"] },
          hints: [
            "Error 1: `quantity` is a number. Remove the quotes around 3.",
            "Error 2: `lineTotal` needs two values. Pass `quantity` too.",
            "Error 3: the expected output keeps the normal name. Remove `.toUppercase()` (it is also misspelled).",
          ],
          solution: `let orderId = 1042;\nlet dish = "Jollof Rice";\nlet unitPrice = 2500;\nlet quantity: number = 3;\n\nfunction lineTotal(price: number, qty: number) {\n  return price * qty;\n}\n\nconst total = lineTotal(unitPrice, quantity);\nconsole.log("Order #" + orderId + ": " + quantity + " x " + dish + " = " + total);\n`,
          success: "Three errors, found before running, fixed in a minute. In JavaScript you would find them one at a time, at run time.",
        },
        {
          type: "review",
          title: "Review an AI's code",
          intro: [
            "More and more code is written by AI tools. Your job is to **check** it. This is a real skill, and types make it much faster.",
            "An assistant wrote this function. It has **3 problems**. Flag each line that has one.",
          ],
          file: "delivery.ts",
          code: `// Calculates the delivery fee for an order.\nfunction deliveryFee(distanceKm: any, isExpress: boolean) {\n  const base = 500;\n  let perKm: number = "100";\n  let fee = base + distanceKm * perKm;\n  if (isExpress) fee = fee * 1.5;\n  return fee;\n}\nconsole.log(deliveryFee("12", true));`,
          bugs: [
            { line: 2, note: "`distanceKm: any` turns off checking for this value. It should be `number`. Because of `any`, the bug on line 9 is invisible." },
            { line: 4, note: "`\"100\"` is a string, not a number. The compiler catches this one." },
            { line: 9, note: "`\"12\"` is a string. With `any` on line 2, TypeScript cannot complain. JavaScript happens to turn `\"12\"` into 12 here, so it *seems* to work. That is the worst kind of bug: hidden luck." },
          ],
          fine: { 6: "Multiplying by 1.5 for express is a business rule, not a bug.", 3: "A `const` number. Inferred as `number`. Fine." },
          explain: "Notice: the compiler found only one problem by itself. `any` hid the others. **When you review, search for `any` first.**",
        },
        {
          type: "recap",
          points: [
            "Every error has three parts: **where**, an **error code**, and **what is wrong**.",
            "*Not assignable* means *does not fit*.",
            "Read the first line first. Hover the red line in your editor.",
            "A few errors (TS2322, TS2345, TS2339, TS2554, TS7006) cover most cases.",
          ],
          next: "Next: the checkpoint, then your first build.",
        },
      ],
    },
  ],

  // ─────────────────────────────────────────── Checkpoint
  quiz: [
    { type: "mcq", prompt: "What does TypeScript add to JavaScript?", options: ["Types, and a checker that uses them", "A faster engine for browsers", "New HTML elements", "A database"], answer: 0, explain: "TypeScript = JavaScript + types + a type checker." },
    { type: "mcq", prompt: "What happens to your types when the code runs in the browser?", options: ["They were removed before. The browser runs plain JavaScript.", "The browser checks them on every line.", "They become comments.", "They make the code run twice as fast."], answer: 0, explain: "Types are erased when TypeScript makes the .js file." },
    { type: "mcq", prompt: "What type does TypeScript infer here?", code: `let total = 120 * 4;`, options: ["`number`", "`480`", "`string`", "`any`"], answer: 0, explain: "`let` gives a wide type: `number`. (With `const`, it would be `480`.)" },
    { type: "mcq", prompt: "What type does TypeScript infer here?", code: `const role = "admin";`, options: [`"admin"`, "`string`", "`any`", "`role`"], answer: 0, explain: "`const` never changes, so the type is the literal `\"admin\"`." },
    { type: "predict", code: `function double(n) {\n  return n * 2;\n}`, answer: false, explain: "The parameter `n` has no type. With strict settings, TypeScript says it *implicitly has an 'any' type* (TS7006)." },
    { type: "predict", code: `let ready: boolean = false;\nready = !ready;`, answer: true, explain: "`!ready` is also a boolean. It fits." },
    { type: "spot", code: `let name = "Zainab";\nlet age = 24;\nage = age + 1;\nname = 25;`, answer: 4, explain: "`name` was inferred as `string`. 25 is a number." },
    { type: "mcq", prompt: "Why should you avoid `any`?", options: ["It turns off type checking for that value", "It makes the file bigger", "It only works in old browsers", "It is a syntax error"], answer: 0, explain: "`any` silences the checker. Bugs pass through quietly." },
    { type: "mcq", prompt: "*Property 'lenght' does not exist on type 'string'.* What is the most likely fix?", options: ["Fix the typo: `length`", "Change the type to `any`", "Add `lenght` to the string", "Delete the variable"], answer: 0, explain: "TS2339 is very often a typo. Never fix it with `any`." },
  ],

  // ─────────────────────────────────────────── Build
  build: {
    title: "Receipt Printer",
    tagline: "Use typed variables and a typed function to print a correct shop receipt.",
    why: "Real apps are full of small calculations with money. A single wrong type (a price stored as text) gives wrong totals. You will build a tiny receipt printer where the checker guards every value.",
    file: "receipt.ts",
    brief: [
      "A small shop sells items. You will write the code that prints a receipt line and a total.",
      "Each milestone adds one piece. Press **Run & check** when you think it is ready.",
      { tip: "Hover over names to check their types as you go." },
    ],
    starter: `// Receipt Printer
// Milestone 1: describe one item with typed variables.


// Milestone 2: write lineTotal.


// Milestone 3: print the receipt.

`,
    milestones: [
      {
        title: "Describe one item",
        task: [
          "Make four variables for one item in the shop:",
          { list: ["`itemName`: the text `\"Notebook\"`", "`unitPrice`: the number `1200`", "`quantity`: the number `3`", "`taxable`: the boolean `true`"] },
          "Use `const` for all four. You can let TypeScript infer the types.",
        ],
        check: {
          noErrors: true,
          types: [
            { name: "`itemName` is a string", code: `__expect<__Equal<typeof itemName extends string ? true : false, true>>();` },
            { name: "`unitPrice` is a number", code: `__expect<__Equal<typeof unitPrice extends number ? true : false, true>>();` },
            { name: "`quantity` is a number", code: `__expect<__Equal<typeof quantity extends number ? true : false, true>>();` },
            { name: "`taxable` is a boolean", code: `__expect<__Equal<typeof taxable extends boolean ? true : false, true>>();` },
          ],
          tests: [{ name: "the values are right", code: `return itemName === "Notebook" && unitPrice === 1200 && quantity === 3 && taxable === true;` }],
        },
        hints: ["`const itemName = \"Notebook\";`", "Booleans have no quotes: `const taxable = true;`"],
      },
      {
        title: "Write lineTotal",
        task: [
          "Write a function `lineTotal` with two parameters: `price` and `qty`. Both are numbers.",
          "It returns `price * qty`. If the third parameter `taxable` is `true`, add 7.5% tax: multiply the result by `1.075`.",
          { code: `function lineTotal(price: number, qty: number, taxable: boolean) {\n  // your code\n}`, label: "shape" },
        ],
        check: {
          noErrors: true,
          types: [{ name: "`lineTotal` takes (number, number, boolean)", code: `__expect<__Equal<Parameters<typeof lineTotal>, [number, number, boolean]>>();`, fail: "Give the three parameters the types number, number and boolean." }],
          tests: [
            { name: "lineTotal(1000, 2, false) is 2000", code: `return lineTotal(1000, 2, false) === 2000;` },
            { name: "lineTotal(1000, 2, true) is 2150", code: `return Math.abs(lineTotal(1000, 2, true) - 2150) < 0.001;` },
          ],
        },
        hints: ["Start with `const base = price * qty;`", "Then `return taxable ? base * 1.075 : base;`"],
      },
      {
        title: "Print the receipt",
        task: [
          "Use your variables and `lineTotal` to print one line exactly like this:",
          { terminal: "3 x Notebook @ 1200 = 3870.00" },
          "Use `.toFixed(2)` on the total to show two decimal places. `toFixed` turns a number into a string like `\"3870.00\"`.",
          { tip: "A **template string** makes this easy: `` `${quantity} x ${itemName}` `` puts values inside text. Use backticks, not quotes." },
        ],
        check: { noErrors: true, stdoutIncludes: ["3 x Notebook @ 1200 = 3870.00"] },
        hints: ["`const total = lineTotal(unitPrice, quantity, taxable);`", "`` console.log(`${quantity} x ${itemName} @ ${unitPrice} = ${total.toFixed(2)}`); ``"],
      },
    ],
    stretch: ["Add a second item and print a grand total.", "Try to call `lineTotal(\"1200\", 3, true)` and read the error.", "Hover `total` and `total.toFixed(2)`: what types are they?"],
    solution: `// Receipt Printer
const itemName = "Notebook";
const unitPrice = 1200;
const quantity = 3;
const taxable = true;

function lineTotal(price: number, qty: number, taxable: boolean) {
  const base = price * qty;
  return taxable ? base * 1.075 : base;
}

const total = lineTotal(unitPrice, quantity, taxable);
console.log(\`\${quantity} x \${itemName} @ \${unitPrice} = \${total.toFixed(2)}\`);
`,
  },
};
