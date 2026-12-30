-- Personal seat and book bookings, with a full timed history.
-- Run this in the Supabase SQL editor if bookings fail with a setup message.

create table if not exists public.bookings (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  library_id bigint not null references public.libraries (id) on delete cascade,
  kind text not null check (kind in ('seat', 'book')),
  seat_id bigint references public.seats (id) on delete set null,
  book_id bigint references public.books (id) on delete set null,
  status text not null default 'active' check (status in ('active', 'cancelled', 'returned')),
  booked_at timestamptz not null default now(),
  ended_at timestamptz,
  constraint bookings_kind_target check (
    (kind = 'seat' and seat_id is not null and book_id is null)
    or (kind = 'book' and book_id is not null and seat_id is null)
  ),
  constraint bookings_ended_when_inactive check (
    (status = 'active' and ended_at is null)
    or (status <> 'active' and ended_at is not null)
  )
);

create unique index if not exists bookings_active_seat_idx
  on public.bookings (seat_id)
  where status = 'active' and kind = 'seat';

create unique index if not exists bookings_active_user_book_idx
  on public.bookings (user_id, book_id)
  where status = 'active' and kind = 'book';

create index if not exists bookings_user_booked_at_idx
  on public.bookings (user_id, booked_at desc);

create index if not exists bookings_library_id_idx
  on public.bookings (library_id);

alter table public.bookings enable row level security;

revoke all on table public.bookings from public, anon, authenticated;
grant select on table public.bookings to authenticated;

drop policy if exists "bookings_own_read" on public.bookings;
create policy "bookings_own_read"
  on public.bookings
  for select
  to authenticated
  using (user_id = auth.uid());

create or replace function public.book_library_seat(p_library_id bigint, p_seat_id bigint)
returns public.bookings
language plpgsql
security definer
set search_path = public
as $$
declare
  v_user uuid := auth.uid();
  v_seat public.seats;
  v_booking public.bookings;
begin
  if v_user is null then
    raise exception 'Sign in to book a seat.' using errcode = '42501';
  end if;

  select * into v_seat
  from public.seats
  where id = p_seat_id and library_id = p_library_id
  for update;

  if not found then
    raise exception 'Seat not found.' using errcode = 'P0002';
  end if;

  if not v_seat.available then
    raise exception 'This seat is already occupied.' using errcode = 'P0001';
  end if;

  update public.seats
  set available = false
  where id = p_seat_id;

  insert into public.bookings (user_id, library_id, kind, seat_id, status)
  values (v_user, p_library_id, 'seat', p_seat_id, 'active')
  returning * into v_booking;

  return v_booking;
end;
$$;

create or replace function public.book_library_book(p_library_id bigint, p_book_id bigint)
returns public.bookings
language plpgsql
security definer
set search_path = public
as $$
declare
  v_user uuid := auth.uid();
  v_book public.books;
  v_booking public.bookings;
begin
  if v_user is null then
    raise exception 'Sign in to reserve a book.' using errcode = '42501';
  end if;

  select * into v_book
  from public.books
  where id = p_book_id and library_id = p_library_id
  for update;

  if not found then
    raise exception 'Book not found.' using errcode = 'P0002';
  end if;

  if v_book.available_copies <= 0 then
    raise exception 'No copies of this book are available.' using errcode = 'P0001';
  end if;

  if exists (
    select 1
    from public.bookings
    where user_id = v_user
      and book_id = p_book_id
      and status = 'active'
  ) then
    raise exception 'You already have this book reserved.' using errcode = 'P0001';
  end if;

  update public.books
  set available_copies = available_copies - 1
  where id = p_book_id;

  insert into public.bookings (user_id, library_id, kind, book_id, status)
  values (v_user, p_library_id, 'book', p_book_id, 'active')
  returning * into v_booking;

  return v_booking;
end;
$$;

create or replace function public.end_library_booking(p_booking_id bigint)
returns public.bookings
language plpgsql
security definer
set search_path = public
as $$
declare
  v_user uuid := auth.uid();
  v_booking public.bookings;
begin
  if v_user is null then
    raise exception 'Sign in to update a booking.' using errcode = '42501';
  end if;

  select * into v_booking
  from public.bookings
  where id = p_booking_id and user_id = v_user
  for update;

  if not found then
    raise exception 'Booking not found.' using errcode = 'P0002';
  end if;

  if v_booking.status <> 'active' then
    raise exception 'This booking has already ended.' using errcode = 'P0001';
  end if;

  if v_booking.kind = 'seat' then
    if v_booking.seat_id is not null then
      update public.seats
      set available = true
      where id = v_booking.seat_id;
    end if;

    update public.bookings
    set status = 'cancelled', ended_at = now()
    where id = p_booking_id
    returning * into v_booking;
  else
    if v_booking.book_id is not null then
      update public.books
      set available_copies = available_copies + 1
      where id = v_booking.book_id;
    end if;

    update public.bookings
    set status = 'returned', ended_at = now()
    where id = p_booking_id
    returning * into v_booking;
  end if;

  return v_booking;
end;
$$;

revoke all on function public.book_library_seat(bigint, bigint) from public, anon;
revoke all on function public.book_library_book(bigint, bigint) from public, anon;
revoke all on function public.end_library_booking(bigint) from public, anon;

grant execute on function public.book_library_seat(bigint, bigint) to authenticated;
grant execute on function public.book_library_book(bigint, bigint) to authenticated;
grant execute on function public.end_library_booking(bigint) to authenticated;
