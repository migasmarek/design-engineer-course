<!-- Copied from the course doc. The doc is the source; re-export if it changes. -->

# Week 2: React mental model

Goal: know why a component renders, and build interactive components from nothing.

**Before Monday.** Create a scratch React and TypeScript project for the week: `npm create vite@latest week-2 -- --template react-ts`. Each day gets its own component file.

**Lesson kinds this week.** Monday to Thursday: Understand. Friday: Use for the component, Understand for the race condition.

## Monday: rendering

**The idea.** React calls your component function again whenever its state changes. Each call is a render, and each render sees its own fixed snapshot of state. Most confusing React bugs come from not knowing when a render happens or which snapshot you are looking at.

**Read first (20 min).** On react.dev: [Render and Commit](https://react.dev/learn/render-and-commit), [State as a Snapshot](https://react.dev/learn/state-as-a-snapshot), [Queueing a Series of State Updates](https://react.dev/learn/queueing-a-series-of-state-updates).

**Task 1: predict the renders (15 min).** Build a `Parent` with a count and a button that increases it. Give it two children: `ShowsCount`, which receives the count as a prop, and `Static`, which receives nothing. Put `console.log("render <name>")` at the top of all three. Before clicking, write down which logs you expect per click. Click and compare.

**Task 2: three updates (10 min).** Add a second button whose handler calls `setCount(count + 1)` three times in a row. Write down what you expect the count to be after one click. Run it. Then change the handler so one click really adds 3.

**Task 3: stop a wasted render (15 min).** `Static` re-renders even though nothing about it changed. Stop that in two different ways: one using a React API, one only by moving code around.

**Check yourself.** In `notes.md`: Does a component re-render when its props did not change? Why did three calls add only one?

- [ ] Monday done

## Tuesday: effects, refs and custom hooks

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

## Wednesday: a modal, by hand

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

## Thursday: tabs and component APIs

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

## Friday: a combobox with async data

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

## Saturday: first real screens (2 to 3 hours)

Work in the app repo from last Saturday.

**Part 1: types and mock data (30 min).** Create `lib/types.ts` with `Project` and `TimeEntry` types taken from your paper data model. Create `lib/mock.ts` with six projects in different statuses, each with a few time entries from different people.

**Part 2: project list, no AI (60 min).** A page at `/projects` showing each project's name, client, status and last-updated date, newest first. Build the project card and the list yourself.

**Part 3: project detail (45 min).** A page at `/projects/[id]` with the project's details, its time entries, and the total hours per person. An unknown id shows a "not found" message.

**Part 4: new project (20 min).** A "New project" button opens your Wednesday modal with a name field. It does not need to save yet.

**Finished when** you can click from the list into any project and back, using the keyboard only.

- [ ] Saturday done

## Sunday: design and review

**Part 1: every state (60 min).** In Figma, design the list and the detail screen in these states: empty, loading, error, one item, many items, and one with a very long project name.

**Part 2: teardown (30 min).** One product teardown about navigation or information architecture. Three things to apply, one to avoid.

**Part 3: weekly review (10 min).** The same five lines as last week.

- [ ] Sunday done

Done when: given a component tree and a state change, you can say which components re-render.
