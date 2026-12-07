// Part 1 project: Budget Tracker Core
PROJECTS.p1 = {
  partTitle: "Part 1 · Foundations",
  title: "Budget Tracker Core",
  tagline: "Build the typed heart of a real money app: the data model, the rules, and the report. Everything from Part 1, in one file.",
  why: "This is how real features start. Before any button or screen, someone designs the data and the logic, and types make that design precise. In Track 02 you can put a React UI on top of exactly this code.",
  file: "budget.ts",
  brief: [
    "You are building the core of a personal budget app. It stores transactions (money in and money out) and answers questions about them.",
    { list: ["**Module 1**: types and inference", "**Module 2**: object types, optional and readonly", "**Module 3**: typed functions and callbacks", "**Module 4**: unions, narrowing and a result type"] },
    "Each milestone is checked by the real compiler and by hidden tests. Read each check name: it tells you exactly what is expected.",
    { tip: "Do not delete earlier milestones. Each one builds on the last." },
  ],
  starter: `// Budget Tracker Core
// ─────────────────────────────────────────────
// Milestone 1: the data model (Category, Transaction)


// Milestone 2: a starting list of transactions


// Milestone 3: addTransaction with a Result type


// Milestone 4: balance and spentOn


// Milestone 5: biggestExpense and the report

`,
  milestones: [
    {
      title: "The data model",
      task: [
        "Create these types:",
        { code: `Category    "food" | "transport" | "rent" | "salary" | "other"\n\nTransaction\n  readonly id   number\n  kind          "income" | "expense"\n  amount        number   (always positive)\n  category      Category\n  date          string   (like "2026-11-20")\n  note?         string   (optional)`, label: "spec" },
      ],
      check: {
        noErrors: true,
        types: [
          { name: "`Category` is the 5 categories", code: `__expect<__Equal<Category, "food" | "transport" | "rent" | "salary" | "other">>();` },
          { name: "`Transaction` matches the spec", code: `__expect<__Equal<{ [K in keyof Transaction]: Transaction[K] }, { readonly id: number; kind: "income" | "expense"; amount: number; category: Category; date: string; note?: string }>>();`, fail: "Compare each property with the spec: readonly id, the kind union, optional note." },
        ],
      },
      hints: ["`type Category = \"food\" | \"transport\" | \"rent\" | \"salary\" | \"other\";`", "`type Transaction = { readonly id: number; kind: \"income\" | \"expense\"; ... note?: string };`"],
    },
    {
      title: "Starting data",
      task: ["Make `const transactions: Transaction[]` with **at least 4** items: one `salary` income, and at least three expenses in different categories. One of them must have a `note`."],
      check: {
        noErrors: true,
        types: [{ name: "`transactions` is `Transaction[]`", code: `__expect<__Equal<typeof transactions, Transaction[]>>();` }],
        tests: [
          { name: "at least 4 transactions", code: `return transactions.length >= 4;` },
          { name: "has a salary income", code: `return transactions.some((t) => t.kind === "income" && t.category === "salary");` },
          { name: "at least 3 expenses", code: `return transactions.filter((t) => t.kind === "expense").length >= 3;` },
          { name: "one has a note", code: `return transactions.some((t) => typeof t.note === "string");` },
        ],
      },
    },
    {
      title: "Add with a Result",
      task: [
        "Adding a transaction can fail. Instead of throwing errors, return a **result** that says what happened. Create:",
        { code: `type Result =\n  | { ok: true; value: Transaction[] }\n  | { ok: false; error: string };`, label: "type" },
        "Write `addTransaction(list: Transaction[], tx: Transaction): Result`:",
        { list: ["If `tx.amount` is 0 or less: `{ ok: false, error: \"Amount must be positive\" }`", "If an item with the same `id` exists: `{ ok: false, error: \"Duplicate id\" }`", "Otherwise: `{ ok: true, value: [...list, tx] }` (a **new** array)"] },
        { why: "This is a discriminated union on `ok`. Callers must check `ok` before they can touch `value`. Errors can no longer be ignored by accident." },
      ],
      check: {
        noErrors: true,
        types: [{ name: "`addTransaction` returns `Result`", code: `__expect<__Equal<ReturnType<typeof addTransaction>, Result>>();` }, { name: "callers must narrow before using `value`", code: `const peek = (r: Result) => {\n  // @ts-expect-error\n  return r.value;\n};` }],
        tests: [
          { name: "rejects amount 0", code: `const r = addTransaction([], { id: 1, kind: "expense", amount: 0, category: "food", date: "2026-01-01" }); return !r.ok && r.error === "Amount must be positive";` },
          { name: "rejects a duplicate id", code: `const t = { id: 9, kind: "expense", amount: 5, category: "food", date: "d" }; const r = addTransaction([t], { ...t }); return !r.ok && r.error === "Duplicate id";` },
          { name: "returns a new list", code: `const list = []; const r = addTransaction(list, { id: 1, kind: "income", amount: 5, category: "salary", date: "d" }); return r.ok && r.value.length === 1 && list.length === 0;` },
        ],
      },
      hints: ["`if (tx.amount <= 0) return { ok: false, error: \"Amount must be positive\" };`", "`if (list.some((t) => t.id === tx.id)) return { ok: false, error: \"Duplicate id\" };`", "`return { ok: true, value: [...list, tx] };`"],
    },
    {
      title: "balance and spentOn",
      task: [
        "Write two functions with `reduce` or `filter`:",
        { list: ["`balance(list: Transaction[]): number`: total income minus total expenses", "`spentOn(list: Transaction[], category: Category): number`: total **expenses** in one category"] },
      ],
      check: {
        noErrors: true,
        tests: [
          { name: "balance: 1000 in, 300 out → 700", code: `return balance([{ id: 1, kind: "income", amount: 1000, category: "salary", date: "d" }, { id: 2, kind: "expense", amount: 300, category: "food", date: "d" }]) === 700;` },
          { name: "balance([]) is 0", code: `return balance([]) === 0;` },
          { name: "spentOn counts only expenses in that category", code: `const l = [{ id: 1, kind: "expense", amount: 40, category: "food", date: "d" }, { id: 2, kind: "expense", amount: 60, category: "food", date: "d" }, { id: 3, kind: "expense", amount: 99, category: "rent", date: "d" }, { id: 4, kind: "income", amount: 500, category: "food", date: "d" }]; return spentOn(l, "food") === 100;` },
        ],
        types: [{ name: "`spentOn` only accepts real categories", code: `// @ts-expect-error\nspentOn([], "pizza");` }],
      },
      hints: ["`list.reduce((sum, t) => sum + (t.kind === \"income\" ? t.amount : -t.amount), 0)`", "`list.filter((t) => t.kind === \"expense\" && t.category === category).reduce((s, t) => s + t.amount, 0)`"],
    },
    {
      title: "The report",
      task: [
        "Write `biggestExpense(list: Transaction[]): Transaction | undefined`. Return `undefined` when there are no expenses.",
        "Then print a report for your `transactions`, in this format (your numbers will differ):",
        { terminal: "Balance: 412000\nFood: 23000\nBiggest expense: rent 150000 (November rent)" },
        "Use `??` to print `(no note)` when the biggest expense has no note. Handle the `undefined` case: if there are no expenses, print `Biggest expense: none`.",
      ],
      check: {
        noErrors: true,
        types: [{ name: "`biggestExpense` may return `undefined`", code: `__expect<__Equal<ReturnType<typeof biggestExpense>, Transaction | undefined>>();` }],
        tests: [
          { name: "finds the biggest expense", code: `const b = biggestExpense([{ id: 1, kind: "expense", amount: 5, category: "food", date: "d" }, { id: 2, kind: "expense", amount: 50, category: "rent", date: "d" }, { id: 3, kind: "income", amount: 500, category: "salary", date: "d" }]); return b !== undefined && b.id === 2;` },
          { name: "returns undefined with no expenses", code: `return biggestExpense([{ id: 3, kind: "income", amount: 500, category: "salary", date: "d" }]) === undefined;` },
        ],
        stdoutRegex: "^Balance: -?\\d+[\\s\\S]*^Food: \\d+[\\s\\S]*^Biggest expense: ",
        stdoutLabel: "Prints Balance, Food and Biggest expense lines",
        codeIncludes: [["??", "Uses `??` for the missing note"]],
      },
      hints: ["`let best: Transaction | undefined;` then loop over expenses and keep the larger one.", "`` console.log(`Biggest expense: ${b.category} ${b.amount} (${b.note ?? \"(no note)\"})`) `` inside `if (b)`."],
    },
  ],
  stretch: [
    "Add a `\"refund\"` kind. Which functions does the compiler make you update?",
    "Write `byMonth(list, \"2026-11\")` using `date.startsWith`.",
    "Write `summary(list)` that returns an object with a total per category. (You will learn `Record` in Part 2 to type this perfectly.)",
  ],
  solution: `// Budget Tracker Core
type Category = "food" | "transport" | "rent" | "salary" | "other";

type Transaction = {
  readonly id: number;
  kind: "income" | "expense";
  amount: number;
  category: Category;
  date: string;
  note?: string;
};

const transactions: Transaction[] = [
  { id: 1, kind: "income", amount: 600000, category: "salary", date: "2026-11-01" },
  { id: 2, kind: "expense", amount: 150000, category: "rent", date: "2026-11-02", note: "November rent" },
  { id: 3, kind: "expense", amount: 23000, category: "food", date: "2026-11-05" },
  { id: 4, kind: "expense", amount: 15000, category: "transport", date: "2026-11-06" },
];

type Result =
  | { ok: true; value: Transaction[] }
  | { ok: false; error: string };

function addTransaction(list: Transaction[], tx: Transaction): Result {
  if (tx.amount <= 0) return { ok: false, error: "Amount must be positive" };
  if (list.some((t) => t.id === tx.id)) return { ok: false, error: "Duplicate id" };
  return { ok: true, value: [...list, tx] };
}

function balance(list: Transaction[]): number {
  return list.reduce((sum, t) => sum + (t.kind === "income" ? t.amount : -t.amount), 0);
}

function spentOn(list: Transaction[], category: Category): number {
  return list
    .filter((t) => t.kind === "expense" && t.category === category)
    .reduce((sum, t) => sum + t.amount, 0);
}

function biggestExpense(list: Transaction[]): Transaction | undefined {
  let best: Transaction | undefined;
  for (const t of list) {
    if (t.kind !== "expense") continue;
    if (!best || t.amount > best.amount) best = t;
  }
  return best;
}

console.log(\`Balance: \${balance(transactions)}\`);
console.log(\`Food: \${spentOn(transactions, "food")}\`);
const big = biggestExpense(transactions);
if (big) {
  console.log(\`Biggest expense: \${big.category} \${big.amount} (\${big.note ?? "(no note)"})\`);
} else {
  console.log("Biggest expense: none");
}
`,
};
