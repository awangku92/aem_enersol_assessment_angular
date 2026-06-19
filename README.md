# AEM Enersol Angular Interview Test - Dashboard App

Angular dashboard with two modules (Sign In and Dashboard) consuming the AEM Enersol demo API.

## Tech stack

- Angular 14 + Angular CLI
- Bootstrap 4 (CSS only)
- ng2-charts (Chart.js v3) for the donut/bar charts
- NPM, Git

## Prerequisites

This project requires **Node.js 18.x**. Angular 14's tooling does not officially support newer Node majors (e.g. v20+/v25). If you use [nvm-windows](https://github.com/coreybutler/nvm-windows) or [nvm](https://github.com/nvm-sh/nvm):

```
nvm install 18.20.4
nvm use 18.20.4
```

## Setup

```
npm install
```

## Running locally

```
npx ng serve --open
```

Navigate to `http://localhost:4200/`. The app redirects to `/login` if you're not authenticated.

## Test credentials

- Username: `user@aemenersol.com`
- Password: `Test@123`

## API

The app calls the live AEM Enersol demo server directly (no local mocking):

- `POST http://test-demo.aemenersol.com/api/account/login`
- `GET http://test-demo.aemenersol.com/api/dashboard` (requires `Authorization: Bearer <token>`)

The base URL is configured in `src/environments/environment.ts` / `environment.prod.ts`.

### CORS note

If `ng serve` hits CORS errors calling the remote demo host, add a `proxy.conf.json` mapping `/api` to `http://test-demo.aemenersol.com` and point `environment.ts` at a relative path for local dev only. This is not needed for a production build, since the deployed static app calls the absolute URL directly from the browser (subject to the remote server's own CORS policy).

## Build

```
npx ng build --configuration production
```

Output is written to `dist/dashboard-app`.
