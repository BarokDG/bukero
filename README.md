# Bukero

Bukero is a full-stack application with a Next.js client and a Python server.

## Project Structure

- `apps/client` — frontend application
- `apps/server` — backend service

## Getting Started

### Client

```bash
cd apps/client
npm install
npm run dev
```

### Server

```bash
cd apps/server
uv sync
uv run python src/main.py
```

## Tech Stack

- Frontend: Next.js, React, TypeScript, Tailwind CSS
- Backend: Python, FastAPI-style server structure
