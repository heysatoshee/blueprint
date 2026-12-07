// Module 2: Shaping Data
MODULES.m02 = {
  id: "m02",
  title: "Shaping Data",
  goal: "Describe real data: lists, objects, and the shapes your app passes around. Name those shapes so you can reuse them.",
  why: [
    "Real apps do not move single numbers around. They move **users**, **products**, **orders** and **lists** of them.",
    "In this module you learn to describe the shape of that data. This is the part of TypeScript you will use most, every day.",
  ],
  skills: ["Type arrays and tuples", "Describe objects with object types", "Name shapes with `type` and `interface`", "Use optional (`?`) and `readonly` properties"],
  lessons: [
    // ─────────────────────────────────────────── Lesson 1
    {
      id: "l1",
      title: "Lists: arrays and tuples",
      blurb: "Many values of one type, or a fixed group of values.",
      minutes: 9,
      why: [
        "Almost every screen shows a list: messages, products, search results.",
        "TypeScript makes sure each item in a list is the right kind. Then you can use any item safely.",
      ],
      youWill: ["Write array types like `string[]`", "Know what TypeScript infers for an array", "Use a tuple for a fixed pair, like a coordinate"],
      steps: [
        {
          type: "read",
          title: "Array types",
          body: [
            "An **array** is a list of values. To type an array, write the type of **one item**, then `[]`.",
            {
              anatomy: {
                code: `let prices: number[] = [1200, 450, 3000];`,
                marks: [{ at: "prices", label: "name" }, { at: "number", n: 0, label: "type of each item" }, { at: "[]", label: "means: a list of them" }, { at: "[1200, 450, 3000]", label: "the value", tone: "ink" }],
              },
            },
            "Read `number[]` as *a list of numbers*. Every item must be a number.",
            { code: `let tags: string[] = ["sale", "new"];\ntags.push("summer");  // OK\ntags.push(42);        // Error: 42 is not a string` },
            { note: "You may also see `Array<number>`. It means exactly the same as `number[]`. Most people write `number[]` because it is shorter." },
          ],
        },
        {
          type: "widget",
          widget: "infer",
          title: "What does TypeScript infer for arrays?",
          intro: ["Reveal each type. Notice the last one: an array with **two kinds** of items."],
          lines: [`let names = ["Ife", "Kofi", "Amara"];`, `let scores = [88, 92.5, 79];`, `let flags = [true, false];`, `let empty: string[] = [];`, `let mixed = [1, "two", 3];`],
          notes: { 3: "An empty array gives no clue. So write the type when you start with `[]`.", 4: "`(string | number)[]` means: each item is a string **or** a number. The `|` is a *union*. You will master it in Module 4." },
          ownDefault: `[[1, 2], [3, 4]]`,
        },
        {
          type: "mcq",
          prompt: "Which line shows an error?",
          code: `let ids: number[] = [101, 102];\nids.push(103);       // line 2\nids[0] = 100;        // line 3\nids.push("104");     // line 4`,
          options: ["Line 4", "Line 2", "Line 3", "No line. All are fine."],
          answer: 0,
          explain: "`\"104\"` is a string. The array only accepts numbers. Lines 2 and 3 use numbers, so they are fine.",
        },
        {
          type: "read",
          title: "Tuples: a fixed group",
          body: [
            "Sometimes you want a group with an **exact length**, where each position has its own meaning. For example a map point: latitude, then longitude. We call this a **tuple**.",
            { compare: { bad: { label: "Array: any length", code: `let point: number[] = [6.52, 3.37];\npoint = [6.52];       // allowed, but wrong` }, good: { label: "Tuple: exactly two", code: `let point: [number, number] = [6.52, 3.37];\npoint = [6.52];       // Error: needs 2 items` } } },
            "Each position can have a different type too:",
            { code: `let entry: [string, number] = ["Ada", 36];\nlet name = entry[0];   // string\nlet age = entry[1];    // number` },
            { tip: "Use tuples for small fixed pairs. For anything bigger, use an object with named properties. Names are clearer than positions." },
          ],
        },
        {
          type: "fill",
          prompt: "Complete the types.",
          template: `let cities: [0] = ["Abuja", "Nairobi"];\nlet rgb: [1] = [255, 128, 0];\nlet pair: [[2], [3]] = ["width", 320];`,
          answers: [["string[]", "Array<string>"], ["[number, number, number]", "number[]"], ["string"], ["number"]],
          explain: "`string[]` is a list of strings. `rgb` can be a tuple of three numbers (or `number[]`). `pair` is a tuple: a string, then a number.",
        },
        {
          type: "predict",
          code: `let size: [number, number] = [1920, 1080, 60];`,
          answer: false,
          explain: "The tuple says **exactly two** numbers. There are three. TypeScript says: *Source has 3 element(s) but target allows only 2.*",
        },
        {
          type: "code",
          title: "Add up a list",
          task: [
            "Write a function `sum` that takes a **list of numbers** and returns their total.",
            "Give the parameter an array type. Then print the sum of `basket`.",
            { tip: "A `for...of` loop visits each item: `for (const p of prices) { ... }`" },
          ],
          starter: `const basket = [2500, 1800, 700];\n\nfunction sum(prices) {\n  let total = 0;\n  // add each price to total\n  return total;\n}\n\nconsole.log(sum(basket));\n`,
          check: {
            noErrors: true,
            types: [
              { name: "`prices` accepts a list of numbers", code: `__expect<__Accepts<Parameters<typeof sum>[0], number[]>>();`, fail: "Give `prices` an array type, like `number[]`. (Not `any`.)" },
              { name: "`prices` rejects a list of strings", code: `// @ts-expect-error\nsum(["a"]);` },
            ],
            tests: [{ name: "sum([2500, 1800, 700]) is 5000", code: `return sum([2500, 1800, 700]) === 5000;` }, { name: "sum([]) is 0", code: `return sum([]) === 0;` }],
            stdoutIncludes: ["5000"],
          },
          hints: ["Write `function sum(prices: number[])`.", "Inside the loop: `total = total + p;` (or `total += p;`)."],
          solution: `const basket = [2500, 1800, 700];\n\nfunction sum(prices: number[]) {\n  let total = 0;\n  for (const p of prices) {\n    total += p;\n  }\n  return total;\n}\n\nconsole.log(sum(basket));\n`,
        },
        {
          type: "recap",
          points: ["`number[]` means a list of numbers. Every item must match.", "TypeScript infers array types from the items. Write the type for an empty array.", "A **tuple** like `[number, number]` has an exact length, and a type for each position.", "For more than 2 or 3 values, prefer an object with names."],
          next: "Next: objects, the shape of almost everything.",
        },
      ],
    },

    // ─────────────────────────────────────────── Lesson 2
    {
      id: "l2",
      title: "Objects and type aliases",
      blurb: "Describe a shape, then give it a name.",
      minutes: 11,
      why: [
        "A user has a name, an email and an age. An order has an id, items and a total. These are **objects**.",
        "If TypeScript knows the shape of an object, it catches typos and missing fields everywhere that object goes.",
      ],
      youWill: ["Write an object type", "Understand missing and extra property errors", "Name a shape with `type`"],
      steps: [
        {
          type: "read",
          title: "Object types",
          body: [
            "An **object type** lists each property and its type, inside curly brackets.",
            {
              anatomy: {
                code: `let user: { name: string; age: number } = { name: "Ada", age: 36 };`,
                marks: [{ at: "user", label: "variable" }, { at: "{ name: string; age: number }", label: "object type: the shape" }, { at: `{ name: "Ada", age: 36 }`, label: "object value", tone: "ink" }],
              },
            },
            "The object type is a **rule**. The value must follow it. Separate the properties with `;` or `,`. Both work.",
            "Now TypeScript knows exactly what `user` has. It helps you everywhere:",
            { code: `user.name.toUpperCase(); // OK: name is a string\nuser.age + 1;            // OK: age is a number\nuser.email;              // Error: there is no email` },
          ],
        },
        {
          type: "widget",
          widget: "shape",
          title: "Does this object fit?",
          intro: ["The left side is the **type** (the rule). The right side builds an **object** (the value). Switch properties on and off, and change their values. Watch what TypeScript says."],
          typeDef: `type Book = {\n  title: string;\n  pages: number;\n  isRead: boolean;\n};`,
          typeName: "Book",
          fields: [
            { key: "title", values: [`"Things Fall Apart"`, `42`] },
            { key: "pages", values: [`209`, `"209"`] },
            { key: "isRead", values: [`true`, `"yes"`] },
            { key: "author", on: false, values: [`"Achebe"`] },
          ],
          gate: true,
          after: ["Three rules came out:", { list: ["Every property in the type must be there (**missing** is an error).", "Each value must match its type (**wrong type** is an error).", "When you write an object directly, you cannot add properties the type does not know (**extra** is an error). This catches typos like `titel`."] }],
        },
        {
          type: "read",
          title: "Give the shape a name",
          body: [
            "Writing `{ name: string; age: number }` again and again is long, and easy to get wrong. So give the shape a **name** with `type`. We call this a **type alias**.",
            {
              anatomy: {
                code: `type User = { name: string; age: number };`,
                marks: [{ at: "type", label: "keyword", tone: "ink" }, { at: "User", label: "the name (Capitalized)" }, { at: "{ name: string; age: number }", label: "the shape it stands for" }],
              },
            },
            "Now use `User` like any other type:",
            { code: `type User = {\n  name: string;\n  age: number;\n};\n\nconst ada: User = { name: "Ada", age: 36 };\nconst users: User[] = [ada, { name: "Kofi", age: 29 }];\n\nfunction greet(u: User) {\n  return "Hi " + u.name;\n}` },
            { why: "One name, used everywhere. If the shape changes (say you add `email`), you change it in **one** place. TypeScript then shows every place that must update." },
            { tip: "Type names start with a capital letter: `User`, `Product`, `OrderItem`. This is a convention. Everyone follows it." },
          ],
        },
        {
          type: "spot",
          prompt: "Click the line where TypeScript shows an error.",
          code: `type Product = { id: number; name: string; price: number };\n\nconst p1: Product = { id: 1, name: "Pen", price: 300 };\nconst p2: Product = { id: 2, name: "Ink", prise: 900 };\nconst list: Product[] = [p1];`,
          answer: 4,
          explain: "`prise` is a typo. The type has `price`. TypeScript reports the extra property `prise` and, because `price` is missing, it never lets the bug through.",
        },
        {
          type: "mcq",
          prompt: "Why should you name a shape with `type` instead of writing it inline every time?",
          options: ["You change it in one place, and every use updates", "Named types make the code run faster", "Inline object types are not allowed", "TypeScript cannot check inline types"],
          answer: 0,
          explain: "A type alias is about reuse and clarity. It has no effect on speed: all types are erased.",
        },
        {
          type: "code",
          title: "Model a song",
          task: [
            "Create a type called `Song` with three properties:",
            { list: ["`title`: a string", "`artist`: a string", "`seconds`: a number"] },
            "Then make a `playlist` of type `Song[]` with **at least two** songs. Finally, print the total length of the playlist in seconds.",
          ],
          starter: `// 1. Create the Song type here\n\n\n// 2. Make a playlist\nconst playlist = [];\n\n// 3. Print the total seconds\n`,
          check: {
            noErrors: true,
            types: [
              { name: "`Song` has `title`, `artist` (strings) and `seconds` (number)", code: `__expect<__Equal<Song, { title: string; artist: string; seconds: number }>>();`, fail: "The Song type should have exactly: title: string, artist: string, seconds: number." },
              { name: "`playlist` is a `Song[]`", code: `__expect<__Equal<typeof playlist, Song[]>>();`, fail: "Write `const playlist: Song[] = [ ... ]`." },
            ],
            tests: [{ name: "playlist has at least two songs", code: `return playlist.length >= 2;` }],
            stdoutRegex: "^\\d+\\s*$",
            stdoutLabel: "Prints the total seconds (a number)",
          },
          hints: ["`type Song = { title: string; artist: string; seconds: number };`", "`const playlist: Song[] = [{ title: \"Essence\", artist: \"Wizkid\", seconds: 248 }, ...]`", "Add them up with a loop, then `console.log(total)`."],
          solution: `type Song = {\n  title: string;\n  artist: string;\n  seconds: number;\n};\n\nconst playlist: Song[] = [\n  { title: "Essence", artist: "Wizkid", seconds: 248 },\n  { title: "Calm Down", artist: "Rema", seconds: 239 },\n];\n\nlet total = 0;\nfor (const song of playlist) {\n  total += song.seconds;\n}\nconsole.log(total);\n`,
          success: "You just did what every app does first: describe the data, then work with it safely.",
        },
        {
          type: "recap",
          points: ["An object type lists each property and its type: `{ name: string; age: number }`.", "Missing, wrong-type and extra properties are all errors.", "`type User = { ... }` gives a shape a name. This is a **type alias**.", "Use the name everywhere: `User`, `User[]`, `(u: User) => ...`."],
          next: "Next: properties that are optional, or must never change.",
        },
      ],
    },

    // ─────────────────────────────────────────── Lesson 3
    {
      id: "l3",
      title: "Optional and readonly",
      blurb: "Properties that might be missing, or must never change.",
      minutes: 10,
      why: [
        "Real data is messy. Not every user has a phone number. Some values, like an id, must never change.",
        "TypeScript can describe both. Then it reminds you to handle the missing case, and stops accidental changes.",
      ],
      youWill: ["Mark a property optional with `?`", "Handle an optional value safely with `??`", "Protect a property with `readonly`", "Nest objects and arrays inside objects"],
      steps: [
        {
          type: "read",
          title: "Optional properties",
          body: [
            "Put a `?` after a property name to make it **optional**. The object may have it, or not.",
            {
              anatomy: {
                code: `type Contact = { name: string; phone?: string };`,
                marks: [{ at: "name: string", label: "required" }, { at: "phone?", label: "? means optional" }, { at: ": string", n: 1, label: "type when it is there" }],
              },
            },
            { code: `const a: Contact = { name: "Ngozi", phone: "0803..." }; // OK\nconst b: Contact = { name: "Musa" };                     // OK too` },
            "If `phone` is missing, its value is `undefined`. So TypeScript gives `phone` the type `string | undefined`: *a string, or undefined*.",
            "This is important. TypeScript will not let you treat `phone` as a sure string:",
            { code: `b.phone.length;          // Error: 'b.phone' is possibly 'undefined'\nb.phone ?? "no phone";   // OK: use a fallback` },
          ],
        },
        {
          type: "read",
          title: "The fallback operator ??",
          body: [
            "`a ?? b` means: *use `a`, but if `a` is `null` or `undefined`, use `b` instead*. It is called the **nullish coalescing** operator. You can just call it *the fallback*.",
            {
              table: {
                cols: ["Expression", "Result", "Why"],
                rows: [["`\"0803\" ?? \"none\"`", "`\"0803\"`", "The left side has a value."], ["`undefined ?? \"none\"`", "`\"none\"`", "The left side is missing."], ["`0 ?? 10`", "`0`", "0 is a real value. `??` only skips null and undefined."], ["`\"\" ?? \"none\"`", "`\"\"`", "An empty string is a real value too."]],
              },
            },
            { warn: "Older code uses `||` for this. But `||` also skips `0` and `\"\"`. That causes bugs: a price of 0 becomes the fallback. Prefer `??`." },
          ],
        },
        {
          type: "widget",
          widget: "shape",
          title: "Optional in action",
          intro: ["`discount` is optional here. Switch it off and on. Then try removing a **required** property."],
          typeDef: `type Product = {\n  name: string;\n  price: number;\n  discount?: number;\n};`,
          typeName: "Product",
          fields: [{ key: "name", values: [`"Kente scarf"`] }, { key: "price", values: [`15000`] }, { key: "discount", values: [`0.1`, `"10%"`] }],
          gate: true,
        },
        {
          type: "read",
          title: "readonly: look, do not touch",
          body: [
            "Put `readonly` before a property to stop anyone from changing it after the object is made.",
            { code: `type Order = {\n  readonly id: string;\n  status: string;\n};\n\nconst o: Order = { id: "ord_93", status: "new" };\no.status = "paid";   // OK\no.id = "ord_94";     // Error: Cannot assign to 'id' because it is a read-only property.` },
            "Use it for values that identify something, like ids, or that come from a server and must not be edited by mistake.",
            { note: "`readonly` is a type-check only. Like all types, it is erased. It protects you while you write code, not at run time." },
            "For arrays, write `readonly string[]`. Then `push`, `pop` and other changes are errors.",
          ],
        },
        {
          type: "read",
          title: "Shapes inside shapes",
          body: [
            "A property can be any type: another object, an array, an array of objects. Real data is built like this.",
            { code: `type Address = { city: string; country: string };\n\ntype Customer = {\n  readonly id: number;\n  name: string;\n  address: Address;          // an object inside\n  tags: string[];            // an array inside\n  orders: { total: number }[]; // a list of objects\n};\n\nconst c: Customer = {\n  id: 1,\n  name: "Efua",\n  address: { city: "Kumasi", country: "Ghana" },\n  tags: ["vip"],\n  orders: [{ total: 4200 }, { total: 980 }],\n};\n\nc.address.city;      // string\nc.orders[0].total;   // number` },
          ],
        },
        {
          type: "predict",
          code: `type Profile = { username: string; bio?: string };\nconst me: Profile = { username: "dami" };\nconsole.log(me.bio.length);`,
          answer: false,
          explain: "`bio` is optional, so it might be `undefined`. You cannot read `.length` of undefined. Fix it with `me.bio?.length` or `(me.bio ?? \"\").length`.",
        },
        {
          type: "mcq",
          prompt: "What does this print?",
          code: `const stock: number | undefined = 0;\nconsole.log(stock ?? 99);`,
          options: ["`0`", "`99`", "`undefined`", "An error"],
          answer: 0,
          explain: "`??` only uses the fallback for `null` or `undefined`. `0` is a real value. (With `||` it would print 99. That is the classic bug.)",
        },
        {
          type: "code",
          title: "A product card label",
          task: [
            "The `Product` type has an optional `discount` (for example `0.2` means 20% off).",
            "Finish `finalPrice`. If there is no discount, use `0`. Use `??`.",
            "Then make `id` a **readonly** property in the type.",
          ],
          starter: `type Product = {\n  id: string;\n  name: string;\n  price: number;\n  discount?: number;\n};\n\nfunction finalPrice(p: Product) {\n  // return the price after the discount\n  return p.price;\n}\n\nconst shoe: Product = { id: "p1", name: "Sneakers", price: 20000, discount: 0.25 };\nconst hat: Product = { id: "p2", name: "Cap", price: 5000 };\n\nconsole.log(finalPrice(shoe), finalPrice(hat));\n`,
          check: {
            noErrors: true,
            codeIncludes: [["??", "Uses the fallback operator `??`"]],
            types: [{ name: "`id` is `readonly`", code: `// @ts-expect-error\nshoe.id = "changed";`, fail: "Changing `shoe.id` should be an error. Add `readonly` before `id` in the type." }],
            tests: [{ name: "finalPrice(shoe) is 15000", code: `return finalPrice(shoe) === 15000;` }, { name: "finalPrice(hat) is 5000", code: `return finalPrice(hat) === 5000;` }],
          },
          hints: ["`const d = p.discount ?? 0;`", "`return p.price * (1 - d);`", "In the type: `readonly id: string;`"],
          solution: `type Product = {\n  readonly id: string;\n  name: string;\n  price: number;\n  discount?: number;\n};\n\nfunction finalPrice(p: Product) {\n  const d = p.discount ?? 0;\n  return p.price * (1 - d);\n}\n\nconst shoe: Product = { id: "p1", name: "Sneakers", price: 20000, discount: 0.25 };\nconst hat: Product = { id: "p2", name: "Cap", price: 5000 };\n\nconsole.log(finalPrice(shoe), finalPrice(hat));\n`,
        },
        {
          type: "recap",
          points: ["`phone?: string` makes a property optional. Its type becomes `string | undefined`.", "TypeScript makes you handle the missing case. `??` gives a fallback for `null`/`undefined`.", "Prefer `??` over `||`. `||` also skips `0` and `\"\"`.", "`readonly` stops changes after creation.", "Objects can contain objects, arrays, and arrays of objects."],
        },
      ],
    },

    // ─────────────────────────────────────────── Lesson 4
    {
      id: "l4",
      title: "Interfaces, and combining shapes",
      blurb: "The other way to name a shape, and how to build bigger shapes from smaller ones.",
      minutes: 9,
      why: [
        "You will see `interface` everywhere in real code and docs. You must read it fluently.",
        "You also need to build big shapes from small ones, without copying properties.",
      ],
      youWill: ["Write an `interface`", "Extend a shape with `extends` or `&`", "Choose between `type` and `interface`"],
      steps: [
        {
          type: "read",
          title: "interface",
          body: [
            "An **interface** is another way to name an object shape. For objects, it does almost the same job as `type`.",
            { compare: { bad: { label: "type alias", code: `type User = {\n  name: string;\n  email: string;\n};` }, good: { label: "interface", code: `interface User {\n  name: string;\n  email: string;\n}` } } },
            "Notice the small differences: `interface` has no `=`, and it is only for object shapes. `type` can name **any** type, for example `type Id = string` or `type Size = \"sm\" | \"lg\"`.",
          ],
        },
        {
          type: "read",
          title: "Build on a shape",
          body: [
            "Often one shape is another shape plus more. An admin is a user, plus permissions. There are two ways to say this.",
            { code: `interface User {\n  name: string;\n  email: string;\n}\n\n// With interface: extends\ninterface Admin extends User {\n  permissions: string[];\n}\n\n// With type: & (intersection) means "both"\ntype Admin2 = User & { permissions: string[] };` },
            "Both `Admin` and `Admin2` need `name`, `email` **and** `permissions`.",
            {
              anatomy: {
                code: `type Admin2 = User & { permissions: string[] };`,
                marks: [{ at: "User", n: 0, label: "everything in User" }, { at: "&", label: "AND" }, { at: "{ permissions: string[] }", label: "these extra properties" }],
              },
            },
          ],
        },
        {
          type: "read",
          title: "type or interface?",
          body: [
            "People argue about this a lot. Here is a simple, safe rule.",
            {
              table: {
                cols: ["Situation", "Use"],
                rows: [["Unions, like `\"sm\" | \"lg\"`", "`type` (interface cannot do this)"], ["A name for a primitive or tuple", "`type`"], ["Object shapes in your app", "Either. Pick one and be consistent."], ["A public library others extend", "`interface` is common"]],
              },
            },
            { tip: "In this course we mostly use `type`, because it works for everything. Many React and Next.js codebases do the same. When a codebase uses `interface`, follow it." },
          ],
        },
        {
          type: "predict",
          code: `interface Animal { name: string }\ninterface Dog extends Animal { breed: string }\n\nconst rex: Dog = { breed: "Boerboel" };`,
          answer: false,
          explain: "`Dog` extends `Animal`, so it also needs `name`. TypeScript says: *Property 'name' is missing*.",
        },
        {
          type: "mcq",
          prompt: "Which of these can **only** be written with `type`?",
          options: [`type Status = "open" | "closed";`, "type Point = { x: number; y: number };", "type User = { name: string };", "All of them can also be an interface"],
          answer: 0,
          explain: "An `interface` describes an object shape. A choice between values (a union) needs `type`.",
        },
        {
          type: "code",
          title: "Extend a shape",
          task: [
            "There is a `BaseItem` type. Create two new types from it, without copying its properties:",
            { list: ["`Course`: a `BaseItem` plus `lessons: number`", "`Ebook`: a `BaseItem` plus `pages: number`"] },
            "Use `&` or `interface ... extends`. Then fix the two objects so they fit.",
          ],
          starter: `type BaseItem = {\n  id: string;\n  title: string;\n  price: number;\n};\n\n// Create Course and Ebook here\n\n\nconst c: Course = { id: "c1", title: "TypeScript", lessons: 24 };\nconst e: Ebook = { id: "e1", title: "Clean Code", price: 9000, pages: 431 };\n\nconsole.log(c.title, e.pages);\n`,
          check: {
            noErrors: true,
            types: [
              { name: "`Course` has BaseItem's properties and `lessons`", code: `__expect<__Equal<{ [K in keyof Course]: Course[K] }, { id: string; title: string; price: number; lessons: number }>>();`, fail: "Course should be BaseItem plus lessons: number." },
              { name: "`Ebook` has BaseItem's properties and `pages`", code: `__expect<__Equal<{ [K in keyof Ebook]: Ebook[K] }, { id: string; title: string; price: number; pages: number }>>();`, fail: "Ebook should be BaseItem plus pages: number." },
            ],
            codeRegex: [["(&|extends)", "Builds on `BaseItem` with `&` or `extends`"]],
          },
          hints: ["`type Course = BaseItem & { lessons: number };`", "The object `c` is missing `price`. Add `price: 15000`."],
          solution: `type BaseItem = {\n  id: string;\n  title: string;\n  price: number;\n};\n\ntype Course = BaseItem & { lessons: number };\ntype Ebook = BaseItem & { pages: number };\n\nconst c: Course = { id: "c1", title: "TypeScript", price: 15000, lessons: 24 };\nconst e: Ebook = { id: "e1", title: "Clean Code", price: 9000, pages: 431 };\n\nconsole.log(c.title, e.pages);\n`,
        },
        {
          type: "review",
          title: "Review: user data",
          intro: ["An assistant wrote this code to send receipts. It compiles with **no errors**. It still has **3 problems**. Flag them."],
          file: "receipts.ts",
          code: `type User = {\n  id: number;\n  name: string;\n  email?: string;\n};\n\nfunction sendReceipt(user: User) {\n  const address = user.email as string;\n  console.log("Sending to " + address.toLowerCase());\n}\n\nconst users: any[] = [{ id: 1, name: "Ada" }];\nusers.push({ id: "2", nmae: "Obi" });`,
          bugs: [
            { line: 8, note: "`as string` *forces* the type. It is a promise to the compiler: *trust me, this is a string*. But `email` is optional. For a user with no email, line 9 crashes. Handle the missing case instead: `if (!user.email) return;`" },
            { line: 12, note: "`any[]` throws away the `User` type. The list should be `User[]`." },
            { line: 13, note: "`id` is a string and `nmae` is a typo. With `User[]`, both would be red. With `any[]`, nothing is checked." },
          ],
          fine: { 2: "A plain `id` is fine. `readonly` would be nice, but it is not a bug.", 4: "Optional email is correct: some users have none.", 9: "This line is only a problem because of line 8." },
          explain: "Zero compiler errors does **not** mean zero bugs. `as` and `any` are places where a human promised something. Check every promise.",
        },
        {
          type: "recap",
          points: ["`interface User { ... }` names an object shape, like `type`.", "`interface B extends A` and `type B = A & { ... }` both build on a shape.", "`&` means *both*: all properties of each side.", "Use `type` for unions. For objects, either is fine. Be consistent."],
          next: "Next: the checkpoint, then build a contact book.",
        },
      ],
    },
  ],

  quiz: [
    { type: "mcq", prompt: "What does `string[]` mean?", options: ["A list where every item is a string", "One string with brackets", "A string or an array", "An array of any values"], answer: 0, explain: "The type of one item, then `[]`." },
    { type: "mcq", prompt: "What is the type of `point`?", code: `let point: [number, number] = [3, 4];`, options: ["A tuple: exactly two numbers", "A list of any number of numbers", "An object with x and y", "A string"], answer: 0, explain: "Tuples have a fixed length and a type per position." },
    { type: "predict", code: `type User = { name: string; age: number };\nconst u: User = { name: "Bisi" };`, answer: false, explain: "`age` is required but missing." },
    { type: "predict", code: `type User = { name: string; nickname?: string };\nconst u: User = { name: "Bisi" };`, answer: true, explain: "`nickname` is optional, so it can be left out." },
    { type: "mcq", prompt: "What does this print?", code: `const qty: number | undefined = 0;\nconsole.log(qty || 5, qty ?? 5);`, options: ["`5 0`", "`0 0`", "`5 5`", "`0 5`"], answer: 0, explain: "`||` skips 0, so it gives 5. `??` keeps 0." },
    { type: "spot", code: `type Car = { readonly plate: string; color: string };\nconst car: Car = { plate: "LAG-123", color: "red" };\ncar.color = "blue";\ncar.plate = "ABJ-999";`, answer: 4, explain: "`plate` is readonly." },
    { type: "mcq", prompt: "What does `A & B` mean for two object types?", options: ["An object with all properties of A and all of B", "An object that is A or B", "Only the properties they share", "It is a syntax error"], answer: 0, explain: "Intersection: both at the same time." },
    { type: "mcq", prompt: "Which can only be a `type`, not an `interface`?", options: [`"small" | "large"`, "`{ id: number }`", "`{ name: string; email: string }`", "An object that extends another"], answer: 0, explain: "Unions need `type`." },
  ],

  build: {
    title: "Contact Book",
    tagline: "Model contacts with types, store them in a list, and search them safely.",
    why: "Every app has a list of people or things: contacts, users, products. This build is that pattern in miniature: a typed shape, a typed list, and functions that work on it.",
    file: "contacts.ts",
    brief: ["You will build the data layer of a contact book.", { list: ["A `Contact` type with optional and readonly parts", "A typed list of contacts", "Search and summary functions"] }],
    starter: `// Contact Book\n\n// Milestone 1: the Contact type\n\n\n// Milestone 2: the contacts list\n\n\n// Milestone 3: findByName\n\n\n// Milestone 4: summary\n\n`,
    milestones: [
      {
        title: "The Contact type",
        task: ["Create a type `Contact` with:", { list: ["`readonly id: number`", "`name: string`", "`email: string`", "`phone`: an **optional** string", "`favorite: boolean`"] }],
        check: {
          noErrors: true,
          types: [
            { name: "`Contact` has the right properties", code: `__expect<__Equal<{ [K in keyof Contact]: Contact[K] }, { readonly id: number; name: string; email: string; phone?: string; favorite: boolean }>>();`, fail: "Check each property, the `?` on phone and `readonly` on id." },
          ],
        },
        hints: ["`type Contact = { readonly id: number; name: string; email: string; phone?: string; favorite: boolean };`"],
      },
      {
        title: "A list of contacts",
        task: ["Make a `const contacts: Contact[]` with **at least three** contacts. At least one must have no phone, and at least one must be a favorite."],
        check: {
          noErrors: true,
          types: [{ name: "`contacts` is a `Contact[]`", code: `__expect<__Equal<typeof contacts, Contact[]>>();` }],
          tests: [
            { name: "has at least 3 contacts", code: `return contacts.length >= 3;` },
            { name: "at least one has no phone", code: `return contacts.some((c) => c.phone === undefined);` },
            { name: "at least one is a favorite", code: `return contacts.some((c) => c.favorite);` },
          ],
        },
      },
      {
        title: "findByName",
        task: ["Write `findByName(list: Contact[], query: string)`. It returns a **new array** of contacts whose name includes the query, ignoring upper/lower case.", { tip: "`a.toLowerCase().includes(b.toLowerCase())` checks text ignoring case." }],
        check: {
          noErrors: true,
          types: [{ name: "`findByName` takes (Contact[], string)", code: `__expect<__Equal<Parameters<typeof findByName>, [Contact[], string]>>();` }],
          tests: [
            { name: "finds matches, ignoring case", code: `const r = findByName([{ id: 1, name: "Amaka Obi", email: "a@x.io", favorite: false }, { id: 2, name: "Tobi", email: "t@x.io", favorite: true }], "OBI"); return r.length === 2;` },
            { name: "returns [] when nothing matches", code: `return findByName(contacts, "zzzzzz").length === 0;` },
          ],
        },
        hints: ["Make `const result: Contact[] = [];` and loop over `list`.", "Push a contact when `c.name.toLowerCase().includes(query.toLowerCase())`."],
      },
      {
        title: "Print a summary",
        task: ["Print one line per contact like this, using `??` for the missing phone:", { terminal: "★ Amaka Obi <amaka@mail.com> 0803-111-2222\n  Tobi <tobi@mail.com> no phone" }, "Use `★ ` for favorites and two spaces for the others."],
        check: { noErrors: true, codeIncludes: [["??", "Uses `??` for the phone"]], stdoutIncludes: ["no phone"], stdoutRegex: "^★ .+<.+@.+>", stdoutLabel: "Favorites start with `★ ` and show the email in `< >`" },
        hints: ["`` console.log(`${c.favorite ? \"★ \" : \"  \"}${c.name} <${c.email}> ${c.phone ?? \"no phone\"}`) ``"],
      },
    ],
    stretch: ["Write `toggleFavorite(list, id)` that returns a new list (do not change the old one).", "Try `contacts[0].id = 5` and read the error.", "Add a nested `address?: { city: string }` and print the city with `?.`."],
    solution: `type Contact = {\n  readonly id: number;\n  name: string;\n  email: string;\n  phone?: string;\n  favorite: boolean;\n};\n\nconst contacts: Contact[] = [\n  { id: 1, name: "Amaka Obi", email: "amaka@mail.com", phone: "0803-111-2222", favorite: true },\n  { id: 2, name: "Tobi", email: "tobi@mail.com", favorite: false },\n  { id: 3, name: "Yaw Mensah", email: "yaw@mail.com", phone: "024-555-0101", favorite: false },\n];\n\nfunction findByName(list: Contact[], query: string) {\n  const result: Contact[] = [];\n  for (const c of list) {\n    if (c.name.toLowerCase().includes(query.toLowerCase())) result.push(c);\n  }\n  return result;\n}\n\nfor (const c of contacts) {\n  console.log(\`\${c.favorite ? "★ " : "  "}\${c.name} <\${c.email}> \${c.phone ?? "no phone"}\`);\n}\n`,
  },
};
