# Eventra frontend

> Part of the Eventra project. See the [main README](../README.md) for the full preview and project overview.

<p align="center">
  <img src="public/screenshots/00-cover-2400x1350.png" alt="Eventra preview" width="100%" />
</p>

The web app for Eventra: a responsive single-page application where people discover events and register, and where
admins and the owner manage events, users and registrations. It is built with React 18, Vite, React
Router, Tailwind CSS v4 and Axios, with an Ocean Blue, Electric Cyan and Deep Navy design system.

## Highlights

- **Complete registration flow:** browse and search events, view details, register, review history and cancel
- **Role-based interface:** separate user, admin and owner areas, with route guards in the browser and the same rules
  enforced by the API
- **Simple admin access:** the events, users and registrations areas appear independently, based on what the owner
  has enabled for that admin
- **Owner tools:** assign admins, switch their access areas on or off, and review admin activity
- **AI event descriptions:** lock the title in the event form, then generate a description with Google Gemini (through the API)
- **Smooth sessions:** the access token is refreshed automatically on a 401, and parallel requests share one refresh
- **Polished feedback:** toast notifications, skeleton loading, empty and error states, confirmation dialogs and
  reusable form components
- **Responsive and accessible:** works from phone to desktop, with keyboard-friendly dialogs, tabs and navigation

## Requirements

Node.js 20.19+ (or 22.12+) and the Eventra backend running (default `http://localhost:8000`). See the
[backend README](../backend/README.md) for database and API setup.

## Getting started

From the repository root:

```bash
npm install --prefix frontend
cp frontend/.env.example frontend/.env      # optional
npm run dev --prefix frontend               # http://localhost:5173
```

Or, from inside `frontend/`:

```bash
npm install
npm run dev
```

The backend must allow the frontend origin with `FRONT_END_ORIGIN=http://localhost:5173`.

## Environment variables

| Variable       | Default                        | Purpose                                 |
| -------------- | ------------------------------ | --------------------------------------- |
| `VITE_API_URL` | `http://localhost:8000/api/v1` | Base URL of the API (no trailing slash) |

## Commands

Run these from the `frontend/` folder.

| Command           | What it does                      |
| ----------------- | --------------------------------- |
| `npm run dev`     | Start the dev server              |
| `npm run build`   | Build for production into `dist/` |
| `npm run preview` | Serve the production build locally |

## Project structure

The frontend uses a flat, role-based layout: every page lives in `pages/`, every hook in `hooks/`, and every component
in `components/`, where components are grouped into one folder per category or feature.

```text
src/
├── api/
│   ├── client.js            # Axios instance, token storage, refresh-on-401, error normalisation
│   └── endpoints.js         # Grouped API calls (users, events, registrations, health)
├── components/
│   ├── ui/                  # Design-system primitives: Button, Input, Select, Textarea, Modal, ConfirmDialog,
│   │                        #   Card, Badge, Alert, Tabs, Table, Avatar, SearchInput, Skeleton, EmptyState, Icons
│   ├── shared/              # Generic product components: Logo, StatCard, StatusBadge, RoleBadge
│   ├── layout/              # AppLayout + Navbar + Footer (public/member shell), DashboardLayout (staff sidebar),
│   │                        #   route guards, navigation config, PageHeader, Container
│   ├── events/              # EventCard, EventStatusBadge, DateChip, HeroSection, HowItWorks, UpcomingEvents
│   ├── auth/                # AuthShell
│   ├── registrations/       # RegistrationPanel, RegistrationRow, ActivityRow
│   ├── admin/               # EventForm, UserFormModal
│   └── owner/               # AccessCard
├── context/                 # AuthContext (session, permissions) and ToastContext (notifications): context + provider only
├── hooks/                   # useAuth, useToast (read the contexts) · useAsyncData, useDocumentTitle, useLogout,
│                            #   useEvents, useEventRegistration, useMyRegistrations, useAdminEvents, useAdminUsers,
│                            #   useAdminRegistrations, useAdminAccess
├── pages/
│   ├── Home.jsx, NotFound.jsx
│   ├── auth/                # Login, Register, Profile
│   ├── events/              # Events, EventDetail
│   ├── registrations/       # MyRegistrations
│   ├── admin/               # AdminEvents, AdminUsers, AdminRegistrations
│   └── owner/               # OwnerDashboard, OwnerActivity
├── utils/                   # cn, format (dates, initials), events (timeframes, sorting), access (admin areas)
├── App.jsx                  # Routes
├── index.css                # Design tokens and base styles
└── main.jsx                 # Entry point
```

**Where things go:** global state lives in `context/` (only auth and toasts), and components read it through the `useAuth` and
`useToast` hooks in `hooks/`. Pages go in `pages/` (in the subfolder for their area), hooks go in `hooks/`, and components go in
the `components/` folder for their category. Each component folder has an `index.js`, so import from the folder, for
example `import { EventCard } from "../components/events"`. Pages stay thin: data loading and actions live in hooks.

## Design system

Colours, type, radii and shadows are centralised in `src/index.css` in three layers:

1. **Raw palette:** `navy-*`, `ocean-*` and `cyan-*` scales (brand values: Deep Navy `#102C46`, Ocean Blue `#1479B8`,
   Electric Cyan `#19B5D1`).
2. **Semantic tokens:** CSS variables such as `--c-canvas`, `--c-surface`, `--c-ink`, `--c-line`, `--c-primary`,
   `--c-accent` and the status colours.
3. **Tailwind mapping:** `@theme inline` exposes them as utilities (`bg-canvas`, `text-ink`, `border-line`,
   `bg-primary`, `text-accent` ...).

Components use semantic names only, never raw palette steps or `white`/`black` (except on Deep Navy surfaces). Because
of that, a dark theme is a matter of overriding the `--c-*` variables; a starting scaffold exists under
`:root[data-theme="dark"]` but is not wired to a toggle and has not been visually tuned.

**Colour roles.** Deep Navy gives structure (hero, sidebar, footer, date chips). Ocean Blue is the interactive colour
(buttons, links, active states). Electric Cyan is a sparing accent (focus glow, active-nav marker, hero highlight).
Success, warning and error colours are reserved for real states (confirmed, pending, cancelled, deleted).

**Contrast.** Some specified colours are too light for small text on white, so text uses darker steps of the same hues:

| Colour (as specified)            | On white | Used for                                      | Text uses          |
| -------------------------------- | -------- | --------------------------------------------- | ------------------ |
| Secondary text `#718395`         | 3.9:1    | Icons, placeholders (`ink-muted`)             | `ink-soft #5A6D80` |
| Electric Cyan `#19B5D1`          | 2.5:1    | Accents and fills; text only on Deep Navy     | `accent-ink`       |
| Warning `#D99A35` / Error `#D95F65` | 2.4 / 3.6:1 | Fills, borders, dots                     | `*-ink` variants   |
| Ocean Blue `#1479B8`             | 4.7:1    | Buttons (white text), links use `primary-ink` | -                  |

## Reusable hooks

| Hook                         | Purpose                                                                          |
| ---------------------------- | -------------------------------------------------------------------------------- |
| `useAuth`                    | Read the signed-in user, permissions and auth actions (from `AuthContext`)       |
| `useToast`                   | Show success, error and info notifications (from `ToastContext`)                 |
| `useAsyncData`               | Load data with loading / error state, silent reload and stale-response protection |
| `useEvents`, `useEvent`      | Events list and single event                                                     |
| `useMyRegistrations`         | Signed-in user's registrations and cancel                                        |
| `useEventRegistration`       | Register / cancel for one event                                                  |
| `useAdminEvents`, `useAdminUsers`, `useAdminRegistrations`, `useAdminAccess` | Management actions with permission handling and toasts |
| `useLogout`, `useDocumentTitle` | Logout flow and per-screen page titles                                       |

## Accessibility

Skip-to-content links, one consistent `:focus-visible` ring, labelled form controls with error and hint wiring,
dialogs with focus trap / focus return / Escape, keyboard-navigable tabs, `aria-live` toasts, table captions and
reduced-motion support.

## Pages

| Page                     | Route                  | Access | What it does                                             |
| ------------------------ | ---------------------- | ------ | -------------------------------------------------------- |
| Home                     | `/`                    | Public | Landing page; shows live upcoming events when signed in  |
| Sign in / Create account | `/login`, `/register`  | Public | Authentication                                           |
| Events                   | `/events`              | User   | Search by title or location; filter by time (`?q=`, `?when=`) |
| Event details            | `/events/:id`          | User   | Event information, register or cancel                    |
| My registrations         | `/my-registrations`    | User   | Registrations and personal activity tabs                 |
| Profile                  | `/profile`             | User   | Update details and change password                       |
| Manage events            | `/admin/events`        | Admin  | Create, edit, delete events and generate AI descriptions |
| Users                    | `/admin/users`         | Admin  | Create, edit and delete users                            |
| Registrations            | `/admin/registrations` | Admin  | Search registrations, change status, delete              |
| Owner dashboard          | `/owner`               | Owner  | Assign admins and choose their access areas              |
| Admin activity           | `/owner/activity`      | Owner  | Review admin activity                                    |

Unknown URLs redirect to `/404`. Signed-out visitors who open a protected page are sent to `/login` and returned to it
(including any search query) after signing in.

The API only serves events to signed-in users, so the landing page shows a sign-in prompt to visitors instead of event
cards.

## Roles and permissions

Admins use the same participant features as users: they can browse events, register, cancel their own registrations
and see their own history. Admin screens then appear according to the areas the owner enabled. An enabled area gives full access to it:

- **Events:** create, edit and delete events, and generate descriptions.
- **Users:** create, edit and delete regular users. Admins cannot change or delete the owner or other admins.
- **Registrations:** view registrations, update their status and delete them.

The backend enforces every rule independently, even when a control is hidden in the interface.

## API integration

The API client in `src/api/client.js` uses `VITE_API_URL` and groups every call in `src/api/endpoints.js` (users, events,
registrations and health). Authenticated requests send the access token from local storage as a Bearer token and
include credentials for the cookies used by refresh and logout.

When a request returns 401, the client refreshes the access token once and retries. Requests that fail at the same
time share that single refresh. Failed requests become a consistent error with the status and field messages, which the
pages show as toasts or inline alerts.

## Branding

The Eventra mark is a bold white **E** on a Deep Navy to Ocean Blue rounded square with ticket notches on both sides; the
Electric Cyan dot beside the middle bar represents a reserved spot. Wordmark and headings use Plus Jakarta Sans, body
text uses Inter (both loaded from Google Fonts in `index.html`).

| Asset           | Path                                                        | Used for                           |
| --------------- | ----------------------------------------------------------- | ---------------------------------- |
| Logo            | `public/eventra-logo.svg`                                   | `<Logo />` (navbar, sidebar, auth) |
| Horizontal logo | `public/eventra-logo-horizontal.svg`                        | Docs and social images             |
| Favicons        | `public/favicon.svg`, `favicon.ico`, `favicon-16/32/48.png` | Browser tabs                       |
| Apple icon      | `public/apple-touch-icon.png`                               | iOS home screen                    |
| PWA icons       | `public/icon-192.png`, `icon-512.png`, `icon-maskable-512.png` | Web app manifest                |
| Manifest        | `public/site.webmanifest`                                   | Install name and theme colour      |

```jsx
import { Logo } from "../components/shared";

<Logo className="h-8 w-8" withWordmark />
```

## Screenshots

Product screenshots are in [`public/screenshots/`](./public/screenshots).

| Screen                   | File                                |
| ------------------------ | ----------------------------------- |
| Sign in                  | `01-login.png`                      |
| Landing page             | `02-home.png`                       |
| Discover events          | `03-events.png`                     |
| Event details            | `04-event-detail.png`               |
| My registrations         | `05-my-registrations.png`           |
| Manage events            | `06-manage-events.png`              |
| Event form               | `07-event-form.png`                 |
| Registrations            | `08-user-activity.png`              |
| Users                    | `09-users.png`                      |
| Owner dashboard          | `10-owner-dashboard.png`            |

The screenshots were rendered from the real components using sample data, so they show layout and styling rather than a
live database.