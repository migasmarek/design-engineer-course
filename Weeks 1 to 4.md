# Weeks 1 to 4: frontend fundamentals by hand

Daily plan for Phase 1. Weekdays are one hour, typed by hand, with AI as tutor only. Tick items off as you go.

## Week 1: JavaScript and TypeScript core

Goal: read and write modern JavaScript and TypeScript without help.

**Before Monday.** Make a folder `course/week-1`. You need Node installed and your editor. Each day gets its own file. If you are stuck for more than 20 minutes, ask Claude to explain the idea, not to write the code.

**Lesson kinds this week.** Monday to Friday: Understand. You write everything by hand once. Documentation is always allowed.

### Monday: closures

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

### Tuesday: asynchronous code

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

### Wednesday: arrays, objects, and your first tests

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

### Thursday: TypeScript basics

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

### Friday: generics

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

### Saturday: start the app (2 to 3 hours, no AI)

**Part 1: the spec (40 min).** Create `SPEC.md` with three headings:

- **Who uses it.** Three roles, for example owner, member, and a read-only accountant. One sentence each.
- **What they can do.** Six sentences in the form "A member can log time on a project" or "An owner can set the split for a project".
- **Not in version 1.** Invoice generation, import from your accounting tool, real tax calculation, forecasting, and anything else you are tempted by.

**Part 2: threat model (20 min).** Create `SECURITY.md`. Answer in a few lines each: What sensitive data will this app hold? Who must never see what? What is the worst thing that could happen, and how would you find out that it had?

**Part 3: the data model (30 min).** On paper, draw one box each for Person, Rate, Client, Project, Time entry, Expense and Split rule. Inside each box list its fields. Draw a line where one thing belongs to another, and label it "one" or "many". Mark one open question on the drawing: what happens when someone's rate changes in the middle of a project? Do not solve it yet. Being wrong here is fine. You will redo it in week 5.

**Part 4: scaffold and deploy (60 min).** Follow the official [Next.js installation guide](https://nextjs.org/docs/app/getting-started/installation). Choose TypeScript, Tailwind and the App Router. Push the project to GitHub and deploy it on Vercel.

**Finished when** a public URL shows the default Next.js page.

- [ ] Saturday done

### Sunday: design and review (1 to 2 hours)

**Part 1: sitemap (45 min).** In Figma, list every screen the app needs, once for each role. Draw the main navigation for each. Boxes and labels only, no visual design.

**Part 2: teardown (30 min).** Pick one app you use every day. Write three things about how its navigation works that you will copy, and one that you will avoid.

**Part 3: start the split conversation (5 min).** Message your cofounders: you want to agree on a default surplus split and on which kinds of shares exist. You need a first answer by week 5.

**Part 4: weekly review (10 min).** In `notes.md`, five lines: what I built, what I understood for the first time, what I still cannot explain, one bug and its real cause, the biggest risk for next week.

- [ ] Sunday done

### Review days (take them whenever a week felt hard)

Before starting the next week, redo this week's core tasks from empty files with your old code closed. Two days is enough: Monday's and Tuesday's tasks on one, Wednesday's and Thursday's on the other. Then fill in any empty "Check yourself" answers and the weekly review. A week that takes eight or nine days is on plan.

Done when: you can explain a closure, the event loop and a discriminated union to a colleague without notes.

## Week 2: React mental model

Goal: know why a component renders, and build interactive components from nothing.

**Before Monday.** Inside `week-02`, create a scratch React and TypeScript project: `npm create vite@latest scratch -- --template react-ts`. If it created a `.git` folder inside `scratch`, delete that folder. Each day gets its own component file. React's Strict Mode is on in this template and runs some things twice in development on purpose. That is expected, and each day says how to deal with it.

**Lesson kinds this week.** Monday to Thursday: Understand. Friday: Use for the component, Understand for the race condition.

### Monday: rendering

**The idea.** React calls your component function again whenever its state changes. Each call is a render, and each render sees its own fixed snapshot of state. Most confusing React bugs come from not knowing when a render happens or which snapshot you are looking at.

**Where you will use this.** When an app feels slow, or a value on screen is one step behind, this is usually why. In the finance tool, a timesheet table with 200 rows that redraws on every keystroke is exactly this problem. It is also one of the most common React interview topics.

**Read only these parts (15 min).** On react.dev: all of [Render and Commit](https://react.dev/learn/render-and-commit), which is short. In [State as a Snapshot](https://react.dev/learn/state-as-a-snapshot): the first two sections. In [Queueing a Series of State Updates](https://react.dev/learn/queueing-a-series-of-state-updates): the section on updating the same state several times before the next render. Skip the challenges at the end of each page.

**Core task 1: see when components render (20 min).**

- **What you are doing.** Building a tiny page with three components and watching the console, to learn which of them run again when state changes.
- **Steps.**
  1. Build `Parent`. It holds a `count` in state and has a "+1" button.
  2. Build `ShowsCount`. It receives `count` as a prop and displays it.
  3. Build `Static`. It receives no props and displays fixed text.
  4. Render both children inside `Parent`. Put `console.log("render Parent")` as the first line of `Parent`, and the same idea in the other two.
  5. Before clicking, write in `notes.md` which of the three logs you expect after one click.
  6. Click and compare.
- **Strict Mode.** Each log may appear twice. Count a pair as one, or remove `<StrictMode>` in `main.tsx` for today.
- **Done when** your prediction and the console agree, or you can explain the difference in one sentence.

**Core task 2: three updates in one click (15 min).**

- **What you are doing.** Finding out that state does not change in the middle of an event handler.
- **Steps.**
  1. Add a second button, "+3".
  2. In its click handler, call `setCount(count + 1)` three times in a row.
  3. Write down what you expect `count` to be after one click.
  4. Click and compare.
  5. Change the handler so one click really adds 3, still using three `setCount` calls. The third reading shows how.
- **Done when** the "+3" button adds 3 and you can explain why the first version added 1.

**Extra, only if you have time: stop a wasted render.** `Static` re-renders even though nothing about it changed. Stop that in two different ways: one using a React API, one only by moving code around.

**Check yourself.** In `notes.md`: Does a component re-render when its props did not change? Why did three calls add only one?

- [ ] Monday done

### Tuesday: effects, refs and custom hooks

**The idea.** An effect connects a component to something outside React: a timer, browser storage, a subscription. A ref holds a value that survives renders without causing one. A custom hook packages that logic for reuse.

**Where you will use this.** Custom hooks are how React logic is shared, and every codebase has a folder of them. In the finance tool: remembering the last project you logged time on (`useLocalStorage`), switching to a phone layout (`useMediaQuery`), a running timer (`useInterval`). A forgotten cleanup is the most common cause of memory leaks and "it fires twice" bugs.

**Read only these parts (15 min).** In [Synchronizing with Effects](https://react.dev/learn/synchronizing-with-effects): "How to write an Effect", steps 1 to 3. In [You Might Not Need an Effect](https://react.dev/learn/you-might-not-need-an-effect): the introduction and the first example only. Skip the page on refs unless you do the extra task.

**Core task 1: useLocalStorage (20 min).**

- **What you are doing.** Writing a hook that behaves like `useState`, except the value is still there after you reload the page.
- **What it looks like in use.**

```tsx
const [name, setName] = useLocalStorage("name", "");
```

| Situation | Value of `name` |
| --- | --- |
| First visit | `""`, the initial value |
| After `setName("Marek")` | `"Marek"` |
| After reloading the page | still `"Marek"` |

- **Steps.**
  1. Create `useLocalStorage.ts`. The hook takes a key and an initial value.
  2. On the first render, read what is stored under that key. If nothing is stored, use the initial value.
  3. Whenever the value changes, save it under the key.
  4. Return the same pair that `useState` returns.
  5. Use it in a component with a text input.
- **Something to decide.** `localStorage` only stores strings. How will you store a number or an object?
- **Done when** you type a name, reload, and it is still there, and the hook also works with a number.

**Core task 2: useMediaQuery (20 min).**

- **What you are doing.** Writing a hook that tells you whether a CSS media query matches right now, and updates when the window is resized.
- **What it looks like in use.**

```tsx
const isWide = useMediaQuery("(min-width: 800px)");
```

- **Steps.**
  1. Look up `window.matchMedia` on MDN. It is the browser feature you will wrap.
  2. The hook takes a query string and returns `true` or `false`.
  3. When the component appears, start listening for changes to the query.
  4. When the component disappears, stop listening. This is the cleanup.
  5. Show the text "wide" or "narrow" and resize the window.
- **Done when** the text flips as you drag the window across 800 pixels, and logging inside your "start listening" and "stop listening" code shows that every start has a matching stop, even with Strict Mode on.

**Extra, only if you have time: useInterval.** Write `useInterval(callback, delayMs)`. It calls `callback` every `delayMs`, stops when the component unmounts, pauses when the delay is `null`, and always calls the latest version of `callback`. This one is hard. Read [Referencing Values with Refs](https://react.dev/learn/referencing-values-with-refs) first.

**Check yourself.** What is the cleanup function for? Name one thing you first wrote as an effect today that did not need to be one.

- [ ] Tuesday done

### Wednesday: a modal, by hand

**The idea.** A modal looks simple and is mostly invisible behaviour: where focus goes, what the keyboard does, what a screen reader hears. Building one teaches you what UI libraries do for you, so you can judge them later.

**Where you will use this.** Modals, drawers, dropdowns and popovers all share these behaviours. You will normally use a library for them, but a design engineer is the person who notices that focus got lost or Escape does nothing, and who can fix it. In the finance tool: "New project", "Log time", and the "Close project" confirmation.

**Read only these parts (10 min).** In the W3C [Dialog (Modal) pattern](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/): "Keyboard Interaction" and "WAI-ARIA Roles, States, and Properties". In React's [createPortal](https://react.dev/reference/react-dom/createPortal): the first usage example.

**Rules for today.** No UI library, and not the native `<dialog>` element.

**Core task, stage 1: a modal that opens and closes (25 min).**

- **What you are doing.** Building `<Modal open onClose title>` that shows its children on top of the page.
- **Steps.**
  1. The component renders nothing when `open` is false.
  2. When open, it renders through a portal into `document.body`.
  3. It has a dark backdrop. Clicking the backdrop calls `onClose`. Clicking inside the modal does not.
  4. Pressing Escape calls `onClose`.
  5. It has the role and the label that the pattern describes, using `title`.
- **Done when** a button opens it, Escape and a backdrop click close it, and the browser's element inspector shows the modal as a direct child of `<body>`.

**Core task, stage 2: focus (25 min).**

- **What you are doing.** Making the modal usable without a mouse.
- **Steps.**
  1. When it opens, move focus to the first control inside it.
  2. When it closes, return focus to the button that opened it.
  3. Pressing Tab on the last control goes to the first. Shift+Tab on the first goes to the last.
- **Done when** you put the mouse aside, open the modal, press Tab ten times without ever leaving it, close it, and pressing Enter opens it again.

If stage 2 does not fit today, move it to your review days.

**Extra, only if you have time.** Stop the page behind from scrolling while the modal is open. Then rebuild the whole thing with the native `<dialog>` element and list what the browser gave you for free.

- [ ] Wednesday done

### Thursday: tabs and component APIs

**The idea.** The same component can be offered to other developers in different shapes. The shape you choose decides how flexible it is. Today you build one component with two APIs and feel the difference.

**Where you will use this.** Deciding how a component is used by other developers is design work, and it is the design-system half of a design engineer's job. The composed style is how modern component libraries are written, so reading it fluently lets you use and customise them. In the finance tool: the Time, Expenses and Split tabs on a project page.

**Read only these parts (10 min).** In the W3C [Tabs pattern](https://www.w3.org/WAI/ARIA/apg/patterns/tabs/): "Keyboard Interaction" and the roles section. In [Passing Data Deeply with Context](https://react.dev/learn/passing-data-deeply-with-context): steps 1 to 3.

**Core task 1: tabs from a list (25 min).**

- **What you are doing.** Building a `Tabs` component that receives its tabs as an array.
- **What it looks like in use.**

```tsx
<Tabs
  items={[
    { label: "Time", content: <p>Time entries</p> },
    { label: "Expenses", content: <p>Expenses</p> },
  ]}
/>
```

- **Steps.**
  1. Keep the index of the active tab in state.
  2. Render one button per item, and the content of the active item below.
  3. Add the roles from the pattern: the row of buttons, each button, and the content area. Mark which tab is selected.
  4. Left and Right arrow keys move to the previous and next tab, and move keyboard focus with them.
  5. Only the active tab can be reached with the Tab key.
- **Done when** clicking works, the arrow keys work, and pressing Tab from the active tab moves into the content, not to the next tab.

**Core task 2: the same tabs, composed (25 min).**

- **What you are doing.** Offering the same behaviour through a different API, where the developer writes the pieces themselves. The pieces share state through context.
- **What it looks like in use.**

```tsx
<Tabs defaultValue="time">
  <Tabs.List>
    <Tabs.Tab value="time">Time</Tabs.Tab>
    <Tabs.Tab value="expenses">Expenses</Tabs.Tab>
  </Tabs.List>
  <Tabs.Panel value="time">...</Tabs.Panel>
  <Tabs.Panel value="expenses">...</Tabs.Panel>
</Tabs>
```

- **Steps.**
  1. `Tabs` keeps the active value in state and provides it, with a way to change it, through context.
  2. `Tabs.Tab` reads the context to know whether it is selected, and changes the value when clicked.
  3. `Tabs.Panel` reads the context to decide whether to show its children.
  4. Attach `List`, `Tab` and `Panel` to `Tabs` so the dotted names work.
- **Done when** the usage example above works with clicks and has the same roles as task 1.

**Extra, only if you have time.** Arrow keys in the composed version, and Home and End in both.

**Check yourself.** What can someone using the second API do that was impossible with the first?

- [ ] Thursday done

### Friday: a combobox with async data

**The idea.** A combobox is a text input with a list of suggestions. It combines everything from this week, and adds one new problem: answers from a server can arrive in the wrong order.

**Where you will use this.** Every "search and pick" field: choosing the client for a project, the project when logging time, a teammate to invite. The race condition in task 2 appears in any search-as-you-type feature and is a classic real bug, where the user sees results for something they did not type. Knowing to check for it sets you apart.

**Read only these parts (10 min).** In the W3C [Combobox pattern](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/): "Keyboard Interaction". Then the combobox page in the docs of the library you choose.

**Core task 1: a combobox on a library (30 min).**

- **What you are doing.** Using a maintained library for the hard behaviour, and doing the styling and checking yourself. This is how you will work in practice.
- **Steps.**
  1. Choose a headless UI library that offers a combobox. Headless means it provides behaviour and no styling.
  2. Install it in the scratch project.
  3. Build `<Combobox options onSelect />`, where `options` is an array of strings.
  4. Style the input, the list and the highlighted option with your own CSS.
  5. Check it against the list below.
- **Done when** typing filters the list, Up and Down move a highlight, Enter selects, Escape closes, and keyboard focus stays in the input the whole time.
- **Write down** in `notes.md` three things the library handled that you would otherwise have written.

**Core task 2: answers that arrive in the wrong order (25 min).**

- **What you are doing.** Connecting the combobox to a slow fake server, seeing a real bug, and fixing it.
- **Given.** Copy this function. It answers after a random delay, so a later request can finish before an earlier one.

```ts
const clients = ["Atlas", "Aurora", "Birch", "Borealis", "Cedar"];

export async function searchClients(query: string): Promise<string[]> {
  await new Promise((r) => setTimeout(r, 100 + Math.random() * 700));
  return clients.filter((c) => c.toLowerCase().includes(query.toLowerCase()));
}
```

- **Steps.**
  1. On every change of the input, call `searchClients` and show what it returns.
  2. Reproduce the bug: type "a", then quickly "u". Repeat until the input says "au" but the list shows more than Aurora.
  3. Fix it so that only the answer to the most recent request is ever shown.
- **A question that leads you there.** When an answer arrives, how can your code know whether a newer request has been made since?
- **Done when** you try twenty times and the list never shows results for "a" while the input says "au".

**Extra, only if you have time.** Show a loading indicator while waiting, and use your `debounce` from week 1 so you do not call the server on every keystroke.

**Check yourself.** What is a race condition, and where exactly was yours?

- [ ] Friday done

### Saturday: first real screens (2 to 3 hours)

Work in the app repo from last Saturday.

**Part 1: types and mock data (30 min).** Create `lib/types.ts` with `Project` and `TimeEntry` types taken from your paper data model. Create `lib/mock.ts` with six projects in different statuses, each with a few time entries from different people.

**Part 2: project list, no AI (60 min).** A page at `/projects` showing each project's name, client, status and last-updated date, newest first. Build the project card and the list yourself.

**Part 3: project detail (45 min).** A page at `/projects/[id]` with the project's details, its time entries, and the total hours per person. An unknown id shows a "not found" message.

**Part 4: new project (20 min).** A "New project" button opens your Wednesday modal with a name field. It does not need to save yet.

**Finished when** you can click from the list into any project and back, using the keyboard only.

- [ ] Saturday done

### Sunday: design and review

**Part 1: every state (60 min).** In Figma, map the list and the detail screen as rough boxes and labels in these states: empty, loading, error, one item, many items, and one with a very long project name. Do not polish them. The detailed design happens in code next Saturday.

**Part 2: teardown (30 min).** One product teardown about navigation or information architecture. Three things to apply, one to avoid.

**Part 3: weekly review (10 min).** The same five lines as last week.

- [ ] Sunday done

Done when: given a component tree and a state change, you can say which components re-render.

## Week 3: Next.js properly

Goal: for any piece of code, know whether it runs on the server or in the browser, and why.

**Before Monday.** Create a scratch Next.js app called `week-3` (TypeScript, App Router). Readings this week are named sections of the [Next.js docs, Getting Started](https://nextjs.org/docs/app/getting-started). Section names can change between versions, so search the docs for the topic if a title is missing.

**Lesson kinds this week.** Monday to Friday: Understand. This is the framework you will use every day, so you need its model in your head.

### Monday: routing and layouts

**The idea.** In Next.js, folders are URLs. A layout is UI that wraps a group of pages and stays mounted while you move between them. Getting layouts right is most of an app's structure.

**Read first (20 min).** "Layouts and Pages" and "Linking and Navigating".

**Task 1: a five-route skeleton (35 min).** Build `/`, `/projects`, `/projects/[id]`, `/settings/profile` and `/settings/team`. It is correct when:

- Every page shows the same top navigation, written once.
- The two settings pages share a side navigation that no other page has.
- The link for the current page is visibly highlighted.
- A text input placed in the settings side navigation keeps what you typed when you switch between the two settings pages.

**Task 2: a page outside the shell (15 min).** Add `/login` with no top navigation. The URL must stay `/login`, and you may not hide the navigation with a condition.

**Check yourself.** What is the difference between a layout and a page? Why did the input keep its text?

- [ ] Monday done

### Tuesday: server and client components

**The idea.** By default a component in the App Router runs only on the server and sends HTML. Marking a file `"use client"` also ships it to the browser so it can be interactive. Deciding where that line goes is the main architectural skill in modern Next.js.

**Read first (20 min).** "Server and Client Components".

**Task 1: where does it run? (10 min).** Put a `console.log` in a page. Find where it prints. Add `"use client"` at the top, reload, and look again. Write down what changed.

**Task 2: one page, two architectures (35 min).** Write a function `getProjects()` that returns a list of eight projects after a 500 ms delay. Build a page that shows them, with a star toggle on each row and a search box that filters the list.

- Version A: the whole page is a client component.
- Version B: the page is a server component, and only the pieces that need interaction are client components.

Version B is correct when "View page source" contains the project names, and `"use client"` appears in at most two small files.

**Task 3: break it on purpose (10 min).** Pass a function as a prop from a server component to a client component. Read the error and explain it in `notes.md` in your own words.

**Check yourself.** Name three things only a client component can do, and two things only a server component can do.

- [ ] Tuesday done

### Wednesday: fetching and caching

**The idea.** A server-rendered page can be built once and reused for everyone, built fresh for every request, or reused for a set time. Choosing wrongly gives you either stale data or a slow app.

**Read first (20 min).** "Fetching Data" and the section on caching and revalidating.

**Setup.** Caching behaves differently in development. Test today's work with `npm run build` and then `npm start`.

**Task 1: three clocks (30 min).** Build three pages that each show the server's current time and a random number:

- `/time/static`: the same value for every visitor until you rebuild.
- `/time/dynamic`: a new value on every request.
- `/time/timed`: a new value at most once every 10 seconds.

Reload each page five times and record what you see.

**Task 2: refresh on demand (15 min).** Add a button that makes `/time/static` show a new value without rebuilding the app.

**Check yourself.** Which of the three would you use for a marketing page, a client's project dashboard, and a blog? Why?

- [ ] Wednesday done

### Thursday: loading, errors and not found

**The idea.** Real data is slow and sometimes fails. An app has to show something useful in both cases, and one broken section should not take the whole screen down.

**Read first (20 min).** "Error Handling", and the docs on `loading.js` and streaming with Suspense.

**Task 1: a loading skeleton (10 min).** Make `getProjects()` take 2 seconds. Show a skeleton for the page while it loads.

**Task 2: fast and slow together (20 min).** A project page has two sections: details (200 ms) and activity (3 seconds). The details must appear right away while activity shows its own placeholder.

**Task 3: failure (20 min).** Make `getProjects()` throw half the time. The user sees a friendly message and a "Try again" button that works. The top navigation stays usable throughout.

**Task 4: unknown project (10 min).** `/projects/does-not-exist` shows a proper not-found page with a link back.

**Check yourself.** Where does the error boundary have to sit for the navigation to survive an error?

- [ ] Thursday done

### Friday: changing data

**The idea.** Reading data is half an app. The other half is forms that change it. Next.js lets a form call a server function directly, and you should also know the classic way: an API route called with `fetch`.

**Read first (20 min).** "Updating Data".

**Setup.** Keep projects in an array in a server-side module. It resets on restart, which is fine today.

**Task 1: a form with a server function (30 min).** An "Add project" form with a name field. It is correct when:

- It works with JavaScript disabled in the browser.
- The list updates without a manual reload.
- The button shows a pending state while saving.
- An empty name shows an error next to the field, and nothing the user typed is lost.

**Task 2: the same with an API route (20 min).** Build `POST /api/projects` and a client component that calls it with `fetch`. Match the behaviour above as far as you can.

**Check yourself.** Write three differences between the two approaches that you noticed while building.

- [ ] Friday done

### Saturday: make the app server-first (2 to 3 hours)

**Part 1: one door to the data (30 min).** Create `lib/data.ts` with async functions `getProjects()`, `getProject(id)` and `getTimeEntries(projectId)`. They return your mock data after a 300 ms delay. No other file may import the mock data.

**Part 2: convert the pages (45 min).** The list and detail pages become server components that call those functions. Keep client components small.

**Part 3: states (45 min).** Build the loading skeletons, empty state and error state you designed last Sunday.

**Part 4: error and not-found pages, no AI (30 min).**

**Finished when** searching the codebase for the mock import finds only `lib/data.ts`.

- [ ] Saturday done

### Sunday: design and review

**Part 1: forms (60 min).** Sketch the "create project" and "edit project" forms as rough wireframes: which fields, in what order, grouped how. Write every validation message as real copy, for every field.

**Part 2: teardown (30 min).** One teardown about forms. Three things to apply, one to avoid.

**Part 3: weekly review (10 min).**

- [ ] Sunday done

Done when: you can point at any component in the app and say where it runs.

## Week 4: forms, state and client data

Goal: handle user input and failure the way a production app does.

**Before Monday.** Keep using the `week-3` scratch app, or start `week-4` the same way.

**Lesson kinds this week.** Monday, Wednesday, Thursday: Understand. Tuesday: Use (a schema library). Friday: review.

### Monday: forms without libraries

**The idea.** The browser already knows how to collect, validate and submit a form. Libraries build on that. Knowing the native behaviour makes every form library easier to use and debug.

**Read first (20 min).** MDN on [FormData](https://developer.mozilla.org/en-US/docs/Web/API/FormData), and MDN's guide to client-side form validation (search MDN for that title).

**Task (40 min).** Build an "Invite teammate" form with name, email, a role select and an optional message. No form library, and no `useState` per field: read the values on submit. It is correct when:

- Pressing Enter in a field submits the form.
- Name and email are required, and the email must look like an email.
- After a failed submit, each error appears under its own field.
- A screen reader reads the error when the field is focused.
- Focus jumps to the first invalid field.
- The submit button is disabled during a fake one-second "sending" delay.

**Check yourself.** What is the difference between a controlled and an uncontrolled input? Name one case where you really need a controlled one.

- [ ] Monday done

### Tuesday: one schema for client and server

**The idea.** Validation rules written twice drift apart. A schema library lets you describe the data once, check it in the browser and on the server, and get the TypeScript type for free.

**Read first (20 min).** The basics pages on [zod.dev](https://zod.dev).

**Task 1: the schema (15 min).** Describe yesterday's form: name 2 to 50 characters, a valid email, role is one of two values, message optional and at most 500 characters. Get the TypeScript type from the schema. Do not write the type by hand.

**Task 2: both sides (25 min).** Move the form into your Next.js scratch app and submit it to a server function. Use the same schema file in the browser and on the server. To prove the server check works, switch off the browser check and send bad data: the same messages must appear under the same fields.

**Task 3: a server-only rule (10 min).** The email must not already be in a list of invited emails kept on the server. Show that error under the email field.

**Check yourself.** Why validate on the server when the browser already did?

- [ ] Tuesday done

### Wednesday: the URL as state

**The idea.** Filters, sorting, the current page and the open tab are state the user expects to survive a reload, to be shareable, and to respond to the back button. That state belongs in the URL, not in `useState`.

**Read first (15 min).** MDN on [URLSearchParams](https://developer.mozilla.org/en-US/docs/Web/API/URLSearchParams), and the Next.js docs for the `searchParams` page prop and `useSearchParams`.

**Task (45 min).** A project list with 20 mock items, a status filter, a text search, a sort order, and pagination at 5 per page. It is correct when:

- Pasting the URL into a new tab shows exactly the same view.
- The back button undoes the last filter change.
- Changing a filter returns you to page 1.
- Typing in the search does not add a history entry per keystroke. Use your `debounce` from week 1.
- A reload changes nothing.

**Check yourself.** Give a rule of thumb for which state goes in the URL and which stays in the component.

- [ ] Wednesday done

### Thursday: optimistic updates and failure

**The idea.** Waiting a second for every action makes an app feel slow. An optimistic update shows the result at once and corrects itself if the server says no. The hard part is the failure path.

**Read first (15 min).** React's [useOptimistic](https://react.dev/reference/react/useOptimistic) reference.

**Setup.** Use this given function as your server. It is slow and fails about one time in three.

```ts
export async function postComment(text: string) {
  await new Promise((r) => setTimeout(r, 1000));
  if (Math.random() < 0.3) throw new Error("Network error");
  return { id: crypto.randomUUID(), text };
}
```

**Task (45 min).** Build a comment thread with an input. It is correct when:

- A new comment appears instantly, visibly marked as sending.
- On success it becomes a normal comment.
- On failure it is marked as failed, with Retry and Delete, and the text is not lost.
- Three comments sent quickly stay in the order they were sent.
- A retry never produces a duplicate.

**Check yourself.** Name one kind of action where optimistic UI is the wrong choice, and why.

- [ ] Thursday done

### Friday: review day

**Task 1 (35 min).** Pick the weekday from weeks 1 to 4 that you found hardest. Redo its main task from an empty file, with your old code closed and a timer running. Compare the time with the first attempt.

**Task 2 (25 min).** Collect every "what I still cannot explain" line from your weekly reviews. Choose two. Study them, then ask Claude to quiz you on each until you can answer without help.

- [ ] Friday done

### Saturday: Checkpoint 1, then build

**Checkpoint 1 (90 minutes, AI off, docs allowed).** In a brand-new Next.js app, build a "Team members" page:

1. A list of members read from an array on the server.
2. A role filter that lives in the URL.
3. An "Add member" form with name, email and role.
4. Validation with one schema, enforced on the server, with errors shown per field.
5. The list updates after a successful add.

**Grade yourself.** All five working: pass. Three or four: repeat the matching weekday before Phase 2. Fewer than three: repeat the weakest week.

**Then build (90 min).** In the real app: create and edit project forms using a schema, filters in the URL on the project list, and a quick "log time" form on the project page that adds the entry optimistically.

- [ ] Saturday done

### Sunday: design and review

**Part 1: words (45 min).** Go through every empty state and error message in the app. Rewrite each so it says what happened and what to do next.

**Part 2: teardown (30 min).** One teardown about error handling or empty states.

**Part 3: review (20 min).** The usual five lines, plus one paragraph: what Phase 1 changed about how you read code.

- [ ] Sunday done

Done when: you finish Checkpoint 1 inside 90 minutes. If not, repeat the weakest week before Phase 2.
