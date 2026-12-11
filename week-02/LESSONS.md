<!-- Copied from the course doc. The doc is the source; re-export if it changes. -->

# Week 2: React mental model

Goal: know why a component renders, and build interactive components from nothing.

**Before Monday.** Inside `week-02`, create a scratch React and TypeScript project: `npm create vite@latest scratch -- --template react-ts`. If it created a `.git` folder inside `scratch`, delete that folder. Each day gets its own component file. React's Strict Mode is on in this template and runs some things twice in development on purpose. That is expected, and each day says how to deal with it.

**Lesson kinds this week.** Monday to Thursday: Understand. Friday: Use for the component, Understand for the race condition.

## Monday: rendering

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

- [x] Monday done

## Tuesday: effects, refs and custom hooks

**The idea.** An effect connects a component to something outside React: a timer, browser storage, a subscription. A ref holds a value that survives renders without causing one. A custom hook packages that logic for reuse.

**Where you will use this.** Custom hooks are how React logic is shared, and every codebase has a folder of them. In the finance tool: remembering the last project you logged time on (`useLocalStorage`), switching to a phone layout (`useMediaQuery`), a running timer (`useInterval`). A forgotten cleanup is the most common cause of memory leaks and "it fires twice" bugs.

**Read only these parts (15 min).** In [Synchronizing with Effects](https://react.dev/learn/synchronizing-with-effects): "How to write an Effect", steps 1 to 3. In [You Might Not Need an Effect](https://react.dev/learn/you-might-not-need-an-effect): the introduction and the first example only. Skip the page on refs unless you do the extra task.

**Core task 1: useLocalStorage (20 min).**

- **What you are doing.** Writing a hook that behaves like `useState`, except the value is still there after you reload the page.
- **What it looks like in use.**

```tsx
const [name, setName] = useLocalStorage("name", "");
```

| Situation                | Value of `name`         |
| ------------------------ | ----------------------- |
| First visit              | `""`, the initial value |
| After `setName("Marek")` | `"Marek"`               |
| After reloading the page | still `"Marek"`         |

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

## Wednesday: a modal, by hand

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

## Thursday: tabs and component APIs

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

## Friday: a combobox with async data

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

## Saturday: first real screens (2 to 3 hours)

Work in the app repo from last Saturday.

**Part 1: types and mock data (30 min).** Create `lib/types.ts` with `Project` and `TimeEntry` types taken from your paper data model. Create `lib/mock.ts` with six projects in different statuses, each with a few time entries from different people.

**Part 2: project list, no AI (60 min).** A page at `/projects` showing each project's name, client, status and last-updated date, newest first. Build the project card and the list yourself.

**Part 3: project detail (45 min).** A page at `/projects/[id]` with the project's details, its time entries, and the total hours per person. An unknown id shows a "not found" message.

**Part 4: new project (20 min).** A "New project" button opens your Wednesday modal with a name field. It does not need to save yet.

**Finished when** you can click from the list into any project and back, using the keyboard only.

- [ ] Saturday done

## Sunday: design and review

**Part 1: every state (60 min).** In Figma, map the list and the detail screen as rough boxes and labels in these states: empty, loading, error, one item, many items, and one with a very long project name. Do not polish them. The detailed design happens in code next Saturday.

**Part 2: teardown (30 min).** One product teardown about navigation or information architecture. Three things to apply, one to avoid.

**Part 3: weekly review (10 min).** The same five lines as last week.

- [ ] Sunday done

Done when: given a component tree and a state change, you can say which components re-render.
