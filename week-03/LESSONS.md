<!-- Copied from the course doc. The doc is the source; re-export if it changes. -->

# Week 3: Next.js properly

Goal: for any piece of code, know whether it runs on the server or in the browser, and why.

**Before Monday.** Create a scratch Next.js app called `week-3` (TypeScript, App Router). Readings this week are named sections of the [Next.js docs, Getting Started](https://nextjs.org/docs/app/getting-started). Section names can change between versions, so search the docs for the topic if a title is missing.

**Lesson kinds this week.** Monday to Friday: Understand. This is the framework you will use every day, so you need its model in your head.

## Monday: routing and layouts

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

## Tuesday: server and client components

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

## Wednesday: fetching and caching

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

## Thursday: loading, errors and not found

**The idea.** Real data is slow and sometimes fails. An app has to show something useful in both cases, and one broken section should not take the whole screen down.

**Read first (20 min).** "Error Handling", and the docs on `loading.js` and streaming with Suspense.

**Task 1: a loading skeleton (10 min).** Make `getProjects()` take 2 seconds. Show a skeleton for the page while it loads.

**Task 2: fast and slow together (20 min).** A project page has two sections: details (200 ms) and activity (3 seconds). The details must appear right away while activity shows its own placeholder.

**Task 3: failure (20 min).** Make `getProjects()` throw half the time. The user sees a friendly message and a "Try again" button that works. The top navigation stays usable throughout.

**Task 4: unknown project (10 min).** `/projects/does-not-exist` shows a proper not-found page with a link back.

**Check yourself.** Where does the error boundary have to sit for the navigation to survive an error?

- [ ] Thursday done

## Friday: changing data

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

## Saturday: make the app server-first (2 to 3 hours)

**Part 1: one door to the data (30 min).** Create `lib/data.ts` with async functions `getProjects()`, `getProject(id)` and `getTimeEntries(projectId)`. They return your mock data after a 300 ms delay. No other file may import the mock data.

**Part 2: convert the pages (45 min).** The list and detail pages become server components that call those functions. Keep client components small.

**Part 3: states (45 min).** Build the loading skeletons, empty state and error state you designed last Sunday.

**Part 4: error and not-found pages, no AI (30 min).**

**Finished when** searching the codebase for the mock import finds only `lib/data.ts`.

- [ ] Saturday done

## Sunday: design and review

**Part 1: forms (60 min).** Sketch the "create project" and "edit project" forms as rough wireframes: which fields, in what order, grouped how. Write every validation message as real copy, for every field.

**Part 2: teardown (30 min).** One teardown about forms. Three things to apply, one to avoid.

**Part 3: weekly review (10 min).**

- [ ] Sunday done

Done when: you can point at any component in the app and say where it runs.
