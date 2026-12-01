<!-- Copied from the course doc. The doc is the source; re-export if it changes. -->

# Week 1: JavaScript and TypeScript core

Goal: read and write modern JavaScript and TypeScript without help.

**Before Monday.** Make a folder `course/week-1`. You need Node installed and your editor. Each day gets its own file. If you are stuck for more than 20 minutes, ask Claude to explain the idea, not to write the code.

**Lesson kinds this week.** Monday to Friday: Understand. You write everything by hand once. Documentation is always allowed.

## Monday: closures

**The idea.** A function remembers the variables that existed where it was created, even after the outer code has finished running. That memory is called a closure. React's `useState` and every event handler you write depend on it.

**Read first (15 min).** [Variable scope, closure](https://javascript.info/closure) on javascript.info. Skip the tasks at the end.

**Setup.** Create `monday.js`. Run it with `node monday.js`. Use `console.log` to see results.

**Task 1: a counter (15 min).** Write a function `createCounter()` that returns another function. Each time you call the returned function, it gives the next number, starting at 1. Two counters must not share their count. Your code is correct when this works:

```js
const a = createCounter();
console.log(a()); // 1
console.log(a()); // 2

const b = createCounter();
console.log(b()); // 1
```

**Task 2: run only once (15 min).** Write `once(fn)`. It takes a function and returns a new one. The first call runs `fn` and returns its result. Every later call does not run `fn` again and returns that first result.

```js
const init = once(() => {
  console.log("running");
  return 42;
});
console.log(init()); // logs "running", then 42
console.log(init()); // logs only 42
```

**Task 3: remember results (15 min).** Write `memoize(fn)`. It returns a function that saves each result, so the same input is never computed twice. One argument is enough.

```js
const square = (n) => {
  console.log("computing");
  return n * n;
};
const fast = memoize(square);
console.log(fast(4)); // logs "computing", then 16
console.log(fast(4)); // logs only 16
console.log(fast(5)); // logs "computing", then 25
```

**Check yourself.** Write one or two sentences for each in `notes.md`:

- Where does the counter's number live?
- Why does `b` not see the count of `a`?
- What breaks if you move the count variable outside `createCounter`?

* [ ] Monday done

## Tuesday: asynchronous code

**The idea.** Some work takes time: a network request, a timer. JavaScript does not wait for it. It gives you a promise, an object that will hold the result later. `async` and `await` let you write that waiting in a readable way.

**Read first (20 min).** [Promise basics](https://javascript.info/promise-basics) and [Async/await](https://javascript.info/async-await).

**Setup.** Create `tuesday.mjs`. The `.mjs` ending lets you use `await` at the top of the file.

**Warm-up: predict the order (5 min).** Write down the order of the four letters before you run this. If you were wrong, read [Event loop](https://javascript.info/event-loop) until you can say why.

```js
console.log("A");
setTimeout(() => console.log("B"), 0);
Promise.resolve().then(() => console.log("C"));
console.log("D");
```

**Task 1: sleep (10 min).** Write `sleep(ms)` that returns a promise which finishes after `ms` milliseconds.

```js
console.log("start");
await sleep(1000);
console.log("one second later");
```

**Task 2: retry (25 min).** Write `retry(fn, attempts)`. It calls the async function `fn`. If `fn` throws, it tries again, up to `attempts` times. It returns the first successful result. If every attempt fails, it throws the last error.

```js
let calls = 0;
const flaky = async () => {
  calls++;
  if (calls < 3) throw new Error("failed");
  return "ok";
};
console.log(await retry(flaky, 5)); // "ok"
console.log(calls); // 3
```

**Extra, if you have time.** Make `retry` wait between attempts using your `sleep`: 100 ms, then 200 ms, then 400 ms.

**Check yourself.** In `notes.md`: what is the difference between a function that returns a value and one that returns a promise? What happens if you forget `await`?

- [ ] Tuesday done

## Wednesday: arrays, objects, and your first tests

**The idea.** Most frontend code reshapes lists of data. Today you also start writing tests: small pieces of code that check your code automatically, so you stop relying on `console.log`.

**Read first (15 min).** The `map`, `filter` and `reduce` parts of [Array methods](https://javascript.info/array-methods).

**Setup (10 min).** In the folder run `npm init -y` and `npm install -D vitest`. In `package.json` add `"type": "module"` and set the test script to `"test": "vitest"`. Create `wednesday.js` and `wednesday.test.js`. Run `npm test`. It reruns each time you save.

**Task 1: group items (15 min).** Write and export `groupBy(items, getKey)`. It returns an object where each key holds the items that produced that key. This test is given. Copy it into the test file and make it pass:

```js
import { expect, test } from "vitest";
import { groupBy } from "./wednesday.js";

test("groups people by city", () => {
  const people = [
    { name: "Ana", city: "Prague" },
    { name: "Ben", city: "Brno" },
    { name: "Eva", city: "Prague" },
  ];
  expect(groupBy(people, (p) => p.city)).toEqual({
    Prague: [
      { name: "Ana", city: "Prague" },
      { name: "Eva", city: "Prague" },
    ],
    Brno: [{ name: "Ben", city: "Brno" }],
  });
});
```

**Task 2: remove duplicates (10 min).** Write `uniqueBy(items, getKey)`. It keeps only the first item for each key. Using the same people, `uniqueBy(people, (p) => p.city)` returns Ana and Ben. This time write the test yourself first, then the function.

**Task 3: compare deeply (15 min).** Write `deepEqual(a, b)`. It returns `true` when two values are the same all the way down, including nested objects and arrays. Write tests for these cases:

```js
deepEqual(1, 1); // true
deepEqual({ a: [1, 2] }, { a: [1, 2] }); // true
deepEqual({ a: 1 }, { a: 1, b: 2 }); // false
deepEqual([1, 2], [2, 1]); // false
```

**Rule for all three.** Do not change the arrays or objects you are given. Return new ones.

- [ ] Wednesday done

## Thursday: TypeScript basics

**The idea.** TypeScript is JavaScript plus a description of what shape each value has. The editor then tells you about mistakes before you run anything. The most useful pattern for apps is the discriminated union: one type that can be in several named states.

**Read first (20 min).** [Everyday Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html) and [Narrowing](https://www.typescriptlang.org/docs/handbook/2/narrowing.html) in the TypeScript Handbook.

**Setup (5 min).** Run `npm install -D typescript` and `npx tsc --init`. Check that `"strict": true` is in `tsconfig.json`. Create `thursday.ts`. Check your types with `npx tsc --noEmit`. No output means no errors.

**Task 1: add types to old code (15 min).** Copy `createCounter` and `sleep` into `thursday.ts`. Add types to every parameter and return value until `npx tsc --noEmit` passes.

**Task 2: model real states (25 min).** This type describes a review status, the kind of state your app will be full of:

```ts
type Review =
  | { status: "pending" }
  | { status: "changes_requested"; comment: string }
  | { status: "approved"; approvedAt: Date };
```

Write `describeReview(review: Review): string`. Use a `switch` on `review.status`. It returns a sentence for each state, for example "Changes requested: make the logo bigger". Notice that `review.comment` is only available inside the `changes_requested` case.

Then add a fourth state, `{ status: "rejected"; reason: string }`, to the type. Make the compiler show you an error in `describeReview` until you handle it. Search the Narrowing page for "exhaustiveness checking" to see how.

**Rule.** The word `any` does not appear in your file.

**Check yourself.** In `notes.md`: why is this union safer than an object with `status: string` and an optional `comment`?

- [ ] Thursday done

## Friday: generics

**The idea.** A generic is a type with a blank to fill in. `groupBy` should work for people, projects or anything else, and still know what it returns. Generics let you say "whatever type goes in, the same type comes out".

**Read first (20 min).** [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html), up to "Generic Constraints". Skim [Utility Types](https://www.typescriptlang.org/docs/handbook/utility-types.html) for `Partial`, `Pick`, `Omit` and `Record`.

**Setup.** Create `friday.ts` and `friday.test.ts`. Vitest runs TypeScript files without extra setup.

**Task 1: a generic groupBy (15 min).** Copy `groupBy` from Wednesday into `friday.ts`. Add types so it works for any kind of item, not only people, and still knows what it returns. Define a `Person` type and call the function as below. It is correct when hovering over `byCity` in your editor shows `Record<string, Person[]>`, not `any`.

```ts
const byCity = groupBy(people, (p) => p.city);
```

**Task 2: a result that cannot be ignored (20 min).** Write this type, then write `safeJsonParse(text: string): Result<unknown>`. It never throws. On bad input it returns the error branch.

```ts
type Result<T, E = Error> =
  | { ok: true; value: T }
  | { ok: false; error: E };

safeJsonParse('{"a":1}'); // { ok: true, value: { a: 1 } }
safeJsonParse("oops"); // { ok: false, error: SyntaxError }
```

**Task 3: debounce (15 min).** Write `debounce(fn, ms)`. It returns a function that waits until `ms` milliseconds have passed since the last call, and only then runs `fn`. Call it five times quickly and `fn` runs once. You will use this for search inputs.

- [ ] Friday done

## Saturday: start the app (2 to 3 hours, no AI)

**Part 1: the spec (40 min).** Create `SPEC.md` with three headings:

- **Who uses it.** Three roles, for example owner, member, and a read-only accountant. One sentence each.
- **What they can do.** Six sentences in the form "A member can log time on a project" or "An owner can set the split for a project".
- **Not in version 1.** Invoice generation, import from your accounting tool, real tax calculation, forecasting, and anything else you are tempted by.

**Part 2: threat model (20 min).** Create `SECURITY.md`. Answer in a few lines each: What sensitive data will this app hold? Who must never see what? What is the worst thing that could happen, and how would you find out that it had?

**Part 3: the data model (30 min).** On paper, draw one box each for Person, Rate, Client, Project, Time entry, Expense and Split rule. Inside each box list its fields. Draw a line where one thing belongs to another, and label it "one" or "many". Mark one open question on the drawing: what happens when someone's rate changes in the middle of a project? Do not solve it yet. Being wrong here is fine. You will redo it in week 5.

**Part 4: scaffold and deploy (60 min).** Follow the official [Next.js installation guide](https://nextjs.org/docs/app/getting-started/installation). Choose TypeScript, Tailwind and the App Router. Push the project to GitHub and deploy it on Vercel.

**Finished when** a public URL shows the default Next.js page.

- [ ] Saturday done

## Sunday: design and review (1 to 2 hours)

**Part 1: sitemap (45 min).** In Figma, list every screen the app needs, once for each role. Draw the main navigation for each. Boxes and labels only, no visual design.

**Part 2: teardown (30 min).** Pick one app you use every day. Write three things about how its navigation works that you will copy, and one that you will avoid.

**Part 3: start the split conversation (5 min).** Message your cofounders: you want to agree on a default surplus split and on which kinds of shares exist. You need a first answer by week 5.

**Part 4: weekly review (10 min).** In `notes.md`, five lines: what I built, what I understood for the first time, what I still cannot explain, one bug and its real cause, the biggest risk for next week.

- [ ] Sunday done

Done when: you can explain a closure, the event loop and a discriminated union to a colleague without notes.
