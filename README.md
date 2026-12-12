<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/banner-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="docs/assets/banner-light.svg">
  <img alt="Task Manager — one schema language, end to end" src="docs/assets/banner-light.svg" width="100%">
</picture>

<p align="center">
  <a href="#overview">Overview</a> ·
  <a href="#architecture">Architecture</a> ·
  <a href="#getting-started">Getting started</a> ·
  <a href="#api">API</a> ·
  <a href="#quality">Quality</a> ·
  <a href="#next-steps">Next steps</a>
</p>

<p align="center">
  <a href="https://github.com/Chouaibmoumnii/task-manager/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/Chouaibmoumnii/task-manager/actions/workflows/ci.yml/badge.svg"></a>
</p>

## Overview

A small full-stack task manager for an internal team, written as a technical test. The scope is deliberately narrow — create, complete and delete tasks — so the focus is on how the pieces fit: strict TypeScript on both sides, the same validation language (Zod) on the client and the API, and server state handled by TanStack Query instead of hand-written loading flags.

<img alt="Task Manager board with four tasks, one marked as done" src="docs/assets/screenshot.png" width="100%">

## Features

- Create a task with a title and a description; both are validated before the request leaves the browser and again on the API.
- Mark a task as done, delete it.
- Cache-driven UI: every mutation invalidates the `tasks` query, so the list always reflects the server.
- Clear API errors: `400` with the Zod issues, `404` for unknown ids.

## Stack

| | |
|---|---|
| Web | React 19, TypeScript, Vite, TanStack Query, React Hook Form, Zod |
| API | Node.js, Express 5, TypeScript, Zod |
| Storage | In-memory (by design for the test — see [Next steps](#next-steps)) |
| Tooling | ESLint, `tsc --noEmit`, GitHub Actions |

## Architecture

```mermaid
flowchart LR
  subgraph Web["task-manager-frontend"]
    F["TaskForm<br/>React Hook Form + Zod"] --> Q["TanStack Query<br/>cache · mutations"]
    L["TaskList"] --> Q
  end
  Q -- "HTTP / JSON" --> R["Express router<br/>/tasks"]
  subgraph API["Task-Manager"]
    R --> C["Controller<br/>Zod validation"] --> SV["Service"] --> M[("In-memory store")]
  end
```

```ts
// Task-Manager/src/types/task.ts
type TaskStatus = "pending" | "done";

interface Task {
  id: string;          // uuid v4
  title: string;
  description: string;
  status: TaskStatus;
}
```

## Getting started

Requires Node.js 20+.

```bash
# API — http://localhost:3000
cd Task-Manager
npm install
npm run dev

# Web — http://localhost:5173
cd task-manager-frontend
npm install
npm run dev
```

| Variable | Where | Default |
|---|---|---|
| `PORT` | API | `3000` |
| `VITE_API_URL` | Web | `http://localhost:3000` |

## API

| Method | Path | Body | Responses |
|---|---|---|---|
| `GET` | `/tasks` | — | `200` list of tasks |
| `POST` | `/tasks` | `{ title, description }` | `201` task · `400` validation errors |
| `PATCH` | `/tasks/:id` | `{ status: "pending" \| "done" }` | `204` · `400` · `404` |
| `DELETE` | `/tasks/:id` | — | `204` · `404` |

## Quality

- Both packages compile under `strict` TypeScript; CI runs `tsc --noEmit` on the API and lint + production build on the web app for every push and pull request.
- Validation lives at the boundary on each side, never only in the UI.

## Next steps

- Persist tasks (SQLite or PostgreSQL) behind the existing service interface.
- Share the Zod schemas from a single package instead of two copies.
- API tests with Supertest and component tests with Vitest + Testing Library.
- Authentication and per-user boards.

---

<sub>Built by <a href="https://github.com/Chouaibmoumnii">Chouaib Moumni</a>.</sub>
