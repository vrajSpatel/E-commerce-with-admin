# Sole Supply

An online sneaker store with a separate admin panel: a Next.js storefront and a React admin app, both backed by one Express API and MongoDB.

> Work in progress. Screenshots, the full feature list and the data model diagram are added at the end of the build.

## Tech stack

| Part | Technology |
| --- | --- |
| Storefront (`client/`) | Next.js (App Router), React, Tailwind CSS |
| Admin panel (`admin/`) | React, Vite, React Router, Tailwind CSS |
| API (`server/`) | Node.js, Express, Mongoose |
| Database | MongoDB |

## Project structure

```
client/   Next.js storefront     http://localhost:3000
admin/    React admin panel      http://localhost:5173/admin/
server/   Express API            http://localhost:5050/api
```

Both frontends send their `/api/...` requests through their own dev server to the Express API (Next.js rewrites, Vite proxy), so the browser only ever talks to one origin.

## Quick start

You need Node.js 22+ and MongoDB running locally (or a MongoDB Atlas connection string).

```bash
npm run install:all
cp server/.env.example server/.env
cp client/.env.example client/.env
npm run seed
```

`npm run seed` deletes and refills the store's data: 5 categories, 30 products, an admin (from `ADMIN_EMAIL` / `ADMIN_PASSWORD`), a demo customer (`demo@example.com` / `demo12345`) and 50 sample orders from the last 30 days.

Then start each app in its own terminal:

```bash
npm run dev:server
npm run dev:client
npm run dev:admin
```

Check http://localhost:5050/api/health. You should see `"status": "ok"`.

- Storefront: http://localhost:3000 (log in as the demo customer)
- Admin panel: http://localhost:5173/admin/ (log in with `ADMIN_EMAIL` / `ADMIN_PASSWORD`)

In development both apps run on `localhost`, and browsers share cookies across ports, so logging in on one app logs you in on the other too.

## Environment variables

**server/.env**

| Name | What it's for |
| --- | --- |
| `PORT` | Port the API listens on (default 5050) |
| `MONGODB_URI` | MongoDB connection string |
| `ADMIN_EMAIL` | Email of the admin account created by `npm run seed` |
| `ADMIN_PASSWORD` | Password of that admin account (8+ characters) |
| `LOW_STOCK_THRESHOLD` | Products with this many pairs or fewer are highlighted as low stock in the admin panel (default 5) |
| `SESSION_SECRET` | Long random string used to sign login cookies. Generate one with `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"` |

**client/.env**

| Name | What it's for |
| --- | --- |
| `API_URL` | Where the Express API runs |

## Roadmap

Known gaps and planned work are listed in [incomplete.md](incomplete.md).
