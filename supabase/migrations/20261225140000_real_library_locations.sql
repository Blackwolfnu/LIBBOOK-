-- Store map coordinates so directions open the real library pin.
alter table public.libraries
  add column if not exists latitude double precision,
  add column if not exists longitude double precision;

-- Replace the sample library names and addresses with the public libraries
-- people can actually visit in Tirupati and Chittoor. Books and seats stay
-- attached because the library ids do not change.
update public.libraries
set
  name = 'Tirupati Regional Library',
  city = 'Tirupati',
  address = 'GS Mada Street, Royal Nagar, 517501',
  opening_hours = '08:00 AM - 08:00 PM',
  latitude = 13.629533,
  longitude = 79.4178635
where id = 1
   or (name = 'Central Community Library' and city = 'Tirupati');

update public.libraries
set
  name = 'Tirupati Central Library',
  city = 'Tirupati',
  address = 'New Balaji Colony, 517501',
  opening_hours = '08:00 AM - 08:00 PM',
  latitude = 13.6207624,
  longitude = 79.416301
where id = 2
   or (name = 'Readers'' Corner' and city = 'Tirupati');

update public.libraries
set
  name = 'Chittoor District Central Library',
  city = 'Chittoor',
  address = 'First Floor, Sri Balaji Complex, opposite Raghava Theatre, Mittoor, 517001',
  opening_hours = '08:00 AM - 08:00 PM',
  latitude = 13.2153589,
  longitude = 79.1016798
where id = 3
   or (name = 'Knowledge Hub' and city = 'Chittoor');

-- The Chittoor library had no sample seats.
insert into public.seats (library_id, seat_code, available)
select l.id, 'D-' || s.num, s.num <= 8
from public.libraries l
cross join generate_series(1, 16) as s(num)
where l.name = 'Chittoor District Central Library' and l.city = 'Chittoor'
on conflict (library_id, seat_code) do nothing;
