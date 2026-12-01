<!-- Copied from the course doc. The doc is the source; re-export if it changes. -->

# Week 4: forms, state and client data

Goal: handle user input and failure the way a production app does.

**Before Monday.** Keep using the `week-3` scratch app, or start `week-4` the same way.

**Lesson kinds this week.** Monday, Wednesday, Thursday: Understand. Tuesday: Use (a schema library). Friday: review.

## Monday: forms without libraries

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

## Tuesday: one schema for client and server

**The idea.** Validation rules written twice drift apart. A schema library lets you describe the data once, check it in the browser and on the server, and get the TypeScript type for free.

**Read first (20 min).** The basics pages on [zod.dev](https://zod.dev).

**Task 1: the schema (15 min).** Describe yesterday's form: name 2 to 50 characters, a valid email, role is one of two values, message optional and at most 500 characters. Get the TypeScript type from the schema. Do not write the type by hand.

**Task 2: both sides (25 min).** Move the form into your Next.js scratch app and submit it to a server function. Use the same schema file in the browser and on the server. To prove the server check works, switch off the browser check and send bad data: the same messages must appear under the same fields.

**Task 3: a server-only rule (10 min).** The email must not already be in a list of invited emails kept on the server. Show that error under the email field.

**Check yourself.** Why validate on the server when the browser already did?

- [ ] Tuesday done

## Wednesday: the URL as state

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

## Thursday: optimistic updates and failure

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

## Friday: review day

**Task 1 (35 min).** Pick the weekday from weeks 1 to 4 that you found hardest. Redo its main task from an empty file, with your old code closed and a timer running. Compare the time with the first attempt.

**Task 2 (25 min).** Collect every "what I still cannot explain" line from your weekly reviews. Choose two. Study them, then ask Claude to quiz you on each until you can answer without help.

- [ ] Friday done

## Saturday: Checkpoint 1, then build

**Checkpoint 1 (90 minutes, AI off, docs allowed).** In a brand-new Next.js app, build a "Team members" page:

1. A list of members read from an array on the server.
2. A role filter that lives in the URL.
3. An "Add member" form with name, email and role.
4. Validation with one schema, enforced on the server, with errors shown per field.
5. The list updates after a successful add.

**Grade yourself.** All five working: pass. Three or four: repeat the matching weekday before Phase 2. Fewer than three: repeat the weakest week.

**Then build (90 min).** In the real app: create and edit project forms using a schema, filters in the URL on the project list, and a quick "log time" form on the project page that adds the entry optimistically.

- [ ] Saturday done

## Sunday: design and review

**Part 1: words (45 min).** Go through every empty state and error message in the app. Rewrite each so it says what happened and what to do next.

**Part 2: teardown (30 min).** One teardown about error handling or empty states.

**Part 3: review (20 min).** The usual five lines, plus one paragraph: what Phase 1 changed about how you read code.

- [ ] Sunday done

Done when: you finish Checkpoint 1 inside 90 minutes. If not, repeat the weakest week before Phase 2.
