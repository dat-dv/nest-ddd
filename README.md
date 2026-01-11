# NestJS DDD Todo App

Học **Domain-Driven Design** với NestJS + MikroORM.

## Tech Stack

- NestJS 11.x
- MikroORM 6.x (SQLite)
- TypeScript

## Structure

```
src/modules/todo/
├── domain/         # Business logic
├── application/    # Use cases
├── infrastructure/ # Database
└── presentation/   # API
```

## Progress

[Xem Commit Tree](./docs/COMMIT_TREE.md)

**Current:** Phase 2.1 - MikroORM Config

## Docs

- [DDD Concepts](./docs/notes/01-ddd-concepts.md)
- [Questions](./docs/notes/QUESTIONS.md)

## Commands

```bash
npm run start:dev
npm run build
npm test
```
