# HubCord

A companion web application for a Discord community server, built as the final exam project for the Frontend Programming course at EPICODE.

HubCord gives the community a public home outside of Discord itself: a resource library curated by staff, a discussion forum open to all members, and a live view of server activity pulled directly from Discord.

## Features

- **Public homepage** — community overview, live Discord member/online count (via the real Discord Widget API), and a staff team section pulled dynamically from registered staff accounts.
- **Resource library** — browsable, searchable (debounced), and filterable by category, with pagination. Staff can create, edit, and delete entries from a dedicated dashboard.
- **Forum** — threaded discussions with nested comments. Any logged-in user can start a thread and comment; authors can edit/delete their own threads and comments; staff can moderate any thread or comment.
- **Fake authentication** — login against a mock user table, with two roles (`member`, `staff`) that unlock different views and permissions across the app. Session persists via `localStorage`.
- **Role-based routing** — protected routes redirect unauthenticated or under-privileged users automatically (e.g. `/dashboard` is staff-only, `/profile` requires login).
- **4 controlled, validated forms** — Login, Library item (create/edit), Thread (create/edit), Comment.

## Tech stack

- **React 19** + **Vite**
- **React Router v7** — routing, nested routes, dynamic `:id` params, protected route wrapper
- **Redux Toolkit** — global state via slices; `createAsyncThunk` for all async/API logic (built on redux-thunk)
- **Axios** — HTTP client
- **Tailwind CSS v4** + **DaisyUI v5** — styling
- **json-server v1** — mock REST backend (users, library items, categories, forum threads, comments)
- **Discord Widget API** — real external API, live server stats on the homepage

## Project structure

```
src/
├── api/              # axios calls — the only layer that knows endpoint/query shapes
├── app/               # Redux store + typed hooks
├── components/
│   ├── layout/        # Navbar, Footer, DashboardSidebar
│   └── ui/             # Spinner, EmptyState, Pagination, Modal
├── features/           # one folder per domain: auth, library, forum, discordStats, team
│   └── <domain>/
│       ├── <domain>Slice.js
│       ├── <domain>Thunks.js
│       └── ...reusable feature components (forms, cards)
├── hooks/               # useDebounce, usePagination
├── pages/               # route-level components, grouped by domain
│   ├── library/
│   ├── forum/
│   └── dashboard/        # staff-only management screens
├── routes/               # AppRouter.jsx
└── utils/                 # validators.js
```

## Running the project

### Prerequisites

- Node.js (v22.12+ recommended — required by `json-server` v1)
- npm

### 1. Install dependencies

```bash
npm install
```

### 2. Set up environment variables

Create a `.env` file in the project root:

```
VITE_DISCORD_GUILD_ID=81384788765712384
```

This must be a Discord server with **Server Widget enabled** (Server Settings → Widget). The default value above points to Discord's own public API server for testing; replace it with your own server's ID if you have one.

### 3. Start the mock backend

In one terminal:

```bash
npx json-server --watch json-server/db.json --port 3001
```

### 4. Start the dev server

In a second terminal:

```bash
npm run dev
```

The app will be available at the URL Vite prints (typically `http://localhost:5173`).

### Demo accounts

| Username | Password | Role |
|---|---|---|
| `staffmember` | `staff123` | staff |
| `modstaff` | `staff123` | staff |
| `regularuser` | `member123` | member |

## Notes on json-server v1 (beta)

This project uses `json-server@1.0.0-beta`, which changed several conventions from the widely-documented v0.x:
- Pagination uses `_page` + `_per_page` (not `_limit`), and wraps results in `{ data, items, pages, ... }` instead of returning a bare array with an `X-Total-Count` header.
- Descending sort uses a `-` prefix (`_sort=-createdAt`) instead of a separate `_order` param.
- Text search uses colon-operator syntax (`title:contains=value`).
- Auto-generated IDs for `POST`-created records are non-numeric strings, not sequential integers — the app treats all entity IDs as opaque strings for this reason.

## Known limitations
- Authentication is intentionally fake (per assignment spec) — passwords are stored in plaintext in the mock database and compared client-side. Not representative of production practice.
- The Discord Widget API only exposes servers with the widget setting enabled and only returns a subset of members (those with "Show current activity" visible).
