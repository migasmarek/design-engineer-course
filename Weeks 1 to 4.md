# Weeks 1 to 4: frontend fundamentals by hand

Daily plan for Phase 1. Weekdays are one hour, typed by hand, with AI as tutor only. Tick items off as you go.

## Week 1: JavaScript and TypeScript core

Goal: read and write modern JavaScript and TypeScript without help.

**Before Monday.** Make a folder `course/week-1`. You need Node installed and your editor. Each day gets its own file. If you are stuck for more than 20 minutes, ask Claude to explain the idea, not to write the code.

**Lesson kinds this week.** Monday to Friday: Understand. You write everything by hand once. Documentation is always allowed.

### Monday: closures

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

### Tuesday: asynchronous code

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

### Wednesday: arrays, objects, and your first tests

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

### Thursday: TypeScript basics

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

### Friday: generics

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

Done when: you can explain a closure, the event loop and a discriminated union to a colleague without notes.

## Week 2: React mental model

Goal: know why a component renders, and build interactive components from nothing.

**Before Monday.** Create a scratch React and TypeScript project for the week: `npm create vite@latest week-2 -- --template react-ts`. Each day gets its own component file.

**Lesson kinds this week.** Monday to Thursday: Understand. Friday: Use for the component, Understand for the race condition.

### Monday: rendering

**The idea.** React calls your component function again whenever its state changes. Each call is a render, and each render sees its own fixed snapshot of state. Most confusing React bugs come from not knowing when a render happens or which snapshot you are looking at.

**Read first (20 min).** On react.dev: [Render and Commit](https://react.dev/learn/render-and-commit), [State as a Snapshot](https://react.dev/learn/state-as-a-snapshot), [Queueing a Series of State Updates](https://react.dev/learn/queueing-a-series-of-state-updates).

**Task 1: predict the renders (15 min).** Build a `Parent` with a count and a button that increases it. Give it two children: `ShowsCount`, which receives the count as a prop, and `Static`, which receives nothing. Put `console.log("render <name>")` at the top of all three. Before clicking, write down which logs you expect per click. Click and compare.

**Task 2: three updates (10 min).** Add a second button whose handler calls `setCount(count + 1)` three times in a row. Write down what you expect the count to be after one click. Run it. Then change the handler so one click really adds 3.

**Task 3: stop a wasted render (15 min).** `Static` re-renders even though nothing about it changed. Stop that in two different ways: one using a React API, one only by moving code around.

**Check yourself.** In `notes.md`: Does a component re-render when its props did not change? Why did three calls add only one?

- [ ] Monday done

### Tuesday: effects, refs and custom hooks

**The idea.** An effect connects a component to something outside React: a timer, browser storage, a subscription. A ref holds a value that survives renders without causing one. A custom hook packages that logic for reuse.

**Read first (25 min).** [Synchronizing with Effects](https://react.dev/learn/synchronizing-with-effects), [You Might Not Need an Effect](https://react.dev/learn/you-might-not-need-an-effect), [Referencing Values with Refs](https://react.dev/learn/referencing-values-with-refs).

**Task 1: useInterval (20 min).** Write `useInterval(callback, delayMs)`. It calls `callback` every `delayMs`. It stops when the component unmounts. Passing `null` as the delay pauses it. It always calls the latest version of `callback`. Test it with a counter that goes up by `step` every second, plus a button that changes `step`. The timer must not restart when `step` changes.

**Task 2: useLocalStorage (15 min).** Write `useLocalStorage(key, initialValue)`. It works like `useState`, but the value survives a page reload.

```tsx
const [name, setName] = useLocalStorage("name", "");
```

**Task 3: useMediaQuery (10 min).** Write `useMediaQuery(query)`. It returns `true` or `false` and updates live when you resize the window.

```tsx
const isWide = useMediaQuery("(min-width: 800px)");
```

**Rule.** Every effect that starts something also stops it. With React's Strict Mode on, nothing should run twice or leak.

**Check yourself.** Name one thing you first wrote as an effect today that did not need to be one.

- [ ] Tuesday done

### Wednesday: a modal, by hand

**The idea.** A modal looks simple and is mostly invisible behaviour: where focus goes, what the keyboard does, what a screen reader hears. Building one teaches you what UI libraries do for you, so you can judge them later.

**Read first (15 min).** The W3C [Dialog (Modal) pattern](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/) and React's [createPortal](https://react.dev/reference/react-dom/createPortal).

**Task (45 min).** Build `<Modal open onClose title>` with no UI library and without the native `<dialog>` element. It is finished when every line below is true. Test with the keyboard only.

- It renders outside your app's root element.
- Opening it moves focus inside it.
- Tab and Shift+Tab cycle through the modal's controls and never leave it.
- Escape closes it. Clicking the backdrop closes it.
- The page behind does not scroll while it is open.
- Closing it returns focus to the button that opened it.
- A screen reader announces it as a dialog and reads its title.

**Extra.** Rebuild it with the native `<dialog>` element. List what the browser gave you for free.

- [ ] Wednesday done

### Thursday: tabs and component APIs

**The idea.** The same component can be offered to other developers in different shapes. The shape you choose decides how flexible it is. Today you build one component with two APIs and feel the difference.

**Read first (15 min).** The W3C [Tabs pattern](https://www.w3.org/WAI/ARIA/apg/patterns/tabs/) and [Passing Data Deeply with Context](https://react.dev/learn/passing-data-deeply-with-context).

**Task 1: tabs from a list (25 min).** Build `<Tabs items={[{ label, content }]} />`. Left and Right arrows move between tabs. Home and End jump to the first and last. Only the active tab can be reached with the Tab key. Roles follow the pattern you read.

**Task 2: the same tabs, composed (20 min).** Change the API so this works, with the same keyboard behaviour:

```tsx
<Tabs defaultValue="files">
  <Tabs.List>
    <Tabs.Tab value="files">Files</Tabs.Tab>
    <Tabs.Tab value="feedback">Feedback</Tabs.Tab>
  </Tabs.List>
  <Tabs.Panel value="files">...</Tabs.Panel>
  <Tabs.Panel value="feedback">...</Tabs.Panel>
</Tabs>
```

**Check yourself.** What can someone using the second API do that was impossible with the first?

- [ ] Thursday done

### Friday: a combobox with async data

**The idea.** A combobox is a text input with a list of suggestions. It combines everything from this week, and adds one new problem: answers from a server can arrive in the wrong order.

**Read first (10 min).** The W3C [Combobox pattern](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/).

**Task 1: build it on a library (30 min).** Choose a maintained headless UI library that offers a combobox. Build `<Combobox options onSelect />` on top of it and style it yourself. Then verify it against the pattern you read: typing filters the list, Up and Down move a highlight, Enter selects, Escape closes, focus stays in the input, and a screen reader hears the highlighted option. In `notes.md`, list what the library handled that you would otherwise have written.

**Task 2: slow, unordered answers (20 min).** Use this given function as the data source. It answers after a random delay, so a later request can finish before an earlier one.

```ts
const clients = ["Atlas", "Aurora", "Birch", "Borealis", "Cedar"];

export async function searchClients(query: string): Promise<string[]> {
  await new Promise((r) => setTimeout(r, 100 + Math.random() * 700));
  return clients.filter((c) => c.toLowerCase().includes(query.toLowerCase()));
}
```

It is correct when you type "a" and then quickly "au", and the list never ends up showing the results for "a". Try it twenty times.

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

**Part 1: every state (60 min).** In Figma, design the list and the detail screen in these states: empty, loading, error, one item, many items, and one with a very long project name.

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

**Part 1: forms (60 min).** Design the "create project" and "edit project" forms. Write every validation message as real copy, for every field.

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
