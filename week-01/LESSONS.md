<!-- Copied from the course doc. The doc is the source; re-export if it changes. -->

# Week 1: JavaScript and TypeScript core

Goal: read and write modern JavaScript and TypeScript without help.

**Before Monday.** Make a folder `course/week-1`. You need Node installed and your editor. Each day gets its own file. If you are stuck for more than 20 minutes, ask Claude to explain the idea, not to write the code.

**Lesson kinds this week.** Monday to Friday: Understand. You write everything by hand once. Documentation is always allowed.

## Monday: closures

**The idea.** A function remembers the variables that existed where it was created, even after the outer code has finished running. That memory is called a closure. React's `useState` and every event handler you write depend on it.

**Where you will use this.** Every React hook and event handler is a closure, and most "my state is out of date" bugs are closure bugs. `once` is how you stop a submit or payment action from running twice on a double click. `memoize` is the idea behind `useMemo` and server caching; in the finance tool it avoids recalculating a project's cost on every render.

**Read only these parts (10 min).** In [Variable scope, closure](https://javascript.info/closure) on javascript.info: "Nested functions" and "Lexical Environment", steps 1 to 4. Stop before "Garbage collection". Skip the tasks at the end.

**Setup.** Create `monday.js`. Run it with `node monday.js`. Use `console.log` to see results.

**Two kinds of call.** In every task today you write a function that returns another function. Calling the outer one is setup, and you do it once. Calling the returned one is the actual use, and you do it many times. Each task says which call it means.

**Core task 1: a counter (15 min).**

- **What you are doing.** Writing `createCounter`. Calling `createCounter()` gives you a counter function. Each time you call that counter function, it returns the next number.
- **What goes in and what comes out.**

| Code | Result |
| --- | --- |
| `const a = createCounter()` | `a` is now a function |
| `a()` | `1` |
| `a()` | `2` |
| `const b = createCounter()` and then `b()` | `1`, because `b` is a separate counter |

- **Steps.**
  1. Write `createCounter` with no parameters.
  2. Inside it, create a variable that holds the count.
  3. Return a function that increases the count and returns it.
  4. Run the four lines from the table and log the results.
- **Done when** the output is 1, 2, 1.

**Core task 2: run only once (15 min).**

- **What you are doing.** Writing `once(fn)`. Calling `once(fn)` gives you back a new function. Call that the wrapper.
  - The first time the wrapper is called, it calls `fn` and returns what `fn` returned.
  - Every time the wrapper is called after that, it does not call `fn`. It returns the same value as the first time.
- **What it looks like in use.** Here `init` is the wrapper.

```js
const init = once(() => {
  console.log("running");
  return 42;
});
console.log(init()); // logs "running", then 42
console.log(init()); // logs only 42
```

- **Steps.**
  1. Write `once` with one parameter, `fn`.
  2. Decide what the wrapper has to remember between its first call and its later calls. There are two things. Create a variable for each.
  3. Return the wrapper.
  4. Run the example above.
- **Done when** "running" appears exactly once in the output and 42 appears twice.

**Extra, only if you have time: remember results.** Write `memoize(fn)`. Calling `memoize(fn)` gives you back a wrapper that takes one argument. The first time the wrapper gets a particular argument, it calls `fn` with it, saves the result and returns it. When it gets the same argument again, it returns the saved result without calling `fn`.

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

* [x] Monday done

## Tuesday: asynchronous code

**The idea.** Some work takes time: a network request, a timer. JavaScript does not wait for it. It gives you a promise, an object that will hold the result later. `async` and `await` let you write that waiting in a readable way.

**Where you will use this.** Every database query, API call, file upload and email in the finance tool is a promise. `sleep` shows up in tests and in fake slow servers. `retry` is what you wrap around unreliable network calls, such as sending a reminder email. Knowing the order things run in explains why the interface updates when it does.

**Read only these parts (15 min).** In [Promise basics](https://javascript.info/promise-basics): from the start up to and including "Consumers: then, catch". In [Async/await](https://javascript.info/async-await): "Async functions", "Await" and "Error handling". Read [Event loop](https://javascript.info/event-loop) only if the warm-up surprises you.

**Setup.** Create `tuesday.mjs`. The `.mjs` ending lets you use `await` at the top of the file.

**Warm-up: predict the order (5 min).** Write down the order of the four letters before you run this.

```js
console.log("A");
setTimeout(() => console.log("B"), 0);
Promise.resolve().then(() => console.log("C"));
console.log("D");
```

**Core task 1: sleep (10 min).**

- **What you are doing.** Writing `sleep(ms)`, a function that returns a promise which finishes after `ms` milliseconds. It lets you pause inside async code.
- **What it looks like in use.**

```js
console.log("start");
await sleep(1000);
console.log("one second later");
```

- **Steps.**
  1. Write `sleep` so it creates and returns a new promise.
  2. Inside the promise, start a timer for `ms` milliseconds.
  3. When the timer fires, mark the promise as finished.
  4. Run the example.
- **Done when** "one second later" appears about one second after "start".

**Core task 2: retry (25 min).**

- **What you are doing.** Writing `retry(fn, attempts)`. It runs an async function that might fail, and tries again when it does.
- **How it should behave.**

| Situation | What `retry` does |
| --- | --- |
| `fn` succeeds the first time | Returns its result. `fn` was called once. |
| `fn` fails twice, then succeeds, with `attempts` set to 5 | Returns the result. `fn` was called 3 times. |
| `fn` fails every time, with `attempts` set to 3 | `fn` was called 3 times. `retry` throws the last error. |

- **Given.** A function that fails twice and then works, to test with.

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

- **Steps.**
  1. Write `retry` as an async function with two parameters, `fn` and `attempts`.
  2. Call `fn` and wait for it.
  3. If it worked, return its result straight away.
  4. If it threw and there are attempts left, try again.
  5. If no attempts are left, throw the error you caught last.
- **Done when** the example prints "ok" and 3, and a function that always fails, with `attempts` set to 3, is called exactly 3 times before `retry` throws.

**Extra, only if you have time.** Make `retry` wait between attempts using your `sleep`: 100 ms, then 200 ms, then 400 ms.

**Check yourself.** In `notes.md`: what is the difference between a function that returns a value and one that returns a promise? What happens if you forget `await`?

- [ ] Tuesday done

## Wednesday: arrays, objects, and your first tests

**The idea.** Most frontend code reshapes lists of data. Today you also start writing tests: small pieces of code that check your code automatically, so you stop relying on `console.log`.

**Where you will use this.** `groupBy` is most of a dashboard: time entries grouped by person, by project or by month. `uniqueBy` gives you the list of people who worked on a project. `deepEqual` is what test libraries do when they compare results. Tests are how you will prove the surplus split is calculated correctly in week 7, where a wrong number means paying someone the wrong amount.

**Read only these parts (10 min).** In [Array methods](https://javascript.info/array-methods): the "map", "filter" and "reduce/reduceRight" sections. Skip the rest of the page.

**Setup (10 min).** In the folder run `npm init -y` and `npm install -D vitest`. In `package.json` add `"type": "module"` and set the test script to `"test": "vitest"`. Create `wednesday.js` and `wednesday.test.js`. Run `npm test`. It reruns each time you save.

**Rule for today.** Do not change the arrays or objects you are given. Return new ones.

**Core task 1: group items (20 min).**

- **What you are doing.** Writing `groupBy(items, getKey)`. It sorts items into buckets. For each item it calls `getKey(item)` to get the name of the bucket. It returns an object where each key is a bucket name and each value is the array of items in that bucket.
- **Given.** This test. Copy it into `wednesday.test.js`. It shows exactly what goes in and what should come out.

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

- **Steps.**
  1. In `wednesday.js`, write and export `groupBy` with two parameters.
  2. Start with an empty result object.
  3. For each item, work out its key by calling `getKey`.
  4. Add the item to the array stored under that key. If there is no array there yet, create one.
  5. Return the result object.
- **Done when** the given test passes.

**Core task 2: remove duplicates, test first (15 min).**

- **What you are doing.** Writing `uniqueBy(items, getKey)`. It returns a new array that keeps only the first item for each key. This time you write the test before the function.
- **What goes in and what comes out.** With the same three people and the key `(p) => p.city`, the result is Ana and Ben. Eva is dropped because Prague was already seen.
- **Steps.**
  1. Write a test that calls `uniqueBy` with the three people and expects Ana and Ben.
  2. Run it and watch it fail, because the function does not exist yet.
  3. Write `uniqueBy`. Go through the items in order and keep an item only if its key has not appeared before.
  4. Run the test again.
- **Done when** your test passes, and the original `people` array still has three entries after the call.

**Extra, only if you have time: compare deeply.** Write `deepEqual(a, b)`. It returns `true` when two values are the same all the way down, including nested objects and arrays. Write tests for these cases:

```js
deepEqual(1, 1); // true
deepEqual({ a: [1, 2] }, { a: [1, 2] }); // true
deepEqual({ a: 1 }, { a: 1, b: 2 }); // false
deepEqual([1, 2], [2, 1]); // false
```

**Check yourself.** In `notes.md`: in task 2, what did the failing test tell you before you had written any code? Why is "return a new array" safer than changing the one you were given?

- [ ] Wednesday done

## Thursday: TypeScript basics

**The idea.** TypeScript is JavaScript plus a description of what shape each value has. The editor then tells you about mistakes before you run anything. The most useful pattern for apps is the discriminated union: one type that can be in several named states.

**Where you will use this.** Every status in the finance tool is a discriminated union: a project that is open or closed, an invitation that is pending, used or expired, a request that is loading, failed or done. The compiler then forces every screen to handle every state, which is how forgotten error and empty states get caught. When a job listing says "strong TypeScript", this pattern is a large part of what it means.

**Read only these parts (10 min).** In [Everyday Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html): Functions, Object Types, Union Types, Type Aliases, Literal Types. In [Narrowing](https://www.typescriptlang.org/docs/handbook/2/narrowing.html): Discriminated unions. Skip everything else on both pages for now.

**Setup (5 min).** Run `npm install -D typescript` and `npx tsc --init`. Check that `"strict": true` is in `tsconfig.json`. Create `thursday.ts`. Check your types with `npx tsc --noEmit`. No output means no errors.

**Core task 1: add types to code you already wrote (15 min).**

- **What you are doing.** Taking two working functions and telling TypeScript what goes in and what comes out.
- **Steps.**
  1. Copy `createCounter` (Monday) and `sleep` (Tuesday) into `thursday.ts`.
  2. Run `npx tsc --noEmit` and read the errors.
  3. For each parameter, write its type. For each function, write the type of what it gives back.
- **Questions that lead you there.** What does `createCounter` give back: a number, or something you call to get a number? What does `sleep` give back?
- **Done when** `npx tsc --noEmit` prints nothing and the word `any` is not in the file.

**Core task 2: turn a status into a sentence (25 min).**

- **What you are doing.** Writing one function, `describeReview`, that receives a review and returns a sentence describing it.
- **Given.** Copy this type. It says a review is in exactly one of three states, and each state carries different extra data.

```ts
type Review =
  | { status: "pending" }
  | { status: "changes_requested"; comment: string }
  | { status: "approved"; approvedAt: Date };
```

- **What goes in and what comes out.** Your exact wording can differ.

| You call it with | It returns something like |
| --- | --- |
| `{ status: "pending" }` | `"Waiting for review"` |
| `{ status: "changes_requested", comment: "make the logo bigger" }` | `"Changes requested: make the logo bigger"` |
| `{ status: "approved", approvedAt: new Date() }` | `"Approved on"` followed by the date |

- **Steps.**
  1. Write the function so it takes one parameter of type `Review` and returns a `string`.
  2. Inside, use a `switch` on `review.status`, with one `case` per status.
  3. Call it three times with the three inputs above and log the results.
  4. Experiment: inside the `pending` case, try to use `review.comment`. Read the error. This error is the point of the lesson.
- **Done when** the three calls print three sensible sentences and `npx tsc --noEmit` prints nothing.

**Extra, only if you have time: a fourth state.** Add `{ status: "rejected"; reason: string }` to the type. Make TypeScript show an error in `describeReview` until you handle the new state. Read "Exhaustiveness checking" on the Narrowing page to see how.

**Check yourself.** In `notes.md`: why is this union safer than an object with `status: string` and an optional `comment`?

- [x] Thursday done

## Friday: generics

**The idea.** A generic is a type with a blank to fill in. `groupBy` should work for people, projects or anything else, and still know what it returns. Generics let you say "whatever type goes in, the same type comes out".

**Where you will use this.** Every library you use is typed with generics: `useState<T>`, database query results, form libraries. You need to read them far more often than write them. `Result` is the shape your server functions will return from week 7, so a form can show "this field is wrong" without the app crashing. `debounce` is used for search boxes and autosave.

**Read only these parts (10 min).** In [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html): "Hello World of Generics" and "Working with Generic Type Variables". Stop there.

**Setup.** Create `friday.ts` and `friday.test.ts`. Vitest runs TypeScript files without extra setup.

**Core task 1: make groupBy work for any kind of item (20 min).**

- **What you are doing.** Your Wednesday `groupBy` works, but TypeScript does not know what is inside the groups. You will add one placeholder type that stands for "the type of one item", so the result is typed correctly whatever you pass in.
- **Steps.**
  1. Define a `Person` type with `name` and `city`, and a `people` array of that type.
  2. Copy `groupBy` from Wednesday into `friday.ts`.
  3. Add a type parameter to the function. Use it in three places: the type of `items`, the type of the value `getKey` receives, and the return type.
  4. Call it as shown below and hover over `byCity` in your editor.

```ts
const byCity = groupBy(people, (p) => p.city);
```

- **Done when** hovering over `byCity` shows `Record<string, Person[]>` and not `any`, and writing `(p) => p.age` gives an error because a person has no age.

**Core task 2: a parse function that never throws (20 min).**

- **What you are doing.** `JSON.parse` throws an error on bad input, which is easy to forget to handle. You will wrap it in a function called `safeJsonParse` that always returns a value: either "it worked, here is the data" or "it failed, here is the error".
- **Given.** Copy this type. It describes those two outcomes.

```ts
type Result<T, E = Error> =
  | { ok: true; value: T }
  | { ok: false; error: E };
```

- **What goes in and what comes out.**

| You call it with | It returns |
| --- | --- |
| `safeJsonParse('{"a":1}')` | `{ ok: true, value: { a: 1 } }` |
| `safeJsonParse("oops")` | `{ ok: false, error: ... }` with the error that `JSON.parse` threw |

- **Steps.**
  1. Write `safeJsonParse` so it takes a `string` and returns `Result<unknown>`.
  2. Call `JSON.parse` inside it. On success return the first shape. If it throws, return the second.
  3. Write two tests in `friday.test.ts`, one per row of the table.
- **Done when** both tests pass and calling it with bad input does not crash the program.

**Extra, only if you have time: debounce.** Write `debounce(fn, ms)`. It returns a function that waits until `ms` milliseconds have passed since the last call, and only then runs `fn`. Call it five times quickly and `fn` runs once. You will meet this again in week 4, so skipping it today is fine.

- [x] Friday done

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

## Review days (take them whenever a week felt hard)

Before starting the next week, redo this week's core tasks from empty files with your old code closed. Two days is enough: Monday's and Tuesday's tasks on one, Wednesday's and Thursday's on the other. Then fill in any empty "Check yourself" answers and the weekly review. A week that takes eight or nine days is on plan.

Done when: you can explain a closure, the event loop and a discriminated union to a colleague without notes.
