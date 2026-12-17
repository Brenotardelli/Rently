-- Simulated stays do not consume shared hotel inventory.
create schema rently_private;
revoke all on schema rently_private from public, anon, authenticated;
grant usage on schema rently_private to authenticated;

create table public.bookings (
  user_id uuid not null references auth.users on delete cascade,
  reference text not null check (reference ~ '^RNT-[A-F0-9]{16}$'),
  room_id bigint not null references public.rooms,
  check_in date not null,
  check_out date not null check (check_out > check_in and isfinite(check_out) and isfinite(check_in)),
  guests integer not null check (guests between 1 and 4),
  total numeric(14,2) not null check (total > 0),
  currency text not null check (currency = 'EUR'),
  imported boolean not null default false,
  created_at timestamptz not null default now(),
  cancelled_at timestamptz,
  primary key(user_id, reference)
);
create index bookings_room_idx on public.bookings(room_id);
create table public.favorites (
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  property_id bigint not null references public.properties on delete cascade,
  primary key(user_id, property_id)
);
create index favorites_property_idx on public.favorites(property_id);
alter table public.bookings enable row level security;
alter table public.favorites enable row level security;
revoke all on public.bookings, public.favorites from public, anon, authenticated;
grant select on public.bookings, public.favorites to authenticated;
grant insert(property_id), delete on public.favorites to authenticated;
create policy read_own_bookings on public.bookings for select to authenticated
  using (user_id = (select auth.uid()));
create policy own_favorites on public.favorites for all to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

create function public.travel_data() returns jsonb language sql stable security invoker
set search_path = '' as $$
  select jsonb_build_object(
    'favorites', coalesce((select jsonb_agg(property_id order by property_id) from public.favorites where user_id = auth.uid()), '[]'),
    'trips', coalesce((select jsonb_agg(jsonb_build_object(
      'reference', b.reference, 'propertyId', p.id, 'propertyName', p.name,
      'destination', d.name, 'imageUrl', p.image_url, 'roomName', r.name,
      'breakfastIncluded', r.breakfast_included, 'checkIn', b.check_in,
      'checkOut', b.check_out, 'guests', b.guests, 'total', b.total,
      'currency', b.currency, 'cancelled', b.cancelled_at is not null
    ) order by b.created_at desc)
    from public.bookings b join public.rooms r on r.id = b.room_id
    join public.properties p on p.id = r.property_id
    left join public.destinations d on d.id = p.destination_id
    where b.user_id = auth.uid()), '[]')
  );
$$;

-- Only the private routines may write bookings. Derive the owner from the JWT.
create function rently_private.book_stay(
  p_reference text, p_room bigint, p_start date, p_end date, p_guests integer, p_total numeric
) returns numeric language plpgsql security definer set search_path = '' as $$
declare
  owner_id uuid := auth.uid();
  selected public.rooms%rowtype;
  actual numeric;
  existing public.bookings%rowtype;
begin
  if owner_id is null then raise exception 'Sign in required'; end if;
  select * into selected from public.rooms where id = p_room for share;
  if not found or not selected.available or p_guests > selected.max_guests
     or p_start < current_date or p_end <= p_start or not isfinite(p_end) then
    raise exception 'Invalid stay';
  end if;
  actual := (p_end - p_start) * selected.price_per_night;
  if actual is distinct from p_total then raise exception 'Price changed'; end if;
  insert into public.bookings(user_id, reference, room_id, check_in, check_out, guests, total, currency)
    values(owner_id, p_reference, p_room, p_start, p_end, p_guests, actual, selected.currency)
    on conflict do nothing;
  select * into strict existing from public.bookings where user_id = owner_id and reference = p_reference;
  if existing.cancelled_at is not null or existing.imported or
    (existing.room_id, existing.check_in, existing.check_out, existing.guests, existing.total)
    is distinct from (p_room, p_start, p_end, p_guests, actual) then
    raise exception 'Reference conflict';
  end if;
  return actual;
end;
$$;

create function rently_private.cancel_stay(p_reference text) returns void
language plpgsql security definer set search_path = '' as $$
begin
  update public.bookings set cancelled_at = coalesce(cancelled_at, now())
    where user_id = auth.uid() and reference = p_reference and check_in > current_date;
  if not found then raise exception 'Cannot cancel this booking'; end if;
end;
$$;

-- Legacy demo history is explicitly marked and never overrides a server booking.
create function rently_private.import_travel(p_trips jsonb, p_favorites bigint[]) returns void
language plpgsql security definer set search_path = '' as $$
declare
  owner_id uuid := auth.uid();
  item jsonb;
  room public.rooms%rowtype;
begin
  if owner_id is null then raise exception 'Sign in required'; end if;
  for item in select value from jsonb_array_elements(p_trips) loop
    select * into strict room from public.rooms
      where property_id = (item->>'propertyId')::bigint
      order by (name = item->>'roomName') desc nulls last, price_per_night, id limit 1;
    insert into public.bookings(user_id,reference,room_id,check_in,check_out,guests,total,currency,imported,cancelled_at)
    values(owner_id, item->>'reference', room.id, (item->>'checkIn')::date, (item->>'checkOut')::date,
      (item->>'guests')::integer, (item->>'total')::numeric, item->>'currency', true,
      case when (item->>'cancelled')::boolean then now() end)
    on conflict do nothing;
    if not exists (select 1 from public.bookings where user_id = owner_id and reference = item->>'reference'
        and imported and room_id = room.id and check_in = (item->>'checkIn')::date and check_out = (item->>'checkOut')::date
        and total = (item->>'total')::numeric and guests = (item->>'guests')::integer) then
      raise exception 'Import conflict';
    end if;
  end loop;
  insert into public.favorites(user_id,property_id) select owner_id, unnest(p_favorites) on conflict do nothing;
end;
$$;

create function public.book_stay(p_reference text, p_room bigint, p_start date, p_end date, p_guests integer, p_total numeric)
returns numeric language sql security invoker set search_path = '' as $$
  select rently_private.book_stay(p_reference,p_room,p_start,p_end,p_guests,p_total);
$$;
create function public.cancel_stay(p_reference text) returns void language sql security invoker set search_path = '' as $$
  select rently_private.cancel_stay(p_reference);
$$;
create function public.import_travel(p_trips jsonb, p_favorites bigint[]) returns void language sql security invoker set search_path = '' as $$
  select rently_private.import_travel(p_trips,p_favorites);
$$;
create function public.save_favorite(p_property bigint, p_saved boolean) returns void
language plpgsql security invoker set search_path = '' as $$
begin
  if p_saved then
    insert into public.favorites(property_id) values(p_property) on conflict do nothing;
  else
    delete from public.favorites where user_id = auth.uid() and property_id = p_property;
  end if;
end;
$$;
revoke execute on all functions in schema rently_private from public, anon, authenticated;
grant execute on all functions in schema rently_private to authenticated;
revoke execute on function public.travel_data(), public.book_stay(text,bigint,date,date,integer,numeric),
  public.cancel_stay(text), public.import_travel(jsonb,bigint[]), public.save_favorite(bigint,boolean)
  from public, anon, authenticated;
grant execute on function public.travel_data(), public.book_stay(text,bigint,date,date,integer,numeric),
  public.cancel_stay(text), public.import_travel(jsonb,bigint[]), public.save_favorite(bigint,boolean)
  to authenticated;
