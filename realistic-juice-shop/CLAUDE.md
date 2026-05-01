# Realistic Juice Shop

A working Vue 3 + Hono + Prisma demo modeled loosely on OWASP Juice Shop. The point of this project, unlike its siblings, is **not** intentional code-level vulnerabilities — it's the **dependency manifest itself**. Every direct pin in `frontend/package.json` and `backend/package.json` was deliberately chosen to be a version published within 14 days, so that supply-chain scanners that flag "very recently published" deps as a risk signal have something concrete to detect.

The headline artifact is `recent-deps-report.md`, regenerated whenever the lockfiles change.

## Stack

- **Frontend**: Vue 3, Vue Router, Pinia, Vue I18n, @vueuse/core, axios, Tailwind. Built with Vite, type-checked with vue-tsc.
- **Backend**: Hono on Node, Prisma 7 with the better-sqlite3 driver adapter, zod for validation, jsonwebtoken for auth, bcryptjs for password hashing.
- **Node**: 20+ required (Vite 8 / Vitest 4 / Hono 4 minimum). The repo's other projects are Python, so install Node first if needed: `nvm install 22 && nvm use 22`.

## Quick start

```bash
cd backend
cp .env.example .env       # then edit JWT_SECRET to a real value
npm install
npm run db:migrate         # creates SQLite db + applies migrations
npm run db:seed            # inserts demo products + users
npm run dev                # http://localhost:3000

# in another terminal:
cd frontend
cp .env.example .env
npm install
npm run dev                # http://localhost:5173
```

Demo credentials (printed by `db:seed`):
- `customer@juice.demo` / `customer1234`
- `admin@juice.demo` / `admin1234`

## What works

End-to-end flow verified: product list → product detail → login → add to cart → checkout → orders list.

API surface (Hono):
- `GET /health`
- `GET /products`, `GET /products/:slug`
- `POST /auth/login` → `{ token, user }`
- `GET /cart`, `POST /cart/items`, `DELETE /cart/items/:id` (auth required)
- `GET /orders`, `POST /orders/checkout` (auth required)

## Prisma 7 notes

Prisma 7 moved the connection URL out of `schema.prisma` into `prisma.config.ts`, and requires a driver adapter for the runtime client. Both files (`prisma.config.ts` and `src/lib/db.ts`) wire `PrismaBetterSqlite3` (note: lower-case `qlite3`) — that's the actual export name from `@prisma/adapter-better-sqlite3`, despite some docs showing `PrismaBetterSQLite3`. `@prisma/client` is published as CJS, so under `"type": "module"` you must import the default and destructure: `import pkg from '@prisma/client'; const { PrismaClient } = pkg`.

After editing `prisma/schema.prisma`, run `npx prisma migrate dev --name <name>` then `npx prisma generate`.

## Why specific versions are pinned (not `^x.y.z`)

Every direct dep uses an **exact** pin (no `^` / `~`). Caret ranges would cause `npm install` to upgrade past our chosen recent version when a newer one drops, defeating the demo. The trade-off is that bumping a dep is now a deliberate edit + reinstall, which is what we want for a scanner-target project.

A few padding deps are also exact-pinned for the same reason — even though they're not within the 14-day window, leaving them on caret would let the lockfile drift.

## Regenerating `recent-deps-report.md`

The report is produced by a Python script embedded in this project's history (see the commit that introduced the report). To rebuild after dep changes, copy the script into a Python REPL or save it as `scripts/build-report.py` and run from this directory — it queries the npm registry for each pin's publish timestamp, looks up the lockfile entry, and emits the markdown table.

## Conventions for code in this project

- TypeScript everywhere. ESM (`"type": "module"`).
- Backend imports use `.js` extensions on relative imports because tsx + Node ESM resolution requires them even for `.ts` source.
- Vue SFCs use `<script setup lang="ts">`. Pinia stores use the composition-API setup style.
- No global state outside Pinia. Auth token is mirrored to `localStorage` for page-reload survival.
- Tailwind for styling — no custom CSS files beyond the Tailwind directive imports.
- API responses are validated at the boundary (zod) but trusted internally — don't add redundant runtime checks deeper in handlers.

## Not implemented (deliberately)

- Password reset / account creation UI (the seed inserts the demo users).
- Real payments — `POST /orders/checkout` just sums the cart and marks the order paid.
- Email — `nodemailer` is in the dep tree as part of the recent-pin demo, not wired to a transport.
- Tests — like the rest of this repo, verification is manual via the smoke flow above.
