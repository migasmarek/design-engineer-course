# Design engineer course

Twelve weeks of daily practice. This repository holds the weekday exercises and notes. The app you build (the studio finance tool) lives in its own private repository.

Full plan and lessons: [Design Engineer Course: 12 Weeks to a Shipped App](https://claude.ai/artifact/FUFLu9SE5aZPyXaV5ioUoR)

## Layout

| Path | What it is |
| --- | --- |
| `week-01/` to `week-12/` | One folder per week. `README.md` is the week's checklist and time log. `notes.md` holds your check-yourself answers and weekly review. Exercise files go next to them. |
| `PROGRESS.md` | Checkpoints and the weekly no-AI signal. |
| `CLAUDE.md` | Rules for Claude Code in this repo: tutor only, no exercise code. |
| `templates/app-repo-CLAUDE.md` | Copy this into the app repository as `CLAUDE.md`. |

## Daily routine

1. Open the week's `README.md` and the lesson in the course doc.
2. Try the task before the reading. Read only if you are stuck or slow.
3. Run a timer. Write your real time in the Actual column.
4. Answer "Check yourself" in the week's `notes.md`.
5. Commit, even if unfinished. Say in the message what you learned or where you stopped.

## Rules

- Weekdays: you type every line. Claude explains, reviews and quizzes. It does not write or fix exercise code.
- Stuck: debug alone for 20 minutes first. Then ask why it broke, not for the fix.
- Documentation is always allowed.
- One feature a week is built with no AI at all.
- Going faster than planned is fine. Never skip "Check yourself".

## Lesson kinds

| Kind | What you do |
| --- | --- |
| Understand | Build a small version once by hand, so you can read, judge and debug the real thing |
| Use | Pick a maintained tool, set it up from its docs, and verify that it works |
| Know | Read enough to recognise the problem and know where to look |

## Never commit

Secrets, `.env` files, or real financial data. This repo may be public. The app repo stays private and holds seed data only.
