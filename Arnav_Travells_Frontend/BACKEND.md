Backend configuration
=====================

The frontend expects the backend base URL to be available as an environment variable named `REACT_APP_API_BASE` (or `REACT_APP_API_URL`). For local development we now default to `http://localhost:3500`.

Development
-----------
Create a `.env.local` file in the project root (this file is typically gitignored) and add:

REACT_APP_API_BASE=http://localhost:3500

Then install dependencies and start the dev server:

```powershell
npm install
npm start
```

Notes
-----
- The file `.env.local` is automatically loaded by Create React App in development. For production, set `REACT_APP_API_BASE` in your deployment environment.
- The codebase uses `src/services/api.js` (axios instance) which reads `process.env.REACT_APP_API_BASE`.
