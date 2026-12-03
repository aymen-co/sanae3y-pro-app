# Sanae3y Pro | صنايعي برو

Home-services app: React Native (Expo) front-end in Arabic (RTL) plus a
Node.js/Express API with a real SQLite database behind it.

The app covers splash, login/registration, home, service categories, a
multi-step service request flow, orders, menu and profile screens. The API
provides phone+password auth (hashed passwords, JWT sessions), service
categories, service requests, orders and the user profile; the screens call
the API instead of relying on static data (with a static fallback so the
offline preview still renders).

## Project layout

```
App.tsx                  app shell and screen switching
src/pages/               app screens (React Native / Expo)
src/api/                 API client, session store, data hooks
src/data/                static fallback data (used when the API is offline)
server/
  index.js               API entry point
  app.js                 Express app factory (used by the tests)
  config.js              env-based configuration
  routes/                route definitions (mounted under /api)
  controllers/           request handlers
  middleware/            auth (JWT), validation, error handling
  db/                    schema, connection, seed data
  tests/                 API tests (node --test)
```

## Requirements

- Node.js >= 22.5 (the API uses the built-in `node:sqlite` driver; no
  native modules or external database server needed).

## Run the API

```bash
npm install
cp .env.example .env    # then edit JWT_SECRET
npm run seed            # categories + a demo user with two sample orders
npm run server          # http://localhost:4000/api
```

The demo account seeded for local development is `+201000000000` /
`password123` (placeholder data only, see `server/db/seed-data.js`).

## Run the app

```bash
npm install
npx expo start
```

Open on a device with Expo Go, or press `w` to run it in the browser.
The app calls the API at `http://localhost:4000` by default. On a physical
device or Android emulator, point it at your computer instead:

```bash
EXPO_PUBLIC_API_URL=http://<your-computer-ip>:4000 npx expo start
```

## Build (web)

```bash
npx expo export --platform web
```

## Tests

```bash
npm test
```

End-to-end tests start the real server on an ephemeral port with an
in-memory database and cover auth, validation, per-user data scoping,
request/order creation and cancellation, and profile updates.

## API overview

| Method | Path                      | Auth | Description                              |
| ------ | ------------------------- | ---- | ---------------------------------------- |
| GET    | /api/health               | -    | Liveness check                           |
| POST   | /api/auth/register        | -    | Create account (name, phone, password)   |
| POST   | /api/auth/login           | -    | Log in, returns a JWT                    |
| GET    | /api/categories           | -    | Service categories                       |
| POST   | /api/requests             | JWT  | New service request (opens an order too) |
| GET    | /api/requests/mine        | JWT  | My service requests                      |
| GET    | /api/requests/:id         | JWT  | One of my requests                       |
| GET    | /api/orders?status=...    | JWT  | My orders (current/completed/canceled)   |
| POST   | /api/orders/:id/cancel    | JWT  | Cancel a current order                   |
| GET    | /api/profile              | JWT  | My profile                               |
| PATCH  | /api/profile              | JWT  | Update my name                           |

Passwords are stored as bcrypt hashes; authenticated endpoints expect an
`Authorization: Bearer <token>` header.

## npm scripts

| Script            | Purpose                                  |
| ----------------- | ---------------------------------------- |
| `npm start`       | Expo dev server                          |
| `npm run server`  | Start the API                            |
| `npm run server:dev` | Start the API with auto-reload        |
| `npm run seed`    | Seed categories + demo data              |
| `npm test`        | Run the API tests                        |
