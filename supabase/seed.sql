insert into public.libraries (name, city, address, opening_hours)
values
  ('Central Community Library', 'Tirupati', 'Main Road, Tirupati', '09:00 AM - 08:00 PM'),
  ('Readers'' Corner', 'Tirupati', 'Near Bus Stand, Tirupati', '08:00 AM - 09:00 PM'),
  ('Knowledge Hub', 'Chittoor', 'Market Street, Chittoor', '09:30 AM - 07:00 PM')
on conflict (name, city) do nothing;

insert into public.books (title, author, library_id, available_copies)
select v.title, v.author, l.id, v.available_copies
from (
  values
    ('Clean Code', 'Robert C. Martin', 'Central Community Library', 'Tirupati', 3),
    ('Effective Java', 'Joshua Bloch', 'Central Community Library', 'Tirupati', 1),
    ('The Alchemist', 'Paulo Coelho', 'Readers'' Corner', 'Tirupati', 0),
    ('Introduction to Algorithms', 'Thomas H. Cormen', 'Readers'' Corner', 'Tirupati', 2)
) as v(title, author, library_name, library_city, available_copies)
join public.libraries l
  on l.name = v.library_name and l.city = v.library_city
on conflict (library_id, title, author) do nothing;

insert into public.seats (library_id, seat_code, available)
select l.id, 'C-' || s.num, s.num <= 12
from public.libraries l
cross join generate_series(1, 20) as s(num)
where l.name = 'Central Community Library' and l.city = 'Tirupati'
on conflict (library_id, seat_code) do nothing;

insert into public.seats (library_id, seat_code, available)
select l.id, 'R-' || s.num, s.num <= 5
from public.libraries l
cross join generate_series(1, 12) as s(num)
where l.name = 'Readers'' Corner' and l.city = 'Tirupati'
on conflict (library_id, seat_code) do nothing;
