# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Full-stack spa service display website for Yes Beauty Spas. Fetches service data from STX Cloud (external booking system) and presents it on a React frontend. Monorepo with separate `frontend/` and `backend/` packages.

## Commands

Run these from within their respective subdirectories.

### Frontend (`cd frontend`)
```bash
npm run dev      # Vite dev server on port 5173
npm run build    # tsc + vite build
npm run lint     # ESLint
npm run preview  # Preview production build
```

### Backend (`cd backend`)
```bash
npm run dev      # ts-node-dev with hot reload on port 3000
npm run build    # tsc compile to dist/
npm start        # Run compiled dist/server.js
```

There are no automated tests in this project.

## Architecture

### Data Flow

1. **STX Cloud → Backend**: `GET /api/update/` triggers a fetch from the STX Cloud API, parses the response, and writes to `backend/src/data/services.json`.
2. **Backend → Frontend**: `backend/src/lib/serviceStore.ts` loads `services.json` into memory on startup. Fastify routes in `backend/src/routes/services.ts` serve filtered subsets.
3. **Frontend**: `frontend/src/api/services.ts` calls the backend. Pages display results via the `ItemCard` component.

### Backend

- **Framework**: Fastify 5 with `@fastify/cors`
- **No database** — services persisted as `backend/src/data/services.json`, loaded into in-memory store at startup
- **Routes**:
  - `GET /api/services/` — all services
  - `GET /api/services/facial`, `/api/services/head-spa`, `/api/services/massage`, `/api/services/lash-brows` — category-filtered
  - `GET /api/services/facial/signature|advanced|luxury` — subcategory-filtered
  - `GET /api/update/` — pulls fresh data from STX Cloud and repopulates the store

### Frontend

- **Stack**: React 19, React Router 7, Vite, Tailwind CSS 4, TypeScript
- **API base URL** is hardcoded in `frontend/src/api/url.ts` as `http://10.0.0.146:3000/api/services` (local network IP — change this for production)
- **Routes**: `/` Home, `/facial`, `/headspa`, `/lashes`, `/massage`
- Pages fetch their category endpoint on mount and render a grid of `ItemCard` components

### Service Parsing

`backend/src/routes/fetchServices.ts` transforms the raw STX Cloud schema into `Service` objects. Description strings from STX encode structured data using delimiters (`~`, `@`, `#`) to separate tags, subcategory labels, and usage tags — see that file for the parsing logic before modifying service fields.

### TypeScript Interfaces

Shared-by-convention (not a shared package): `frontend/src/definitions/` mirrors `backend/src/types/serviceResponseDefinitions.ts`. Keep these in sync manually when changing the `Service` interface.
