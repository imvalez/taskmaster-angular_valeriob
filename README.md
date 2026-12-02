# TaskMaster Angular

TaskMaster Angular is a lightweight task board built with Angular standalone components.
It is designed as a clean portfolio project to demonstrate state management, filtering logic, and local persistence.

## Tech stack

- Angular 20
- TypeScript
- SCSS
- LocalStorage persistence

## Features

- create projects and assign tasks to projects
- set task priority (low, medium, high)
- cycle task status (to do, in progress, done)
- filter by status and search by title/project
- persist app state in browser localStorage

## Requirements

- Node.js 20.19+, 22.12+ or 24+ (LTS recommended)
- npm 10+

## Local development

```bash
npm ci
npm start
```

App URL: `http://localhost:4200`

## Quality checks

```bash
npm run build
npm run test:ci
```

## Open source

- License: MIT (`LICENSE`)
- Contributing guide: `CONTRIBUTING.md`
- Security policy: `SECURITY.md`
- Code of conduct: `CODE_OF_CONDUCT.md`
- Changelog: `CHANGELOG.md`

Maintainer: @valbot
