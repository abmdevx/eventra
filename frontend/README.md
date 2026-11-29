# Eventra Frontend

The frontend is a React single-page application for the Eventra event
registration system. It provides the public event experience, authenticated
user pages, and admin management screens.

## Features

- Browse events and view event details
- Register for events and review registration history
- View separate active registrations and personal activity tabs
- Login, registration, profile editing, and password changes
- Protected user routes and admin-only routes
- Owner dashboard for assigning admins and configuring per-resource CRUD permissions
- Permission-aware event, user, and registration management
- Searchable admin activity feed with permission-controlled status and delete actions
- Automatic access-token refresh using the refresh token
- Toast notifications, loading states, confirmations, and reusable form
  components
- Responsive dark red and black design

## Branding

The Eventra mark is a bold white **E** on a red gradient rounded square with
ticket notches on both sides; the dot beside the middle bar represents a
reserved spot. Brand colours match the `brand-*` Tailwind scale in
`src/index.css` and the wordmark uses the Sora display font.

| Asset | Path | Used for |
| --- | --- | --- |
| Logo (SVG) | `public/eventra-logo.svg` | `<Logo />` component (navbar, login, register) |
| Horizontal logo | `public/eventra-logo-horizontal.svg` | docs, social, README |
| Favicons | `public/favicon.svg`, `favicon.ico`, `favicon-16/32/48.png` | browser tabs |
| Apple touch icon | `public/apple-touch-icon.png` | iOS home screen |
| PWA icons | `public/icon-192.png`, `icon-512.png`, `icon-maskable-512.png` | web app manifest |
| Manifest | `public/site.webmanifest` | install name, theme colour |

Use the reusable component anywhere a logo is needed:

```jsx
import { Logo } from "../components/shared";

<Logo className="h-8 w-8" />
```

## Stack

- React 18
- Vite
- React Router
- Tailwind CSS v4
- Axios

## Setup

From the repository root:

```bash
npm install --prefix frontend
```

Create `frontend/.env` when the backend is not running at the default URL:

```env
VITE_API_URL=http://localhost:8000/api/v1
```

The backend must also allow the frontend origin with
`FRONT_END_ORIGIN=http://localhost:5173`.

## Development and production commands

```bash
# Start the Vite development server
npm run dev

# Create a production build
npm run build

# Preview the production build locally
npm run preview
```

The development server runs at <http://localhost:5173> by default.

## Application structure

```text
src/
├── components/
│   ├── layout/              # App layout, navbar, and route guards
│   └── shared/              # Reusable UI components
├── context/
│   ├── AuthContext.jsx      # Authentication and current-user state
│   └── ToastContext.jsx     # Global notifications
├── lib/
│   ├── api.js               # Axios client and API error handling
│   ├── endpoints.js         # Grouped backend endpoint calls
│   └── format.js            # Display formatting helpers
├── pages/
│   ├── auth/                # Login and registration
│   ├── user/                # Authenticated user pages
│   ├── admin/               # Admin dashboard screens and event form
│   ├── owner/               # Owner dashboard and audit screens
│   └── ...                  # Common pages such as Home and NotFound
├── App.jsx                  # Application routes
├── index.css                # Tailwind import and application theme
└── main.jsx                 # React entry point
```

## API integration

The API client uses `VITE_API_URL`, defaulting to
`http://localhost:8000/api/v1`. Authenticated requests send the access token
from local storage as a Bearer token and include credentials for refresh and
logout cookies.

The backend must be running before using login, events, or registrations. See
the [backend README](../backend/README.md) for database and API setup.

## Roles and registration behavior

Admins use the same participant features as regular users: they can browse
events, register for events, cancel their own registrations, and review their
personal registration history.

Owner-only screens are available for administrator assignment, CRUD permission
configuration, and admin audit activity. Admin screens are rendered according
to the permissions granted by the owner:

- Events: read, create, update, and delete controls appear independently.
- Users: admins can create and update user details, in addition to read and
  delete access.
- User activity: admins can view registrations, update their status, and
  delete registrations according to their assigned permissions.

The backend enforces every permission independently, even when a frontend
control is hidden.

## Screenshots

Product screenshots are available in [`public/screenshots`](./public/screenshots).
