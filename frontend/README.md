# Eventra frontend

> Part of the Eventra project. See the [main README](../README.md) for the full preview and project overview.

<p align="center">
  <img src="public/screenshots/00-cover-2400x1350.png" alt="Eventra preview" width="100%" />
</p>

The web app for Eventra: a responsive single-page application where people discover events and register, and where
admins and the owner manage events, users and registrations. It is built with React 18, Vite, React
Router, Tailwind CSS v4 and Axios, with a dark red and black design.

## Highlights

- **Complete registration flow:** browse and search events, view details, register, review history and cancel
- **Role-based interface:** separate user, admin and owner areas, with route guards in the browser and the same rules
  enforced by the API
- **Simple admin access:** the events, users and registrations areas appear independently, based on what the owner
  has enabled for that admin
- **Owner tools:** assign admins, switch their access areas on or off, and review admin activity
- **AI event descriptions:** lock the title in the event form, then generate a description with Google Gemini (through the API)
- **Smooth sessions:** the access token is refreshed automatically on a 401, and parallel requests share one refresh
- **Polished feedback:** toast notifications, loading and empty states, confirmation dialogs and reusable form
  components
- **Responsive:** works from phone to desktop

## Requirements

Node.js 20+ and the Eventra backend running (default `http://localhost:8000`). See the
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

```text
src/
├── components/
│   ├── layout/      # AppLayout, Navbar and route guards (Protected, Admin, Owner)
│   └── shared/      # Button, Input, Select, Modal, Badge, EventCard, dialogs and states
├── context/         # AuthContext (current user) and ToastContext (notifications)
├── lib/             # api.js (Axios client), endpoints.js (grouped API calls), format.js
├── pages/
│   ├── auth/        # Login and Register
│   ├── user/        # Events, EventDetail, MyRegistrations, Profile
│   ├── admin/       # AdminEvents, EventForm, AdminUsers, AdminRegistrations
│   ├── owner/       # OwnerDashboard and OwnerActivity
│   └── ...          # Home and NotFound
├── App.jsx          # Routes
├── index.css        # Tailwind import and theme
└── main.jsx         # Entry point
```

## Pages

| Page                     | Route                  | Access | What it does                                             |
| ------------------------ | ---------------------- | ------ | -------------------------------------------------------- |
| Home                     | `/`                    | Public | Landing page                                             |
| Sign in / Create account | `/login`, `/register`  | Public | Authentication                                           |
| Events                   | `/events`              | User   | Search events and filter by all, upcoming or past        |
| Event details            | `/events/:id`          | User   | Event information, register or cancel                    |
| My registrations         | `/my-registrations`    | User   | Registrations and personal activity tabs                 |
| Profile                  | `/profile`             | User   | Update details and change password                       |
| Manage events            | `/admin/events`        | Admin  | Create, edit, delete events and generate AI descriptions |
| Users                    | `/admin/users`         | Admin  | Create, edit and delete users                            |
| User activity            | `/admin/registrations` | Admin  | Search registrations, change status, delete              |
| Owner dashboard          | `/owner`               | Owner  | Assign admins and choose their access areas              |
| Admin activity           | `/owner/activity`      | Owner  | Review admin activity                                    |

Unknown URLs redirect to `/404`.

## Roles and permissions

Admins use the same participant features as users: they can browse events, register, cancel their own registrations
and see their own history. Admin screens then appear according to the areas the owner enabled. An enabled area gives full access to it:

- **Events:** create, edit and delete events, and generate descriptions.
- **Users:** create, edit and delete regular users. Admins cannot change or delete the owner or other admins.
- **User activity:** view registrations, update their status and delete them.

The backend enforces every rule independently, even when a control is hidden in the interface.

## API integration

The API client in `src/lib/api.js` uses `VITE_API_URL` and groups every call in `src/lib/endpoints.js` (users, events,
registrations and health). Authenticated requests send the access token from local storage as a Bearer token and
include credentials for the cookies used by refresh and logout.

When a request returns 401, the client refreshes the access token once and retries. Requests that fail at the same
time share that single refresh. Failed requests become a consistent error with the status and field messages, which the
pages show as toasts or inline alerts.

## Branding

The Eventra mark is a bold white **E** on a red gradient rounded square with ticket notches on both sides; the dot
beside the middle bar represents a reserved spot. Brand colors match the `brand-*` scale in `src/index.css`, and the
wordmark uses the Sora display font.

| Asset           | Path                                                        | Used for                           |
| --------------- | ----------------------------------------------------------- | ---------------------------------- |
| Logo            | `public/eventra-logo.svg`                                   | `<Logo />` (navbar, login, register) |
| Horizontal logo | `public/eventra-logo-horizontal.svg`                        | Docs and social images             |
| Favicons        | `public/favicon.svg`, `favicon.ico`, `favicon-16/32/48.png` | Browser tabs                       |
| Apple icon      | `public/apple-touch-icon.png`                               | iOS home screen                    |
| PWA icons       | `public/icon-192.png`, `icon-512.png`, `icon-maskable-512.png` | Web app manifest                |
| Manifest        | `public/site.webmanifest`                                   | Install name and theme color       |

```jsx
import { Logo } from "../components/shared";

<Logo className="h-8 w-8" />
```

## Screenshots

Product screenshots are in [`screenshots/`](./screenshots).

| Screen                   | File                                |
| ------------------------ | ----------------------------------- |
| Sign in                  | `01-login.png`                      |
| Landing page             | `02-home.png`                       |
| Discover events          | `03-events.png`                     |
| Event details            | `04-event-detail.png`               |
| My registrations         | `05-my-registrations.png`           |
| Manage events            | `06-manage-events.png`              |
| Event form               | `07-event-form.png`                 |
| User activity            | `08-user-activity.png`              |
| Users                    | `09-users.png`                      |
| Owner dashboard          | `10-owner-dashboard.png`            |
