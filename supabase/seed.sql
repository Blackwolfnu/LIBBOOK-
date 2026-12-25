insert into public.libraries (name, city, address, opening_hours, latitude, longitude)
values
  (
    'Tirupati Regional Library',
    'Tirupati',
    'GS Mada Street, Royal Nagar, 517501',
    '08:00 AM - 08:00 PM',
    13.629533,
    79.4178635
  ),
  (
    'Tirupati Central Library',
    'Tirupati',
    'New Balaji Colony, 517501',
    '08:00 AM - 08:00 PM',
    13.6207624,
    79.416301
  ),
  (
    'Chittoor District Central Library',
    'Chittoor',
    'First Floor, Sri Balaji Complex, opposite Raghava Theatre, Mittoor, 517001',
    '08:00 AM - 08:00 PM',
    13.2153589,
    79.1016798
  )
on conflict (name, city) do update
set
  address = excluded.address,
  opening_hours = excluded.opening_hours,
  latitude = excluded.latitude,
  longitude = excluded.longitude;

insert into public.books (title, author, library_id, available_copies)
select v.title, v.author, l.id, v.available_copies
from (
  values
    ('Clean Code', 'Robert C. Martin', 'Tirupati Regional Library', 'Tirupati', 3),
    ('Effective Java', 'Joshua Bloch', 'Tirupati Regional Library', 'Tirupati', 1),
    ('The Alchemist', 'Paulo Coelho', 'Tirupati Central Library', 'Tirupati', 0),
    ('Introduction to Algorithms', 'Thomas H. Cormen', 'Tirupati Central Library', 'Tirupati', 2)
) as v(title, author, library_name, library_city, available_copies)
join public.libraries l
  on l.name = v.library_name and l.city = v.library_city
on conflict (library_id, title, author) do nothing;

insert into public.seats (library_id, seat_code, available)
select l.id, 'C-' || s.num, s.num <= 12
from public.libraries l
cross join generate_series(1, 20) as s(num)
where l.name = 'Tirupati Regional Library' and l.city = 'Tirupati'
on conflict (library_id, seat_code) do nothing;

insert into public.seats (library_id, seat_code, available)
select l.id, 'R-' || s.num, s.num <= 5
from public.libraries l
cross join generate_series(1, 12) as s(num)
where l.name = 'Tirupati Central Library' and l.city = 'Tirupati'
on conflict (library_id, seat_code) do nothing;

insert into public.seats (library_id, seat_code, available)
select l.id, 'D-' || s.num, s.num <= 8
from public.libraries l
cross join generate_series(1, 16) as s(num)
where l.name = 'Chittoor District Central Library' and l.city = 'Chittoor'
on conflict (library_id, seat_code) do nothing;
