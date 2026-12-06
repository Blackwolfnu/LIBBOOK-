# LIBBOOK – Library Tracking Application

A beginner-friendly full-stack library discovery demo built with Java, Spring Boot, HTML, CSS and JavaScript.

## Features
- Search sample libraries by name or city
- View sample seat availability for each library
- Search books by title or author and check available copies
- Responsive interface for desktop and mobile

## Technology stack
- Java 17
- Spring Boot
- Spring Data JPA
- H2 in-memory database
- HTML5, CSS3 and JavaScript
- Maven

## Requirements
Install:
1. Java Development Kit (JDK) 17 or later
2. Maven 3.6+ (or use an IDE with Maven support)

Check installation in a terminal:
```bash
java -version
mvn -version
```

## Run the application
1. Extract the ZIP file.
2. Open the extracted `LIBBOOK` folder in VS Code or IntelliJ IDEA.
3. Open a terminal in that folder.
4. Run:
```bash
mvn spring-boot:run
```
5. Open `http://localhost:8080` in your browser.

The application inserts sample libraries, seats and books into an in-memory H2 database each time it starts. Changes are not retained after the server stops.

## API endpoints
- `GET /api/libraries` – list all sample libraries
- `GET /api/libraries?search=Tirupati` – search by library name or city
- `GET /api/libraries/1/seats` – view seats for library ID 1
- `GET /api/books` – list all sample books
- `GET /api/books?query=Java` – search by title or author

## Important project scope
This is a demonstration project with sample data. It does not connect to real library systems, use live GPS to locate nearby libraries, reserve seats, or authenticate real users. The seat and book availability shown is seeded demo data. Update the sample records and implement real integrations before describing those capabilities as live features.

## Suggested GitHub repository description
A full-stack library discovery demo built with Java Spring Boot, HTML, CSS and JavaScript, featuring library search, seat availability display and book lookup.
