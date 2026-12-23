# JobBoard UI

A job search and application tracking web application built
with Angular 22 and TypeScript.

This project demonstrates modern Angular development practices,
including reactive state management, REST API integration,
form validation, routing, and automated testing.

## Features

- Job catalog with search and filtering
- Job details pages
- Favorites with localStorage persistence
- Job application tracking
- Application status management
- Create, edit, and delete applications
- Reactive forms with custom validators
- Demo authentication and route guards
- Loading, error, and empty states
- HTTP API integration

## Tech Stack

- Angular 22
- TypeScript
- Angular Signals
- RxJS
- Angular Router
- Reactive Forms
- HttpClient
- Vitest
- JSON Server
- HTML5 & CSS3

## Architecture

The project uses a feature-based architecture:

```text
src/app/
├── core/
│   ├── api/
│   └── auth/
├── features/
│   ├── jobs/
│   ├── applications/
│   ├── favorites/
│   ├── auth/
│   └── profile/
└── shared/
```

Business logic, application state, API services,
and UI components are separated for maintainability.

## Getting Started

### Install dependencies

```bash
npm install
```

### Start the mock API

In the mock API directory, run:

```bash
npm install
npx json-server db.json --port 3001
```

### Start the Angular application

```bash
npx ng serve --proxy-config proxy.conf.json
```

Open http://localhost:4200 in your browser.

## Testing

The project includes 47 passing automated tests
across 16 test files.

Test coverage includes:

- Favorites store
- Job filtering
- HTTP requests and error handling
- Application CRUD API
- Reactive form validation
- Duplicate submission prevention
- Component initialization

Run tests:

```bash
npm test -- --watch=false
```

## Production Build

```bash
npm run build
```

Build artifacts are generated in the `dist/` directory.

## Limitations

- The backend uses JSON Server for development purposes.
- Authentication is implemented in demo mode.
- A production backend and server-side authorization
  are not implemented.
- Direct navigation to application editing may require
  previously loaded application data.

## Author

Roman Bezshyiko

Developed as a portfolio project to practice modern
Angular development.