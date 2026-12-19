# LIBBOOK Frontend

Next.js UI for the LIBBOOK library discovery demo.

## Requirements
- Node.js 20 or later
- The Spring Boot backend running on `http://localhost:8080`

## Setup
```bash
npm install
```

Copy `.env.example` to `.env.local` if needed:

```
BACKEND_URL=http://localhost:8080
```

## Run
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). API calls to `/api/*` are rewritten to the backend URL.

See the root [README](../README.md) for the full two-process run flow.
