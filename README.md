# Library-API

A small REST API boilerplate written in Node.js and TypeScript that uses MongoDB for persistence. This repository contains a minimal project structure to get started quickly with development using `pnpm` and an optional Docker Compose setup for MongoDB.

**Tech stack:** Node.js, TypeScript, Express, MongoDB, pnpm, Docker (optional)

**Status:** Initial scaffold — basic routing and MongoDB connection are implemented.

## Quick Start

Prerequisites:
- Node.js (v16+ recommended)
- pnpm
- Docker & Docker Compose (optional, to run MongoDB locally)

1. Install dependencies

```bash
pnpm install
```

2. Configure environment variables

Create a `.env` file in the project root (or set environment variables) with the following example values:

```
PORT=3000
PUBLIC_PATH=public
MONGO_URL=mongodb://localhost:27017
MONGO_DB_NAME=library_db
```

3. Start MongoDB (optional)

```bash
docker-compose up -d
```

4. Run the app in development

```bash
pnpm run dev
```

## Project Structure

- `src/app.ts` — application entry: connects to MongoDB and starts the server
- `src/config/envs.ts` — environment variables used by the app (`PORT`, `PUBLIC_PATH`, `MONGO_URL`, `MONGO_DB_NAME`)
- `src/data/mongo/mongo.connection.ts` — MongoDB connection helper
- `src/presentation/server.ts` — Express server wrapper
- `src/presentation/routes.ts` — application routes (currently contains a basic `/api/auth` placeholder)
- `mongo/` — bundled MongoDB data files (used by `docker-compose`)
- `docker-compose.yaml` — optional service definition to run MongoDB locally

## Routes

The project currently exposes a simple placeholder route:

- `GET /api/auth` — returns a placeholder JSON response (`App Router Auth`).

Add your routes under `src/presentation/routes.ts`.

## Environment

Environment variables are declared and validated in `src/config/envs.ts`. Ensure `MONGO_URL` and `MONGO_DB_NAME` are set before starting the server.

## Contributing

This is an early-stage project. Feel free to open issues or pull requests. Suggested next steps:
- Implement real authentication and user endpoints
- Add models and repositories for Books, Authors, Loans, etc.
- Add unit and integration tests

## License

This project is licensed under the terms in the `LICENSE` file (MIT).

