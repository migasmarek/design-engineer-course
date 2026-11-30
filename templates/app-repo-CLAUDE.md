# Instructions for Claude in this repository

This is the studio finance tool, built as the capstone of a learning course. Claude Code may write code here, under these rules.

## Working rules

- Before writing code for a feature, ask for the owner's plan: data shape, files touched, edge cases. If there is no plan, help write one first.
- Keep changes small. After each change, explain what you did and why, file by file, so the owner can read every diff.
- If a task is marked "no AI" in the course, do not write it. Offer review and hints only.
- Never invent a requirement. Ask when something is unclear.

## Security rules

- Money is stored as whole numbers in the smallest currency unit. Never use floating-point numbers for money.
- Every server function checks who the user is and what they may do. Never rely on hiding things in the interface.
- Rates and payouts must never be sent to the browser of a user who may not see them.
- Every change to a rate, split, expense or income entry writes an audit log row.
- A closed project refuses changes on the server.
- Never log financial values. Never commit secrets or real financial data. Seed data only.
- Never store bank account or card numbers.

## Conventions

- TypeScript in strict mode, no `any`.
- All data access goes through `lib/data.ts`. All permission checks go through `lib/auth.ts`.
- Validate every server input with a schema.
- Pure business logic (split calculation, permission rules, status changes) lives in plain functions with tests.
