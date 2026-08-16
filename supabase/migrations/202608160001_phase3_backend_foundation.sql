create extension if not exists "pgcrypto";

do $$ begin
  create type booking_status as enum ('confirmed','technician_assigned','technician_on_the_way','arrived','service_started','service_completed','cancelled');
exception when duplicate_object then null;
end $$;

do $$ begin
  create type payment_status as enum ('created','pending','processing','paid','failed','cancelled','refunded','partially_refunded','mock_paid');
exception when duplicate_object then null;
end $$;

do $$ begin
  create type discount_type as enum ('flat','percent');
exception when duplicate_object then null;
end $$;

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  phone text,
  email text,
  avatar_url text,
  preferred_language text default 'en',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, phone, email)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', ''),
    coalesce(new.phone, new.raw_user_meta_data ->> 'phone'),
    new.email
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

create table if not exists public.cities (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  state text not null,
  country text not null default 'India',
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.service_areas (
  id uuid primary key default gen_random_uuid(),
  city_id uuid not null references public.cities(id) on delete cascade,
  name text not null,
  slug text not null,
  pincode text not null,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  unique(city_id, slug),
  unique(pincode)
);

create table if not exists public.addresses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  label text not null default 'Home',
  contact_name text not null,
  phone text not null,
  address_line_1 text not null,
  address_line_2 text,
  area text,
  landmark text,
  city_id uuid references public.cities(id),
  state text not null,
  pincode text not null,
  latitude numeric,
  longitude numeric,
  is_default boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create unique index if not exists one_default_address_per_user
  on public.addresses(user_id)
  where is_default;

create table if not exists public.service_categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  description text,
  icon text,
  image_url text,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  category_id uuid not null references public.service_categories(id) on delete restrict,
  name text not null,
  slug text not null unique,
  short_description text,
  description text,
  thumbnail_url text,
  is_active boolean not null default true,
  is_featured boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.service_packages (
  id uuid primary key default gen_random_uuid(),
  service_id uuid not null references public.services(id) on delete cascade,
  name text not null,
  slug text not null unique,
  short_description text,
  description text,
  base_price_paise bigint not null check (base_price_paise >= 0),
  discounted_price_paise bigint check (discounted_price_paise >= 0),
  duration_minutes integer not null check (duration_minutes > 0),
  warranty_days integer not null default 0 check (warranty_days >= 0),
  is_active boolean not null default true,
  is_popular boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.service_package_inclusions (
  id uuid primary key default gen_random_uuid(),
  package_id uuid not null references public.service_packages(id) on delete cascade,
  text text not null,
  sort_order integer not null default 0
);

create table if not exists public.service_package_exclusions (
  id uuid primary key default gen_random_uuid(),
  package_id uuid not null references public.service_packages(id) on delete cascade,
  text text not null,
  sort_order integer not null default 0
);

create table if not exists public.service_package_steps (
  id uuid primary key default gen_random_uuid(),
  package_id uuid not null references public.service_packages(id) on delete cascade,
  title text not null,
  description text,
  sort_order integer not null default 0
);

create table if not exists public.service_area_packages (
  id uuid primary key default gen_random_uuid(),
  service_area_id uuid not null references public.service_areas(id) on delete cascade,
  package_id uuid not null references public.service_packages(id) on delete cascade,
  price_paise bigint not null check (price_paise >= 0),
  discounted_price_paise bigint check (discounted_price_paise >= 0),
  is_available boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique(service_area_id, package_id)
);

create table if not exists public.service_slots (
  id uuid primary key default gen_random_uuid(),
  service_area_id uuid not null references public.service_areas(id) on delete cascade,
  date date not null,
  start_time time not null,
  end_time time not null,
  capacity integer not null check (capacity >= 0),
  booked_count integer not null default 0 check (booked_count >= 0),
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (booked_count <= capacity),
  unique(service_area_id, date, start_time)
);

create table if not exists public.coupons (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  discount_type discount_type not null,
  discount_value integer not null check (discount_value >= 0),
  minimum_order_paise bigint not null default 0 check (minimum_order_paise >= 0),
  maximum_discount_paise bigint check (maximum_discount_paise >= 0),
  starts_at timestamptz not null default now(),
  expires_at timestamptz,
  usage_limit integer check (usage_limit >= 0),
  usage_count integer not null default 0 check (usage_count >= 0),
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.coupon_packages (
  coupon_id uuid not null references public.coupons(id) on delete cascade,
  package_id uuid not null references public.service_packages(id) on delete cascade,
  primary key (coupon_id, package_id)
);

create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  booking_number text not null unique,
  customer_id uuid not null references public.profiles(id) on delete restrict,
  address_id uuid not null references public.addresses(id) on delete restrict,
  service_area_id uuid not null references public.service_areas(id) on delete restrict,
  scheduled_date date not null,
  slot_id uuid not null references public.service_slots(id) on delete restrict,
  status booking_status not null default 'confirmed',
  subtotal_paise bigint not null check (subtotal_paise >= 0),
  discount_paise bigint not null default 0 check (discount_paise >= 0),
  tax_paise bigint not null default 0 check (tax_paise >= 0),
  total_paise bigint not null check (total_paise >= 0),
  payment_method text not null default 'mock',
  payment_status payment_status not null default 'pending',
  customer_notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  cancelled_at timestamptz,
  cancellation_reason text
);

create table if not exists public.booking_items (
  id uuid primary key default gen_random_uuid(),
  booking_id uuid not null references public.bookings(id) on delete cascade,
  package_id uuid not null references public.service_packages(id) on delete restrict,
  service_name_snapshot text not null,
  package_name_snapshot text not null,
  quantity integer not null check (quantity > 0),
  unit_price_paise bigint not null check (unit_price_paise >= 0),
  discount_paise bigint not null default 0 check (discount_paise >= 0),
  total_paise bigint not null check (total_paise >= 0),
  duration_minutes integer not null check (duration_minutes > 0),
  created_at timestamptz not null default now()
);

create table if not exists public.booking_status_history (
  id uuid primary key default gen_random_uuid(),
  booking_id uuid not null references public.bookings(id) on delete cascade,
  status booking_status not null,
  note text,
  created_at timestamptz not null default now()
);

create table if not exists public.booking_issues (
  id uuid primary key default gen_random_uuid(),
  booking_id uuid not null references public.bookings(id) on delete cascade,
  issue_type text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.booking_attachments (
  id uuid primary key default gen_random_uuid(),
  booking_id uuid not null references public.bookings(id) on delete cascade,
  customer_id uuid not null references public.profiles(id) on delete cascade,
  storage_path text not null unique,
  file_name text not null,
  mime_type text not null,
  size_bytes bigint not null check (size_bytes > 0),
  created_at timestamptz not null default now()
);

create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  booking_id uuid not null references public.bookings(id) on delete cascade,
  customer_id uuid not null references public.profiles(id) on delete cascade,
  rating integer not null check (rating between 1 and 5),
  comment text,
  is_verified boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique(booking_id)
);

create index if not exists idx_addresses_user_id on public.addresses(user_id);
create index if not exists idx_service_areas_pincode on public.service_areas(pincode) where is_active;
create index if not exists idx_service_packages_service_id on public.service_packages(service_id);
create index if not exists idx_area_packages_area on public.service_area_packages(service_area_id) where is_available;
create index if not exists idx_slots_area_date on public.service_slots(service_area_id, date) where is_active;
create index if not exists idx_bookings_customer on public.bookings(customer_id, created_at desc);
create index if not exists idx_booking_items_booking on public.booking_items(booking_id);
create index if not exists idx_booking_history_booking on public.booking_status_history(booking_id, created_at);
create index if not exists idx_booking_attachments_customer on public.booking_attachments(customer_id);

create trigger profiles_set_updated_at before update on public.profiles for each row execute function public.set_updated_at();
create trigger addresses_set_updated_at before update on public.addresses for each row execute function public.set_updated_at();
create trigger categories_set_updated_at before update on public.service_categories for each row execute function public.set_updated_at();
create trigger services_set_updated_at before update on public.services for each row execute function public.set_updated_at();
create trigger packages_set_updated_at before update on public.service_packages for each row execute function public.set_updated_at();
create trigger area_packages_set_updated_at before update on public.service_area_packages for each row execute function public.set_updated_at();
create trigger slots_set_updated_at before update on public.service_slots for each row execute function public.set_updated_at();
create trigger coupons_set_updated_at before update on public.coupons for each row execute function public.set_updated_at();
create trigger bookings_set_updated_at before update on public.bookings for each row execute function public.set_updated_at();
create trigger reviews_set_updated_at before update on public.reviews for each row execute function public.set_updated_at();

alter table public.profiles enable row level security;
alter table public.addresses enable row level security;
alter table public.cities enable row level security;
alter table public.service_areas enable row level security;
alter table public.service_categories enable row level security;
alter table public.services enable row level security;
alter table public.service_packages enable row level security;
alter table public.service_package_inclusions enable row level security;
alter table public.service_package_exclusions enable row level security;
alter table public.service_package_steps enable row level security;
alter table public.service_area_packages enable row level security;
alter table public.service_slots enable row level security;
alter table public.coupons enable row level security;
alter table public.coupon_packages enable row level security;
alter table public.bookings enable row level security;
alter table public.booking_items enable row level security;
alter table public.booking_status_history enable row level security;
alter table public.booking_issues enable row level security;
alter table public.booking_attachments enable row level security;
alter table public.reviews enable row level security;

create policy "profiles_select_own" on public.profiles for select using (auth.uid() = id);
create policy "profiles_update_own" on public.profiles for update using (auth.uid() = id) with check (auth.uid() = id);

create policy "addresses_select_own" on public.addresses for select using (auth.uid() = user_id);
create policy "addresses_insert_own" on public.addresses for insert with check (auth.uid() = user_id);
create policy "addresses_update_own" on public.addresses for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "addresses_delete_own" on public.addresses for delete using (auth.uid() = user_id);

create policy "public_read_active_cities" on public.cities for select using (is_active);
create policy "public_read_active_service_areas" on public.service_areas for select using (is_active);
create policy "public_read_active_categories" on public.service_categories for select using (is_active);
create policy "public_read_active_services" on public.services for select using (is_active);
create policy "public_read_active_packages" on public.service_packages for select using (is_active);
create policy "public_read_package_inclusions" on public.service_package_inclusions for select using (true);
create policy "public_read_package_exclusions" on public.service_package_exclusions for select using (true);
create policy "public_read_package_steps" on public.service_package_steps for select using (true);
create policy "public_read_available_area_packages" on public.service_area_packages for select using (is_available);
create policy "public_read_active_slots" on public.service_slots for select using (is_active);
create policy "public_read_active_coupons" on public.coupons for select using (is_active);
create policy "public_read_coupon_packages" on public.coupon_packages for select using (true);

create policy "bookings_select_own" on public.bookings for select using (auth.uid() = customer_id);
create policy "booking_items_select_own" on public.booking_items for select using (
  exists (select 1 from public.bookings b where b.id = booking_id and b.customer_id = auth.uid())
);
create policy "booking_history_select_own" on public.booking_status_history for select using (
  exists (select 1 from public.bookings b where b.id = booking_id and b.customer_id = auth.uid())
);
create policy "booking_issues_select_own" on public.booking_issues for select using (
  exists (select 1 from public.bookings b where b.id = booking_id and b.customer_id = auth.uid())
);
create policy "booking_attachments_select_own" on public.booking_attachments for select using (auth.uid() = customer_id);
create policy "reviews_select_public_verified" on public.reviews for select using (is_verified);
create policy "reviews_insert_own_completed_booking" on public.reviews for insert with check (
  auth.uid() = customer_id and exists (
    select 1 from public.bookings b
    where b.id = booking_id and b.customer_id = auth.uid() and b.status = 'service_completed'
  )
);

insert into storage.buckets (id, name, public)
values ('booking-attachments', 'booking-attachments', false)
on conflict (id) do update set public = false;

create policy "booking_attachment_storage_owner_select" on storage.objects for select using (
  bucket_id = 'booking-attachments'
  and exists (
    select 1 from public.booking_attachments a
    where a.storage_path = name and a.customer_id = auth.uid()
  )
);

create policy "booking_attachment_storage_owner_insert" on storage.objects for insert with check (
  bucket_id = 'booking-attachments'
  and split_part(name, '/', 1) = auth.uid()::text
);

create or replace function public.generate_booking_number()
returns text
language plpgsql
set search_path = public
as $$
declare
  candidate text;
begin
  loop
    candidate := 'PS-' || to_char(now(), 'YYMMDD') || '-' || lpad(floor(random() * 10000)::int::text, 4, '0');
    exit when not exists (select 1 from public.bookings where booking_number = candidate);
  end loop;
  return candidate;
end;
$$;

create or replace function public.cancel_booking(p_booking_id uuid, p_reason text)
returns public.bookings
language plpgsql
security definer
set search_path = public
as $$
declare
  target public.bookings;
begin
  select * into target from public.bookings where id = p_booking_id for update;
  if not found or target.customer_id <> auth.uid() then
    raise exception 'booking_not_found' using errcode = 'P0002';
  end if;
  if target.status in ('service_completed', 'cancelled', 'service_started') then
    raise exception 'booking_not_cancellable' using errcode = 'P0001';
  end if;
  update public.bookings
    set status = 'cancelled', cancelled_at = now(), cancellation_reason = p_reason
    where id = p_booking_id
    returning * into target;
  update public.service_slots set booked_count = greatest(booked_count - 1, 0) where id = target.slot_id;
  insert into public.booking_status_history (booking_id, status, note) values (target.id, 'cancelled', p_reason);
  return target;
end;
$$;

create or replace function public.reschedule_booking(p_booking_id uuid, p_slot_id uuid)
returns public.bookings
language plpgsql
security definer
set search_path = public
as $$
declare
  target public.bookings;
  new_slot public.service_slots;
begin
  select * into target from public.bookings where id = p_booking_id for update;
  if not found or target.customer_id <> auth.uid() then
    raise exception 'booking_not_found' using errcode = 'P0002';
  end if;
  if target.status in ('service_completed', 'cancelled', 'service_started') then
    raise exception 'booking_not_reschedulable' using errcode = 'P0001';
  end if;
  select * into new_slot from public.service_slots
    where id = p_slot_id and service_area_id = target.service_area_id and is_active and booked_count < capacity
    for update;
  if not found then
    raise exception 'slot_capacity_exceeded' using errcode = 'P0001';
  end if;
  update public.service_slots set booked_count = greatest(booked_count - 1, 0) where id = target.slot_id;
  update public.service_slots set booked_count = booked_count + 1 where id = new_slot.id;
  update public.bookings
    set slot_id = new_slot.id, scheduled_date = new_slot.date
    where id = target.id
    returning * into target;
  insert into public.booking_status_history (booking_id, status, note) values (target.id, target.status, 'Booking rescheduled');
  return target;
end;
$$;

create or replace function public.create_booking_transaction(
  p_address_id uuid,
  p_service_area_id uuid,
  p_slot_id uuid,
  p_items jsonb,
  p_issue_types text[] default '{}',
  p_customer_notes text default null,
  p_coupon_code text default null,
  p_payment_method text default 'mock'
)
returns public.bookings
language plpgsql
security definer
set search_path = public
as $$
declare
  customer uuid := auth.uid();
  address_owner uuid;
  slot_row public.service_slots;
  booking_row public.bookings;
  item jsonb;
  package_row record;
  quantity integer;
  unit_price bigint;
  line_discount bigint;
  line_total bigint;
  subtotal bigint := 0;
  discount bigint := 0;
  tax bigint := 0;
  total bigint := 0;
  coupon_row public.coupons;
  coupon_discount bigint := 0;
  issue text;
begin
  if customer is null then
    raise exception 'unauthenticated' using errcode = 'P0001';
  end if;

  select user_id into address_owner from public.addresses where id = p_address_id;
  if address_owner is null or address_owner <> customer then
    raise exception 'address_not_found' using errcode = 'P0002';
  end if;

  select * into slot_row
  from public.service_slots
  where id = p_slot_id
    and service_area_id = p_service_area_id
    and is_active
    and booked_count < capacity
  for update;
  if not found then
    raise exception 'slot_capacity_exceeded' using errcode = 'P0001';
  end if;

  if jsonb_typeof(p_items) <> 'array' or jsonb_array_length(p_items) = 0 then
    raise exception 'empty_booking_items' using errcode = 'P0001';
  end if;

  for item in select * from jsonb_array_elements(p_items)
  loop
    quantity := greatest(coalesce((item ->> 'quantity')::integer, 1), 1);
    select
      sp.id as package_id,
      sp.name as package_name,
      sp.duration_minutes,
      s.name as service_name,
      sap.price_paise,
      sap.discounted_price_paise
    into package_row
    from public.service_area_packages sap
    join public.service_packages sp on sp.id = sap.package_id
    join public.services s on s.id = sp.service_id
    where sap.service_area_id = p_service_area_id
      and sap.package_id = (item ->> 'package_id')::uuid
      and sap.is_available
      and sp.is_active
      and s.is_active;

    if package_row.package_id is null then
      raise exception 'service_package_unavailable' using errcode = 'P0001';
    end if;

    unit_price := coalesce(package_row.discounted_price_paise, package_row.price_paise);
    line_discount := greatest(package_row.price_paise - unit_price, 0) * quantity;
    line_total := unit_price * quantity;
    subtotal := subtotal + (package_row.price_paise * quantity);
    discount := discount + line_discount;
  end loop;

  if p_coupon_code is not null and length(trim(p_coupon_code)) > 0 then
    select * into coupon_row
    from public.coupons
    where code = upper(trim(p_coupon_code))
      and is_active
      and starts_at <= now()
      and (expires_at is null or expires_at > now())
      and (usage_limit is null or usage_count < usage_limit)
    for update;

    if coupon_row.id is null then
      raise exception 'invalid_coupon' using errcode = 'P0001';
    end if;

    if subtotal - discount < coupon_row.minimum_order_paise then
      raise exception 'coupon_minimum_not_met' using errcode = 'P0001';
    end if;

    if coupon_row.discount_type = 'flat' then
      coupon_discount := least(coupon_row.discount_value::bigint, subtotal - discount);
    else
      coupon_discount := ((subtotal - discount) * coupon_row.discount_value / 100);
      if coupon_row.maximum_discount_paise is not null then
        coupon_discount := least(coupon_discount, coupon_row.maximum_discount_paise);
      end if;
    end if;

    update public.coupons set usage_count = usage_count + 1 where id = coupon_row.id;
  end if;

  discount := discount + coupon_discount;
  tax := 0;
  total := greatest(subtotal - discount + tax, 0);

  insert into public.bookings (
    booking_number,
    customer_id,
    address_id,
    service_area_id,
    scheduled_date,
    slot_id,
    status,
    subtotal_paise,
    discount_paise,
    tax_paise,
    total_paise,
    payment_method,
    payment_status,
    customer_notes
  )
  values (
    public.generate_booking_number(),
    customer,
    p_address_id,
    p_service_area_id,
    slot_row.date,
    p_slot_id,
    'confirmed',
    subtotal,
    discount,
    tax,
    total,
    p_payment_method,
    'pending',
    p_customer_notes
  )
  returning * into booking_row;

  for item in select * from jsonb_array_elements(p_items)
  loop
    quantity := greatest(coalesce((item ->> 'quantity')::integer, 1), 1);
    select
      sp.id as package_id,
      sp.name as package_name,
      sp.duration_minutes,
      s.name as service_name,
      sap.price_paise,
      sap.discounted_price_paise
    into package_row
    from public.service_area_packages sap
    join public.service_packages sp on sp.id = sap.package_id
    join public.services s on s.id = sp.service_id
    where sap.service_area_id = p_service_area_id
      and sap.package_id = (item ->> 'package_id')::uuid
      and sap.is_available
      and sp.is_active
      and s.is_active;
    unit_price := coalesce(package_row.discounted_price_paise, package_row.price_paise);
    line_discount := greatest(package_row.price_paise - unit_price, 0) * quantity;
    line_total := unit_price * quantity;
    insert into public.booking_items (
      booking_id,
      package_id,
      service_name_snapshot,
      package_name_snapshot,
      quantity,
      unit_price_paise,
      discount_paise,
      total_paise,
      duration_minutes
    )
    values (
      booking_row.id,
      package_row.package_id,
      package_row.service_name,
      package_row.package_name,
      quantity,
      unit_price,
      line_discount,
      line_total,
      package_row.duration_minutes
    );
  end loop;

  foreach issue in array p_issue_types
  loop
    insert into public.booking_issues (booking_id, issue_type)
    values (booking_row.id, issue);
  end loop;

  update public.service_slots set booked_count = booked_count + 1 where id = p_slot_id;
  insert into public.booking_status_history (booking_id, status, note)
  values (booking_row.id, 'confirmed', 'Booking confirmed');

  return booking_row;
end;
$$;
