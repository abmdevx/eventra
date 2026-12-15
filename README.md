<div align="center">

<img src="frontend/public/favicon.svg" alt="Eventra logo" width="72" height="72" />

# Eventra

**A full-stack event registration platform: discover events, reserve your spot, and manage everything with admin controls, owner-assigned access areas and a live audit trail.**

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-7-CA4245?logo=reactrouter&logoColor=white)
![Node](https://img.shields.io/badge/Node.js-20.19%2B-339933?logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-4-000000?logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47A248?logo=mongodb&logoColor=white)
![Gemini](https://img.shields.io/badge/Google_Gemini-AI-8E75B2?logo=googlegemini&logoColor=white)

<br />

<img src="frontend/public/screenshots/00-cover-2400x1350.png" alt="Eventra preview: events, owner dashboard, event management and mobile layout" width="100%" />

</div>

---

## Table of contents

- [Overview](#overview)
- [Preview](#preview)
- [Features](#features)
- [Roles and permissions](#roles-and-permissions)
- [Tech stack](#tech-stack)
- [Getting started](#getting-started)
- [Environment variables](#environment-variables)
- [Available scripts](#available-scripts)
- [Project structure](#project-structure)
- [Pages and routes](#pages-and-routes)
- [How it works](#how-it-works)
- [Documentation](#documentation)

## Overview

Eventra lets people browse upcoming events, register in one click and keep track of their registrations. Behind the
scenes, administrators manage events, users and registrations, but only the areas the **owner** has switched on for them. The owner has a dedicated dashboard for assigning admins and fine-tuning their access, plus an
activity feed that records what admins do.

The repository contains two applications:

- **`frontend/`**: a responsive React single-page app with an Ocean Blue, Electric Cyan and Deep Navy interface.
- **`backend/`**: an Express and MongoDB REST API with JWT authentication, role-based authorization, Swagger
  documentation and Gemini-powered event descriptions.

## Preview

### Sign in and landing page

<table>
  <tr>
    <td width="50%"><img src="frontend/public/screenshots/01-login.png" alt="Sign in page" /><br /><sub><b>Sign in</b></sub></td>
    <td width="50%"><img src="frontend/public/screenshots/02-home.png" alt="Landing page" /><br /><sub><b>Landing page</b></sub></td>
  </tr>
</table>

### Discovering and registering

Search events, filter by upcoming or past, open the details and register in one click. Registrations show their status
and can be cancelled at any time.

<table>
  <tr>
    <td width="50%"><img src="frontend/public/screenshots/03-events.png" alt="Discover events" /><br /><sub><b>Discover events</b></sub></td>
    <td width="50%"><img src="frontend/public/screenshots/04-event-detail.png" alt="Event details" /><br /><sub><b>Event details</b></sub></td>
  </tr>
  <tr>
    <td colspan="2"><p align="center"><img src="frontend/public/screenshots/05-my-registrations.png" alt="My registrations" width="75%" /><br /><sub><b>My registrations</b></sub></p></td>
  </tr>
</table>

### Admin tools

Create, edit and delete events (with AI-written descriptions: lock the title, then generate), manage users and follow
every registration. Each area appears only when the owner has enabled it for that admin.

<table>
  <tr>
    <td width="50%"><img src="frontend/public/screenshots/06-manage-events.png" alt="Manage events" /><br /><sub><b>Manage events</b></sub></td>
    <td width="50%"><img src="frontend/public/screenshots/07-event-form.png" alt="New event form with AI description" /><br /><sub><b>Event form with AI description</b></sub></td>
  </tr>
  <tr>
    <td width="50%"><img src="frontend/public/screenshots/08-user-activity.png" alt="Registrations" /><br /><sub><b>Registrations</b></sub></td>
    <td width="50%"><img src="frontend/public/screenshots/09-users.png" alt="Users" /><br /><sub><b>Users</b></sub></td>
  </tr>
</table>

### Owner dashboard

Promote users to admin and choose which areas each admin manages: events, users and registrations. An enabled area
gives full access to it.

<p align="center">
  <img src="frontend/public/screenshots/10-owner-dashboard.png" alt="Owner dashboard with per-admin permissions" width="85%" />
</p>

## Features

- **Complete registration flow:** browse events, view details, register, review history and cancel, with duplicate and
  capacity checks enforced by the API.
- **Search and filters:** find events by title and switch between all, upcoming and past events.
- **Three roles:** users, admins and a single owner, each with their own protected routes.
- **Simple admin access:** the owner switches on `events`, `users` and/or `registrations` for each admin. An enabled area
  gives full access to it.
- **Audit trail:** the owner sees an activity feed of admin changes, with an append-only record behind it.
- **AI event descriptions:** lock the event title, then generate a description from it with Google Gemini before saving.
- **Secure sessions:** JWT access and refresh tokens, with one shared refresh when several requests expire together.
- **Interactive API docs:** OpenAPI 3.0.3 specification served through Swagger UI.
- **Polished interface:** responsive Ocean Blue and Deep Navy design, toast notifications, loading and empty states and
  confirmation dialogs.

## Roles and permissions

| Role      | What they can do                                                                                          |
| --------- | --------------------------------------------------------------------------------------------------------- |
| **User**  | Browse events, register, cancel their own registrations, edit their profile and change their password    |
| **Admin** | Everything a user can do, plus full access to the areas the owner enabled (events, users, registrations)   |
| **Owner** | Everything above, plus promote or demote admins, choose their areas and review audit data                 |

The first registered account becomes the owner. Setting `OWNER_EMAIL` also promotes that account to owner when it logs
in. The frontend hides areas an admin cannot use, and the backend enforces the same rules on every request.

Admins can only edit or delete **regular users**; they can never change or remove the owner or other admins.

## Tech stack

| Area           | Technology                                           |
| -------------- | ---------------------------------------------------- |
| Frontend       | React 18, Vite, React Router, Tailwind CSS v4, Axios |
| Backend        | Node.js, Express, Mongoose, MongoDB, Zod             |
| Authentication | JSON Web Tokens, bcryptjs, cookies                   |
| Documentation  | Swagger UI, OpenAPI 3.0.3                            |
| AI             | Google Gemini API                                    |

## Getting started

### Requirements

- Node.js 20.19 or newer (or 22.12+) and npm
- A MongoDB database, local or hosted on MongoDB Atlas
- A Google Gemini API key (only needed for AI descriptions)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/abmdevx/eventra.git
cd eventra

# 2. Install everything (the root postinstall also installs backend and frontend)
npm install

# 3. Create the backend environment file and fill in your values
cp backend/.env.example backend/.env

# 4. Optional: create the frontend environment file
cp frontend/.env.example frontend/.env

# 5. Start the backend and frontend together
npm run dev
```

The default local URLs are:

| Service    | URL                                |
| ---------- | ---------------------------------- |
| Frontend   | http://localhost:5173              |
| API        | http://localhost:8000/api/v1       |
| Swagger UI | http://localhost:8000/api-docs     |

To run the servers separately:

```bash
npm run dev --prefix backend
npm run dev --prefix frontend
```

### Production build

```bash
npm run build      # builds the frontend into frontend/dist/
```

## Environment variables

### Backend (`backend/.env`)

| Variable               | Example                             | Purpose                                                  |
| ---------------------- | ----------------------------------- | -------------------------------------------------------- |
| `PORT`                 | `8000`                              | API port                                                 |
| `MONGO_URI`            | `mongodb://127.0.0.1:27017/eventra` | MongoDB connection string                                |
| `FRONT_END_ORIGIN`     | `http://localhost:5173`             | Allowed frontend origin (CORS); must match the frontend  |
| `ACCESS_TOKEN_SECRET`  | long random string                  | Signs access tokens                                      |
| `ACCESS_TOKEN_EXPIRY`  | `1d`                                | Access token lifetime                                    |
| `REFRESH_TOKEN_SECRET` | another long random string          | Signs refresh tokens                                     |
| `REFRESH_TOKEN_EXPIRY` | `30d`                               | Refresh token lifetime                                   |
| `OWNER_EMAIL`          | `owner@example.com`                 | Account promoted to owner on login                       |
| `GEMINI_API_KEY`       | your key                            | Enables AI-generated event descriptions                  |

Generate a secret with:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### Frontend (`frontend/.env`)

| Variable       | Default                        | Purpose                                      |
| -------------- | ------------------------------ | -------------------------------------------- |
| `VITE_API_URL` | `http://localhost:8000/api/v1` | Base URL of the API (no trailing slash)      |

> Never commit `.env` files or real credentials.

## Available scripts

| Command                          | Where | What it does                                    |
| -------------------------------- | ----- | ----------------------------------------------- |
| `npm run dev`                    | root  | Start the backend and frontend together         |
| `npm run build`                  | root  | Build the frontend for production               |
| `npm run dev --prefix backend`   | root  | Start only the API with auto-reload (nodemon)   |
| `npm start --prefix backend`     | root  | Start the API without auto-reload               |
| `npm run dev --prefix frontend`  | root  | Start only the Vite dev server                  |
| `npm run preview --prefix frontend` | root | Serve the production build locally           |

## Project structure

```text
eventra/
├── backend/
│   ├── src/
│   │   ├── config/          # Database and OpenAPI configuration
│   │   ├── controllers/     # Request handlers
│   │   ├── middleware/      # Authentication, admin and validation middleware
│   │   ├── models/          # Mongoose models (user, event, registration, audit log)
│   │   ├── routes/          # API route definitions
│   │   ├── utils/           # API response/error helpers, audit and Gemini helpers
│   │   └── validations/     # Zod request schemas
│   └── README.md            # Backend setup and API reference
├── frontend/
│   ├── public/              # Logo, favicons, web manifest and the screenshots used in this README
│   ├── src/
│   │   ├── api/             # Axios client and endpoint definitions
│   │   ├── components/      # ui/ (design system), shared/, layout/ (shells, route guards)
│   │   │                    #   and one folder per feature: events/, auth/, registrations/, admin/, owner/
│   │   ├── context/         # Authentication and toast state (context and provider)
│   │   ├── hooks/           # useAuth, useToast and the data hooks used by the pages
│   │   ├── pages/           # Every page, grouped by area: auth/, events/, registrations/, admin/, owner/
│   │   └── utils/           # Shared helpers
│   └── README.md            # Frontend setup and architecture
├── package.json             # Root scripts (dev, build)
└── README.md
```

## Pages and routes

| Page                      | Route                   | Access | What it does                                               |
| ------------------------- | ----------------------- | ------ | ---------------------------------------------------------- |
| Home                      | `/`                     | Public | Landing page; shows live upcoming events when signed in    |
| Sign in / Create account  | `/login`, `/register`   | Public | Authentication                                             |
| Events                    | `/events`               | User   | Search and filter events                                   |
| Event details             | `/events/:id`           | User   | Event information, register or cancel                      |
| My registrations          | `/my-registrations`     | User   | Active registrations and personal activity                 |
| Profile                   | `/profile`              | User   | Update details and change password                         |
| Manage events             | `/admin/events`         | Admin  | Create, edit and delete events, generate AI descriptions   |
| Users                     | `/admin/users`          | Admin  | Create, edit and delete users                              |
| Registrations             | `/admin/registrations`  | Admin  | Search registrations, change status, delete                |
| Owner dashboard           | `/owner`                | Owner  | Assign admins and choose their access areas                |
| Admin activity            | `/owner/activity`       | Owner  | Review admin activity and audit records                    |

Admin screens depend on the areas the owner has enabled. Unknown URLs redirect to a 404 page.

## How it works

- **Authentication:** the app loads the current user on start. Authenticated requests send the access token as a Bearer
  token. When a request returns 401, the client refreshes the token once and retries, and parallel failing requests
  share a single refresh.
- **Authorization:** `ProtectedRoute`, `AdminRoute` and `OwnerRoute` guard the pages in the browser, while the API
  middleware enforces role and access-area checks on the server.
- **Validation:** request bodies are checked with Zod schemas on the backend, and the API returns consistent error
  responses the frontend shows as messages.
- **Auditing:** admin event changes are written to an audit log that the owner can review.
- **AI descriptions:** the event form locks the title first. It then calls `POST /events/generate-description` with the
  title, and Gemini returns a draft. Nothing is saved until the admin saves the event.

## Documentation

- [Frontend README](./frontend/README.md)
- [Backend README](./backend/README.md)
- [OpenAPI specification](./backend/src/config/openapi.yaml)