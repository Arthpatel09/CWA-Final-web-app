# CRUD + Prisma Patch (Drop‑in)

This repository now includes a preconfigured Prisma setup for persisting
output data to a SQLite database. To get up and running locally or
inside Docker, follow the steps below.

## After moving the files (one‑time setup on your machine)

```bash
cd assignment_2_solution_updated

# install prisma dependencies (keeps your existing deps)
npm i -E prisma @prisma/client

# create SQLite DB schema locally
npx prisma generate
npx prisma db push
```

## Run locally (no Docker)

```bash
npm run dev
# then test
curl http://localhost:3000/api/outputs
```

## Build + run with Docker

```bash
# from the parent folder that contains assignment_2_solution_updated/
docker build -t cwa-escape-room:latest assignment_2_solution_updated

# persist DB file between runs (recommended)
docker run -p 3000:3000 -v "$(pwd)/assignment_2_solution_updated/prisma:/app/prisma" cwa-escape-room:latest
```

You now have full CRUD API backed by SQLite:

- `POST /api/outputs`
- `GET /api/outputs`
- `GET /api/outputs/:id`
- `PUT /api/outputs/:id`
- `DELETE /api/outputs/:id`

Example usage:

```bash
curl -X POST http://localhost:3000/api/outputs \
  -H "Content-Type: application/json" \
  -d '{"tasks":["bug"],"inputs":{"bug":"clicked"}}'
```