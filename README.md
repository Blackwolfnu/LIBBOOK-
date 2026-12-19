# LIBBOOK – Library Tracking Application

A beginner-friendly library discovery demo with a Spring Boot API and a Next.js frontend.

## Features
- Search sample libraries by name or city
- View sample seat availability for each library
- Search books by title or author and check available copies
- Responsive interface for desktop and mobile

## Repository layout
- `backend/` – Java 17 / Spring Boot API, Spring Data JPA, and the H2 in-memory database
- `frontend/` – Next.js App Router UI

Both apps live in this repository for now. They can later move to individual repos because each folder already builds and runs on its own. The frontend talks to the backend only over HTTP.

## Technology stack
### Backend
- Java 17
- Spring Boot
- Spring Data JPA
- H2 in-memory database
- Maven

### Frontend
- Next.js
- React
- TypeScript

## Requirements
Install:
1. Java Development Kit (JDK) 17 or later
2. Maven 3.6+ (or use an IDE with Maven support)
3. Node.js 20 or later

Check installation in a terminal:
```bash
java -version
mvn -version
node -version
npm -version
```

## Run the application
Start the backend and frontend in separate terminals.

1. Start the API:
```bash
cd backend
mvn spring-boot:run
```
The API listens on `http://localhost:8080`.

2. Start the UI:
```bash
cd frontend
npm install
npm run dev
```
The UI listens on `http://localhost:3000`.

3. Open `http://localhost:3000` in your browser.

Optional environment variables:
- `FRONTEND_ORIGIN` – backend CORS origin, default `http://localhost:3000`
- `BACKEND_URL` – frontend rewrite target, default `http://localhost:8080`

The backend inserts sample libraries, seats and books into an in-memory H2 database each time it starts. Changes are not retained after the server stops. The H2 console is available at `http://localhost:8080/h2-console`.

## API endpoints
- `GET /api/libraries` – list all sample libraries
- `GET /api/libraries?search=Tirupati` – search by library name or city
- `GET /api/libraries/1/seats` – view seats for library ID 1
- `GET /api/books` – list all sample books
- `GET /api/books?query=Java` – search by title or author

The Next.js app rewrites `/api/*` to the backend, so the UI can keep calling those same paths.

## Important project scope
This is a demonstration project with sample data. It does not connect to real library systems, use live GPS to locate nearby libraries, reserve seats, or authenticate real users. The seat and book availability shown is seeded demo data. Update the sample records and implement real integrations before describing those capabilities as live features.

## Suggested GitHub repository description
A library discovery demo with a Java Spring Boot API and a Next.js frontend, featuring library search, seat availability display and book lookup.
