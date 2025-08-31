# Arnav Travells FullStack

Unified monorepo for frontend (React) and backend (Express + MongoDB).

## Structure
- `Arnav_Travells_Frontend` – React app
- `Arnav_Travels-Backend-` – Express API

## Install
```
npm install
```
This installs deps for both workspaces.

## Development
Backend on 3500, frontend on 3000:
```
npm run dev
```
Or separately:
```
npm run dev:backend
npm run dev:frontend
```

## Build frontend
```
npm run build:frontend
```

## Tests (backend)
```
npm run test:backend
```

## Environment
Frontend: `Arnav_Travells_Frontend/.env` (REACT_APP_API_URL=http://localhost:3500)
Backend: `Arnav_Travels-Backend-/.env` (DATABASE_URL=..., JWT_SECRET=..., ADMIN_KEY=...)

## Deployment
You can deploy backend & frontend separately or build frontend and serve static build via any host. For single-repo platforms (e.g. Render, Railway):
- Backend: set root dir to `Arnav_Travels-Backend-` and start command `npm run start` inside that workspace.
- Frontend: optionally separate service pointing to `Arnav_Travells_Frontend` with build command `npm run build` and publish `build` folder.

## Git
This repo now houses both codebases. Commit from root; workspace-aware scripts manage each package.
