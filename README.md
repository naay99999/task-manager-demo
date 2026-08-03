# Task Manager Demo

A small task manager app used to **teach real-world Git & GitHub team workflow** — Issues, feature branches, Pull Requests, code review, and GitHub Projects.

> This repository is a teaching tool. The app is intentionally simple; the Git history, Issues, and Pull Requests **are** the learning material.

## Stack

- [Next.js](https://nextjs.org) (App Router) + React + TypeScript
- [Prisma 7](https://www.prisma.io) + SQLite (no database server needed)
- Tailwind CSS 4, Biome (lint/format), Bun

## Getting Started

```bash
# 1. Install dependencies
bun install

# 2. Set up environment
cp .env.example .env

# 3. Create the database and generate the Prisma client
bunx --bun prisma migrate dev

# 4. Run the dev server
bun run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Team Workflow

### Branching strategy

```
main                        ← production, protected
└── develop                 ← integration branch, protected
    ├── feature/12-create-task
    ├── fix/23-duplicate-task-on-submit
    └── ...
```

- **Never commit directly to `main` or `develop`** — every change goes through a Pull Request.
- Every piece of work starts from a **GitHub Issue**.
- `hotfix/*` is the only branch type based on `main`; it merges back to both `main` and `develop`.

### Branch naming

Format: `<type>/<issue-number>-<short-description>` (lowercase, kebab-case)

| Prefix      | Use for                              | Example                            |
| ----------- | ------------------------------------ | ---------------------------------- |
| `feature/`  | New functionality                    | `feature/12-create-task`           |
| `fix/`      | Bug fixes (into `develop`)           | `fix/23-duplicate-task-on-submit`  |
| `hotfix/`   | Urgent production fixes (from `main`)| `hotfix/31-login-crash`            |
| `refactor/` | Code changes, same behavior          | `refactor/18-extract-task-service` |
| `chore/`    | Config, tooling, dependencies        | `chore/setup-eslint`               |
| `docs/`     | Documentation only                   | `docs/update-readme`               |

### Commit messages

Follow [Conventional Commits](https://www.conventionalcommits.org):

```
feat: add create task form
fix: prevent duplicate task on double submit
chore: set up prisma with sqlite
docs: add setup instructions to readme
```

### Development flow

1. Pick an Issue → assign yourself → move the card to **In Progress**
2. Create a branch from `develop` (e.g. `feature/12-create-task`)
3. Implement, commit, push
4. Open a Pull Request into `develop` — link the Issue with `Closes #12`
5. Request a review and address feedback
6. Merge → the Issue closes automatically → move the card to **Done**

### Pull Request rules

Every PR must have:

- A clear title (Conventional Commit style)
- A description of **what** changed and **why**
- A linked Issue (`Closes #...`)
- At least one review before merge
