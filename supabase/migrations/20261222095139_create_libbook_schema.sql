create table public.libraries (
  id bigint generated always as identity primary key,
  name text not null,
  city text not null,
  address text not null,
  opening_hours text not null,
  created_at timestamptz not null default now(),
  constraint libraries_name_city_key unique (name, city)
);

create table public.books (
  id bigint generated always as identity primary key,
  title text not null,
  author text not null,
  library_id bigint not null references public.libraries (id) on delete cascade,
  available_copies integer not null default 0 check (available_copies >= 0),
  created_at timestamptz not null default now(),
  constraint books_library_title_author_key unique (library_id, title, author)
);

create index books_library_id_idx on public.books (library_id);

create table public.seats (
  id bigint generated always as identity primary key,
  library_id bigint not null references public.libraries (id) on delete cascade,
  seat_code text not null,
  available boolean not null default true,
  created_at timestamptz not null default now(),
  constraint seats_library_code_key unique (library_id, seat_code)
);

alter table public.libraries enable row level security;
alter table public.books enable row level security;
alter table public.seats enable row level security;

revoke all on table public.libraries, public.books, public.seats from public, anon, authenticated;
grant select on table public.libraries, public.books, public.seats to anon, authenticated;

create policy "libraries_public_read"
  on public.libraries for select
  to anon, authenticated
  using (true);

create policy "books_public_read"
  on public.books for select
  to anon, authenticated
  using (true);

create policy "seats_public_read"
  on public.seats for select
  to anon, authenticated
  using (true);
