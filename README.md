# Book-Radar – Library Tracking Application

A beginner-friendly full-stack library discovery demo built with Next.js, React, TypeScript, and Supabase (PostgreSQL).

## Features
- Search real public libraries in Tirupati and Chittoor by name or city
- Open Google Maps directions to each library
- View sample seat availability and book an available seat
- Search books by title or author, check available copies, and reserve a book
- Review current bookings and full seat/book history with times, including a filter for a specific library
- Responsive interface for desktop and mobile
- Language switcher for English (default), Telugu, and Hindi
- Email + password accounts (sign up, email confirmation, sign in, sign out, forgot/reset password, account page) powered by Supabase Auth

## Accounts setup (Supabase dashboard)
1. **Authentication → Providers → Email**: keep it enabled. "Confirm email" can be on (recommended) or off.
2. **Authentication → URL Configuration**: set *Site URL* to your app URL (e.g. `http://localhost:3000`) and add `http://localhost:3000/auth/callback` (and your production URL's `/auth/callback`) to *Redirect URLs*.
3. Optional: set `NEXT_PUBLIC_SITE_URL` in `.env.local` so email links always use that URL.

Pages: `/about`, `/contact`, `/terms`, and `/privacy` (available before and after sign-in), `/signup`, `/login`, `/forgot-password`, `/reset-password`, `/account` and `/bookings` (signed-in only). Creating an account requires agreeing to the Terms and Conditions and Privacy Disclaimer. The header language switcher supports English (default), Telugu, and Hindi, and remembers the choice in a cookie. Contact email: `yadagil168@nspremium.com`. `src/proxy.ts` refreshes the session cookie and redirects guests away from `/account` and `/bookings`.

## Technology stack
- Next.js
- React
- TypeScript
- Supabase (PostgreSQL)

## Requirements
Install:
1. Node.js 20.9 or later
2. A Supabase project

Check installation in a terminal:
```bash
node -version
npm -version
```

## Database setup
Schema migrations and sample seed SQL live in `supabase/`:
- [supabase/migrations/20261222095139_create_libbook_schema.sql](supabase/migrations/20261222095139_create_libbook_schema.sql) – creates `libraries`, `books`, and `seats` tables with foreign keys, constraints, indexes, read-only public grants, and RLS policies.
- [supabase/migrations/20261225140000_real_library_locations.sql](supabase/migrations/20261225140000_real_library_locations.sql) – adds map coordinates and replaces the sample library names with Tirupati Regional Library, Tirupati Central Library, and Chittoor District Central Library.
- [supabase/migrations/20261226180000_allow_seat_booking.sql](supabase/migrations/20261226180000_allow_seat_booking.sql) – lets the app mark an available seat as occupied when someone books it. Run this in the Supabase SQL editor if booking fails.
- [supabase/migrations/20261230160000_create_bookings.sql](supabase/migrations/20261230160000_create_bookings.sql) – creates personal seat and book bookings with timestamps, history, and library filters. Run this in the Supabase SQL editor if My bookings cannot load.
- [supabase/seed.sql](supabase/seed.sql) – seeds those libraries, plus sample books and seats. Run it after the migrations.

If the live database still shows the old sample names, run the second migration in the Supabase SQL editor. The app can only read library rows, so it cannot rename them itself.

## Environment variables
Copy `.env.example` to `.env.local` and fill in your Supabase project URL and publishable key:
```bash
NEXT_PUBLIC_SUPABASE_URL=https://<project-ref>.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=<your-publishable-key>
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

## API endpoints
- `GET /api/libraries` – list all sample libraries
- `GET /api/libraries?search=Tirupati` – search by library name or city
- `GET /api/libraries/1/seats` – view seats for library ID 1
- `POST /api/libraries/1/seats/12/book` – book seat ID 12 at library ID 1 (signed in)
- `POST /api/libraries/1/books/3/book` – reserve book ID 3 at library ID 1 (signed in)
- `GET /api/bookings` – list the signed-in user's bookings
- `GET /api/bookings?libraryId=1` – list that user's bookings at library ID 1
- `POST /api/bookings/4/end` – cancel a seat booking or return a reserved book
- `GET /api/books` – list all sample books
- `GET /api/books?query=Java` – search by title or author

## Important project scope
Library names, addresses, and map pins are the real public libraries in Tirupati and Chittoor. Seat counts and book copies are still sample data. Signed-in users can book a seat or reserve a book, then review current bookings and full history with times on `/bookings` or on a library page. The app does not connect to a live library catalogue. Accounts use Supabase Auth.

## Suggested GitHub repository description
A full-stack library discovery demo built with Next.js and Supabase, featuring library search, seat availability display and book lookup.
