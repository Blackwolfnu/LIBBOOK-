# LIBBOOK – Library Tracking Application

A beginner-friendly full-stack library discovery demo built with Next.js, React, TypeScript, and SQLite.

## Features
- Search sample libraries by name or city
- View sample seat availability for each library
- Search books by title or author and check available copies
- Responsive interface for desktop and mobile

## Technology stack
- Next.js
- React
- TypeScript
- SQLite in-memory database

## Requirements
Install:
1. Node.js 20.9 or later

Check installation in a terminal:
```bash
node -version
npm -version
```

## Run the application
1. Open the `LIBBOOK` folder in VS Code or another editor.
2. Open a terminal in that folder.
3. Install dependencies:
```bash
npm install
```
4. Start the app:
```bash
npm run dev
```
5. Open `http://localhost:3000` in your browser.

The application inserts sample libraries, seats and books into an in-memory SQLite database each time it starts. Changes are not retained after the server stops.

## API endpoints
- `GET /api/libraries` – list all sample libraries
- `GET /api/libraries?search=Tirupati` – search by library name or city
- `GET /api/libraries/1/seats` – view seats for library ID 1
- `GET /api/books` – list all sample books
- `GET /api/books?query=Java` – search by title or author

## Important project scope
This is a demonstration project with sample data. It does not connect to real library systems, use live GPS to locate nearby libraries, reserve seats, or authenticate real users. The seat and book availability shown is seeded demo data. Update the sample records and implement real integrations before describing those capabilities as live features.

## Suggested GitHub repository description
A full-stack library discovery demo built with Next.js and SQLite, featuring library search, seat availability display and book lookup.
