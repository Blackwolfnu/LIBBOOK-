-- Allow the app to book an available seat by marking it occupied.
-- Occupied seats cannot be flipped back through this policy.
grant update (available) on table public.seats to anon, authenticated;

create policy "seats_public_book"
  on public.seats
  for update
  to anon, authenticated
  using (available = true)
  with check (available = false);
