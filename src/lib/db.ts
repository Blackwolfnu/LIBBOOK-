import "server-only";

import Database from "better-sqlite3";
import type { Book, Library, Seat } from "@/lib/api";

type LibraryRow = {
  id: number;
  name: string;
  city: string;
  address: string;
  opening_hours: string;
};

type BookRow = {
  id: number;
  title: string;
  author: string;
  library_id: number;
  available_copies: number;
};

type SeatRow = {
  id: number;
  library_id: number;
  seat_code: string;
  available: number;
};

const globalForDb = globalThis as typeof globalThis & {
  libbookDb?: Database.Database;
};

function mapLibrary(row: LibraryRow): Library {
  return {
    id: row.id,
    name: row.name,
    city: row.city,
    address: row.address,
    openingHours: row.opening_hours,
  };
}

function mapBook(row: BookRow): Book {
  return {
    id: row.id,
    title: row.title,
    author: row.author,
    libraryId: row.library_id,
    availableCopies: row.available_copies,
  };
}

function mapSeat(row: SeatRow): Seat {
  return {
    id: row.id,
    libraryId: row.library_id,
    seatCode: row.seat_code,
    available: Boolean(row.available),
  };
}

function createSchema(db: Database.Database) {
  db.exec(`
    CREATE TABLE library (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      city TEXT,
      address TEXT,
      opening_hours TEXT
    );
    CREATE TABLE book (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT,
      author TEXT,
      library_id INTEGER,
      available_copies INTEGER
    );
    CREATE TABLE seat (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      library_id INTEGER,
      seat_code TEXT,
      available INTEGER
    );
  `);
}

function seedData(db: Database.Database) {
  const libraryCount = db.prepare("SELECT COUNT(*) AS count FROM library").get() as {
    count: number;
  };
  if (libraryCount.count > 0) {
    return;
  }

  const insertLibrary = db.prepare(
    "INSERT INTO library (name, city, address, opening_hours) VALUES (?, ?, ?, ?)",
  );
  const insertBook = db.prepare(
    "INSERT INTO book (title, author, library_id, available_copies) VALUES (?, ?, ?, ?)",
  );
  const insertSeat = db.prepare(
    "INSERT INTO seat (library_id, seat_code, available) VALUES (?, ?, ?)",
  );

  const seed = db.transaction(() => {
    const centralId = Number(
      insertLibrary.run(
        "Central Community Library",
        "Tirupati",
        "Main Road, Tirupati",
        "09:00 AM - 08:00 PM",
      ).lastInsertRowid,
    );
    const readerId = Number(
      insertLibrary.run(
        "Readers' Corner",
        "Tirupati",
        "Near Bus Stand, Tirupati",
        "08:00 AM - 09:00 PM",
      ).lastInsertRowid,
    );
    insertLibrary.run(
      "Knowledge Hub",
      "Chittoor",
      "Market Street, Chittoor",
      "09:30 AM - 07:00 PM",
    );

    insertBook.run("Clean Code", "Robert C. Martin", centralId, 3);
    insertBook.run("Effective Java", "Joshua Bloch", centralId, 1);
    insertBook.run("The Alchemist", "Paulo Coelho", readerId, 0);
    insertBook.run("Introduction to Algorithms", "Thomas H. Cormen", readerId, 2);

    for (let i = 1; i <= 20; i += 1) {
      insertSeat.run(centralId, `C-${i}`, i <= 12 ? 1 : 0);
    }
    for (let i = 1; i <= 12; i += 1) {
      insertSeat.run(readerId, `R-${i}`, i <= 5 ? 1 : 0);
    }
  });

  seed();
}

function openDatabase(): Database.Database {
  const db = new Database(":memory:");
  db.pragma("foreign_keys = ON");
  createSchema(db);
  seedData(db);
  return db;
}

export function getDb(): Database.Database {
  if (!globalForDb.libbookDb) {
    globalForDb.libbookDb = openDatabase();
  }
  return globalForDb.libbookDb;
}

export function findLibraries(search = ""): Library[] {
  const db = getDb();
  const trimmed = search.trim();
  if (!trimmed) {
    return (db.prepare("SELECT * FROM library ORDER BY id").all() as LibraryRow[]).map(
      mapLibrary,
    );
  }

  const pattern = `%${trimmed.toLowerCase()}%`;
  return (
    db
      .prepare(
        `SELECT * FROM library
         WHERE LOWER(city) LIKE ? OR LOWER(name) LIKE ?
         ORDER BY id`,
      )
      .all(pattern, pattern) as LibraryRow[]
  ).map(mapLibrary);
}

export function findSeatsByLibraryId(libraryId: number): Seat[] {
  return (
    getDb()
      .prepare("SELECT * FROM seat WHERE library_id = ? ORDER BY id")
      .all(libraryId) as SeatRow[]
  ).map(mapSeat);
}

export function findBooks(query = "", libraryId?: number): Book[] {
  const db = getDb();

  if (libraryId != null) {
    return (
      db
        .prepare("SELECT * FROM book WHERE library_id = ? ORDER BY id")
        .all(libraryId) as BookRow[]
    ).map(mapBook);
  }

  const trimmed = query.trim();
  if (!trimmed) {
    return (db.prepare("SELECT * FROM book ORDER BY id").all() as BookRow[]).map(mapBook);
  }

  const pattern = `%${trimmed.toLowerCase()}%`;
  return (
    db
      .prepare(
        `SELECT * FROM book
         WHERE LOWER(title) LIKE ? OR LOWER(author) LIKE ?
         ORDER BY id`,
      )
      .all(pattern, pattern) as BookRow[]
  ).map(mapBook);
}
