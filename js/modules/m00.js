// Module 0: JavaScript Warm-up (optional)
// Goal: read modern JavaScript syntax fast. Not a full JavaScript course.
MODULES.m00 = {
  id: "m00",
  title: "JavaScript Warm-up",
  optional: true,
  goal: "A fast refresher on the modern JavaScript you will read in every lesson: arrow functions, template strings, destructuring, spread, and list methods. Skip it if this is familiar.",
  why: [
    "TypeScript is JavaScript plus types. If a piece of JavaScript syntax slows you down, the types on top will feel twice as hard.",
    "This module is **optional**. Take the quick check at the end of each lesson. If it feels easy, move on to Module 1.",
  ],
  skills: ["Read arrow functions in all their forms", "Read template strings, destructuring and spread", "Know what `map`, `filter`, `find`, `some` and `reduce` return", "Tell when code copies data and when it changes it"],
  lessons: [
    {
      id: "l1",
      title: "Modern syntax at a glance",
      blurb: "The shapes you will see on every page of this course.",
      minutes: 10,
      why: [
        "Modern JavaScript has short forms for common things. They are compact, which makes them hard to read at first.",
        "Here you see each one once, labeled, then you test yourself.",
      ],
      youWill: ["Read `const`, `let` and template strings", "Read arrow functions with and without `{ }`", "Read destructuring and spread", "Read the ternary `? :`"],
      steps: [
        {
          type: "read",
          title: "const, let and template strings",
          body: [
            "Use `const` for a name that will not be reassigned. Use `let` when it will. (Old code uses `var`. Avoid it.)",
            { code: `const city = "Lagos";   // never reassigned\nlet count = 0;          // will change\ncount = count + 1;` },
            "A **template string** uses backticks and puts values inside text with `${ }`.",
            {
              anatomy: {
                code: "const msg = `Hi ${name}, you have ${count} items`;",
                marks: [{ at: "`", n: 0, label: "backtick, not a quote" }, { at: "${name}", label: "a value inside text" }, { at: "${count}", label: "another value" }],
              },
            },
          ],
        },
        {
          type: "read",
          title: "Arrow functions",
          body: [
            "An **arrow function** is a short way to write a function. You will see four forms. They all mean the same kind of thing.",
            {
              table: {
                cols: ["Form", "Meaning"],
                rows: [
                  ["`function double(n) { return n * 2; }`", "The classic form."],
                  ["`const double = (n) => { return n * 2; };`", "Arrow with a body in `{ }`. Needs `return`."],
                  ["`const double = (n) => n * 2;`", "Arrow with no `{ }`. The value is returned **automatically**."],
                  ["`const make = () => ({ id: 1 });`", "Returning an object: wrap it in `( )`. Otherwise `{` looks like a body."],
                ],
              },
            },
            { tip: "Read `=>` as *gives*. `(n) => n * 2` reads: *n gives n times two*." },
          ],
        },
        {
          type: "mcq",
          prompt: "What does `square(4)` return?",
          code: `const square = (n) => { n * n; };`,
          options: ["`undefined`", "`16`", "`8`", "An error"],
          answer: 0,
          explain: "With `{ }`, an arrow function needs `return`. There is none, so it returns `undefined`. Without the braces, `(n) => n * n` would return 16.",
        },
        {
          type: "read",
          title: "Destructuring: unpack values",
          body: [
            "**Destructuring** pulls values out of an object or array into names, in one line.",
            { compare: { bad: { label: "Long way", code: `const name = user.name;\nconst age = user.age;\nconst first = list[0];` }, good: { label: "Destructuring", code: `const { name, age } = user;\nconst [first] = list;` } } },
            "It also works in function parameters. You will see this everywhere in React:",
            { code: `function card({ title, price }) {\n  return title + ": " + price;\n}\ncard({ title: "Pen", price: 300 });` },
          ],
        },
        {
          type: "read",
          title: "Spread: copy and combine",
          body: [
            "`...` (**spread**) copies the items of an array, or the properties of an object, into a new one.",
            { code: `const a = [1, 2];\nconst b = [...a, 3];              // [1, 2, 3]  (a is unchanged)\n\nconst user = { name: "Ada", age: 36 };\nconst older = { ...user, age: 37 }; // copy, then replace age` },
            { why: "Making a **new** copy instead of changing the old value is a core habit in React. React notices changes by seeing a new object." },
          ],
        },
        {
          type: "mcq",
          prompt: "What does this print?",
          code: `const user = { name: "Kofi", city: "Accra" };\nconst moved = { ...user, city: "Kumasi" };\nconsole.log(user.city, moved.city);`,
          options: ["`Accra Kumasi`", "`Kumasi Kumasi`", "`Accra Accra`", "`undefined Kumasi`"],
          answer: 0,
          explain: "Spread makes a **copy**. Changing `city` in the copy does not touch `user`.",
        },
        {
          type: "read",
          title: "The ternary: if/else in one line",
          body: [
            {
              anatomy: {
                code: `const label = stock > 0 ? "In stock" : "Sold out";`,
                marks: [{ at: "stock > 0", label: "question" }, { at: `? "In stock"`, label: "if yes" }, { at: `: "Sold out"`, label: "if no" }],
              },
            },
            "Read it as: *is stock more than 0? If yes, \"In stock\". If no, \"Sold out\".*",
          ],
        },
        {
          type: "fill",
          prompt: "Complete the code so it prints `Hello, Amara! You are 30.`",
          template: "const person = { name: \"Amara\", age: 30 };\nconst { name, [0] } = person;\nconsole.log([1]Hello, ${name}! You are ${age}.[1]);",
          answers: [["age"], ["`"]],
          explain: "Destructure `age` next to `name`. Template strings use backticks.",
        },
        {
          type: "code",
          title: "Read it, then run it",
          task: ["Predict the three lines this prints. Then press **Run** and compare.", "Then change **one thing**: make `discounted` 20% off instead of 10%. Run again."],
          starter: `const product = { name: "Headphones", price: 50000 };\n\nconst withTax = { ...product, price: product.price * 1.075 };\nconst discounted = { ...product, price: product.price * 0.9 };\nconst label = (p) => \`\${p.name}: ₦\${p.price}\`;\n\nconsole.log(label(product));\nconsole.log(label(withTax));\nconsole.log(label(discounted));\n`,
          check: { stdoutIncludes: ["Headphones: ₦50000", "Headphones: ₦53750", "Headphones: ₦40000"] },
          hints: ["20% off means multiply by `0.8`."],
          solution: `const product = { name: "Headphones", price: 50000 };\n\nconst withTax = { ...product, price: product.price * 1.075 };\nconst discounted = { ...product, price: product.price * 0.8 };\nconst label = (p: { name: string; price: number }) => \`\${p.name}: ₦\${p.price}\`;\n\nconsole.log(label(product));\nconsole.log(label(withTax));\nconsole.log(label(discounted));\n`,
          success: "You may see a red line under `p`. That is TypeScript asking for a type. You will learn to fix it in Module 1. The code still runs.",
        },
        {
          type: "recap",
          points: ["`const` for names that stay, `let` for names that change.", "Template strings: backticks and `${value}`.", "Arrow functions: `(n) => n * 2` returns automatically. With `{ }`, you need `return`.", "Destructuring unpacks: `const { name } = user`.", "Spread copies: `{ ...user, age: 37 }`.", "Ternary: `question ? yes : no`."],
        },
      ],
    },
    {
      id: "l2",
      title: "Working with lists",
      blurb: "The array methods behind almost every screen.",
      minutes: 10,
      why: [
        "Every list on a screen is an array being filtered, sorted and turned into UI. In React, `map` is how you render lists.",
        "This lesson makes sure you can read these methods instantly. Module 3 adds their types.",
      ],
      youWill: ["Know what each list method returns", "Chain methods together", "Tell copying methods from changing ones"],
      steps: [
        {
          type: "read",
          title: "Six methods to know by heart",
          body: [
            {
              table: {
                cols: ["Method", "Returns", "Example result"],
                rows: [
                  ["`[1, 2, 3].map((n) => n * 10)`", "A new array, each item changed", "`[10, 20, 30]`"],
                  ["`[1, 2, 3].filter((n) => n > 1)`", "A new array, some items kept", "`[2, 3]`"],
                  ["`[1, 2, 3].find((n) => n > 1)`", "The first match, or `undefined`", "`2`"],
                  ["`[1, 2, 3].some((n) => n > 2)`", "`true` if any item matches", "`true`"],
                  ["`[1, 2, 3].includes(2)`", "`true` if the value is there", "`true`"],
                  ["`[1, 2, 3].reduce((sum, n) => sum + n, 0)`", "One combined value", "`6`"],
                ],
              },
            },
            "None of these change the original array. They all give you something **new**.",
          ],
        },
        {
          type: "read",
          title: "Reading a chain",
          body: [
            "Methods are often chained. Read them **top to bottom**, like steps in a recipe.",
            { code: `const names = orders\n  .filter((o) => o.paid)        // 1. keep paid orders\n  .map((o) => o.customer)       // 2. take each customer name\n  .slice(0, 3);                 // 3. keep the first three` },
          ],
        },
        {
          type: "mcq",
          prompt: "What is `result`?",
          code: `const prices = [500, 1200, 80, 3000];\nconst result = prices.filter((p) => p > 100).map((p) => p / 100);`,
          options: ["`[5, 12, 30]`", "`[500, 1200, 3000]`", "`[5, 12, 0.8, 30]`", "`3`"],
          answer: 0,
          explain: "First `filter` keeps 500, 1200 and 3000. Then `map` divides each by 100.",
        },
        {
          type: "mcq",
          prompt: "What does `found` hold?",
          code: `const users = [{ name: "Ife" }, { name: "Tolu" }];\nconst found = users.find((u) => u.name === "Bola");`,
          options: ["`undefined`", "`null`", "`[]`", "An error"],
          answer: 0,
          explain: "`find` returns `undefined` when nothing matches. TypeScript will make you handle this case. Remember it.",
        },
        {
          type: "read",
          title: "Copy or change?",
          body: [
            "Some array methods **change** the original array. This causes bugs, especially in React.",
            {
              table: {
                cols: ["Changes the original", "Safe copy instead"],
                rows: [["`list.push(x)`", "`[...list, x]`"], ["`list.sort()`", "`[...list].sort()` or `list.toSorted()`"], ["`list.reverse()`", "`list.toReversed()`"], ["`list.splice(i, 1)`", "`list.filter((_, k) => k !== i)`"], ["`obj.name = \"x\"`", "`{ ...obj, name: \"x\" }`"]],
              },
            },
          ],
        },
        {
          type: "order",
          prompt: "Put the chain in order: *the names of the 2 cheapest products that are in stock*.",
          items: ["`.filter((p) => p.inStock)`", "`.toSorted((a, b) => a.price - b.price)`", "`.slice(0, 2)`", "`.map((p) => p.name)`"],
          explain: "Filter first (fewer items), then sort by price, take two, then take the names. `map` to names goes last, because you still need the prices to sort.",
        },
        {
          type: "code",
          title: "Write a chain",
          task: ["Using the `menu` list, make `cheapVeg`: the **names** of vegetarian dishes that cost **less than 3000**, sorted from cheapest to most expensive.", "Use `filter`, a sort, and `map`. Do not change `menu`."],
          starter: `const menu = [\n  { name: "Jollof Rice", price: 2500, veg: true },\n  { name: "Suya", price: 3500, veg: false },\n  { name: "Moi Moi", price: 1200, veg: true },\n  { name: "Egusi Soup", price: 4000, veg: false },\n  { name: "Plantain", price: 800, veg: true },\n];\n\nconst cheapVeg = [];\n\nconsole.log(cheapVeg);\n`,
          check: {
            tests: [
              { name: `cheapVeg is ["Plantain", "Moi Moi", "Jollof Rice"]`, code: `return JSON.stringify(cheapVeg) === '["Plantain","Moi Moi","Jollof Rice"]';` },
              { name: "menu is not changed", code: `return menu[0].name === "Jollof Rice" && menu.length === 5;` },
            ],
          },
          hints: ["`menu.filter((d) => d.veg && d.price < 3000)`", "`.toSorted((a, b) => a.price - b.price)`", "`.map((d) => d.name)`"],
          solution: `const menu = [\n  { name: "Jollof Rice", price: 2500, veg: true },\n  { name: "Suya", price: 3500, veg: false },\n  { name: "Moi Moi", price: 1200, veg: true },\n  { name: "Egusi Soup", price: 4000, veg: false },\n  { name: "Plantain", price: 800, veg: true },\n];\n\nconst cheapVeg = menu\n  .filter((d) => d.veg && d.price < 3000)\n  .toSorted((a, b) => a.price - b.price)\n  .map((d) => d.name);\n\nconsole.log(cheapVeg);\n`,
          success: "If that felt fine, you are ready for Module 1.",
        },
        {
          type: "recap",
          points: ["`map` changes each item, `filter` keeps some, `find` gets one (or `undefined`), `some` and `includes` answer yes/no, `reduce` combines.", "Read chains top to bottom.", "Prefer methods that make copies: spread, `toSorted`, `toReversed`, `filter`."],
          next: "Next: Module 1, Why TypeScript.",
        },
      ],
    },
  ],
};
