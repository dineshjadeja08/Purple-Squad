do $$ begin
  create type public.user_role as enum ('customer','technician','admin');
exception when duplicate_object then null;
end $$;

do $$ begin
  create type public.technician_status as enum ('active','inactive','suspended','on_leave');
exception when duplicate_object then null;
end $$;

do $$ begin
  create type public.assignment_status as enum ('assigned','accepted','rejected','cancelled','completed');
exception when duplicate_object then null;
end $$;

create table if not exists public.user_roles (
  user_id uuid not null references public.profiles(id) on delete cascade,
  role public.user_role not null,
  created_at timestamptz not null default now(),
  primary key (user_id, role)
);

create table if not exists public.payments (
  id uuid primary key default gen_random_uuid(),
  booking_id uuid not null references public.bookings(id) on delete cascade,
  customer_id uuid not null references public.profiles(id) on delete restrict,
  provider text not null default 'razorpay',
  provider_order_id text not null,
  provider_payment_id text,
  provider_signature text,
  amount_paise bigint not null check (amount_paise >= 0),
  currency text not null default 'INR',
  status public.payment_status not null default 'created',
  payment_method text,
  failure_code text,
  failure_description text,
  idempotency_key text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  paid_at timestamptz,
  unique(provider, provider_order_id),
  unique(idempotency_key)
);

create table if not exists public.webhook_events (
  id uuid primary key default gen_random_uuid(),
  provider text not null,
  event_id text not null,
  event_type text not null,
  payload jsonb not null,
  processed_at timestamptz,
  created_at timestamptz not null default now(),
  unique(provider, event_id)
);

create table if not exists public.refunds (
  id uuid primary key default gen_random_uuid(),
  payment_id uuid not null references public.payments(id) on delete restrict,
  booking_id uuid not null references public.bookings(id) on delete restrict,
  provider_refund_id text,
  amount_paise bigint not null check (amount_paise >= 0),
  reason text,
  status text not null default 'pending',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.invoices (
  id uuid primary key default gen_random_uuid(),
  booking_id uuid not null unique references public.bookings(id) on delete cascade,
  invoice_number text not null unique,
  customer_id uuid not null references public.profiles(id) on delete restrict,
  subtotal_paise bigint not null check (subtotal_paise >= 0),
  discount_paise bigint not null default 0 check (discount_paise >= 0),
  tax_paise bigint not null default 0 check (tax_paise >= 0),
  total_paise bigint not null check (total_paise >= 0),
  issued_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  booking_id uuid references public.bookings(id) on delete cascade,
  type text not null,
  title text not null,
  message text not null,
  channel text not null default 'in_app',
  status text not null default 'created',
  metadata jsonb not null default '{}'::jsonb,
  read_at timestamptz,
  created_at timestamptz not null default now(),
  sent_at timestamptz
);

create table if not exists public.technicians (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete set null,
  full_name text not null,
  phone text not null,
  email text,
  avatar_url text,
  rating numeric not null default 4.8 check (rating >= 0 and rating <= 5),
  completed_jobs integer not null default 0 check (completed_jobs >= 0),
  status public.technician_status not null default 'active',
  is_verified boolean not null default false,
  city_id uuid references public.cities(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.technician_skills (
  technician_id uuid not null references public.technicians(id) on delete cascade,
  service_id uuid not null references public.services(id) on delete cascade,
  primary key (technician_id, service_id)
);

create table if not exists public.technician_service_areas (
  technician_id uuid not null references public.technicians(id) on delete cascade,
  service_area_id uuid not null references public.service_areas(id) on delete cascade,
  primary key (technician_id, service_area_id)
);

create table if not exists public.booking_assignments (
  id uuid primary key default gen_random_uuid(),
  booking_id uuid not null references public.bookings(id) on delete cascade,
  technician_id uuid not null references public.technicians(id) on delete restrict,
  assigned_at timestamptz not null default now(),
  accepted_at timestamptz,
  rejected_at timestamptz,
  completed_at timestamptz,
  status public.assignment_status not null default 'assigned',
  created_at timestamptz not null default now(),
  unique(booking_id, technician_id)
);

create table if not exists public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  actor_user_id uuid references public.profiles(id) on delete set null,
  actor_role public.user_role,
  action text not null,
  entity_type text not null,
  entity_id uuid,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists public.booking_service_checklist (
  booking_id uuid not null references public.bookings(id) on delete cascade,
  step_id uuid not null references public.service_package_steps(id) on delete cascade,
  completed_at timestamptz,
  completed_by uuid references public.technicians(id) on delete set null,
  primary key (booking_id, step_id)
);

create index if not exists idx_payments_booking on public.payments(booking_id, created_at desc);
create index if not exists idx_payments_customer on public.payments(customer_id, created_at desc);
create index if not exists idx_payments_status on public.payments(status);
create index if not exists idx_notifications_user on public.notifications(user_id, created_at desc);
create index if not exists idx_assignments_booking on public.booking_assignments(booking_id);
create index if not exists idx_assignments_technician on public.booking_assignments(technician_id, status);
create index if not exists idx_audit_entity on public.audit_logs(entity_type, entity_id);

create trigger payments_set_updated_at before update on public.payments for each row execute function public.set_updated_at();
create trigger refunds_set_updated_at before update on public.refunds for each row execute function public.set_updated_at();
create trigger technicians_set_updated_at before update on public.technicians for each row execute function public.set_updated_at();

alter table public.user_roles enable row level security;
alter table public.payments enable row level security;
alter table public.webhook_events enable row level security;
alter table public.refunds enable row level security;
alter table public.invoices enable row level security;
alter table public.notifications enable row level security;
alter table public.technicians enable row level security;
alter table public.technician_skills enable row level security;
alter table public.technician_service_areas enable row level security;
alter table public.booking_assignments enable row level security;
alter table public.audit_logs enable row level security;
alter table public.booking_service_checklist enable row level security;

create policy "user_roles_select_own" on public.user_roles for select using (auth.uid() = user_id);
create policy "payments_select_own" on public.payments for select using (auth.uid() = customer_id);
create policy "refunds_select_own" on public.refunds for select using (
  exists (select 1 from public.payments p where p.id = payment_id and p.customer_id = auth.uid())
);
create policy "invoices_select_own" on public.invoices for select using (auth.uid() = customer_id);
create policy "notifications_select_own" on public.notifications for select using (auth.uid() = user_id);
create policy "notifications_update_read_own" on public.notifications for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "technicians_public_verified" on public.technicians for select using (is_verified and status = 'active');
create policy "assignments_select_assigned_technician" on public.booking_assignments for select using (
  exists (select 1 from public.technicians t where t.id = technician_id and t.user_id = auth.uid())
);
create policy "checklist_select_assigned_technician_or_customer" on public.booking_service_checklist for select using (
  exists (select 1 from public.bookings b where b.id = booking_id and b.customer_id = auth.uid())
  or exists (
    select 1 from public.booking_assignments ba
    join public.technicians t on t.id = ba.technician_id
    where ba.booking_id = booking_id and t.user_id = auth.uid()
  )
);

create or replace function public.has_role(p_role public.user_role)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from public.user_roles where user_id = auth.uid() and role = p_role);
$$;

create policy "admin_read_roles" on public.user_roles for select using (public.has_role('admin'));
create policy "admin_all_payments" on public.payments for all using (public.has_role('admin')) with check (public.has_role('admin'));
create policy "admin_all_refunds" on public.refunds for all using (public.has_role('admin')) with check (public.has_role('admin'));
create policy "admin_all_invoices" on public.invoices for all using (public.has_role('admin')) with check (public.has_role('admin'));
create policy "admin_all_notifications" on public.notifications for all using (public.has_role('admin')) with check (public.has_role('admin'));
create policy "admin_all_technicians" on public.technicians for all using (public.has_role('admin')) with check (public.has_role('admin'));
create policy "admin_all_assignments" on public.booking_assignments for all using (public.has_role('admin')) with check (public.has_role('admin'));
create policy "admin_all_audit" on public.audit_logs for select using (public.has_role('admin'));

create or replace function public.generate_invoice_number()
returns text
language plpgsql
set search_path = public
as $$
declare
  candidate text;
begin
  loop
    candidate := 'PS-INV-' || to_char(now(), 'YYMMDD') || '-' || lpad(floor(random() * 10000)::int::text, 4, '0');
    exit when not exists (select 1 from public.invoices where invoice_number = candidate);
  end loop;
  return candidate;
end;
$$;

create or replace function public.record_payment_captured(
  p_provider_order_id text,
  p_provider_payment_id text,
  p_provider_signature text,
  p_method text default null
)
returns public.payments
language plpgsql
security definer
set search_path = public
as $$
declare
  payment_row public.payments;
  booking_row public.bookings;
begin
  select * into payment_row from public.payments where provider = 'razorpay' and provider_order_id = p_provider_order_id for update;
  if not found then
    raise exception 'payment_not_found' using errcode = 'P0002';
  end if;
  if payment_row.status = 'paid' then
    return payment_row;
  end if;
  update public.payments
    set status = 'paid',
        provider_payment_id = p_provider_payment_id,
        provider_signature = p_provider_signature,
        payment_method = coalesce(p_method, payment_method),
        paid_at = now()
    where id = payment_row.id
    returning * into payment_row;
  update public.bookings
    set payment_status = 'paid', status = 'confirmed'
    where id = payment_row.booking_id
    returning * into booking_row;
  insert into public.booking_status_history (booking_id, status, note)
    values (booking_row.id, booking_row.status, 'Payment verified');
  insert into public.notifications (user_id, booking_id, type, title, message, channel, status, sent_at)
    values (payment_row.customer_id, payment_row.booking_id, 'payment_received', 'Payment received', 'Your Purple Squad payment has been verified.', 'in_app', 'sent', now());
  insert into public.invoices (booking_id, invoice_number, customer_id, subtotal_paise, discount_paise, tax_paise, total_paise)
    values (booking_row.id, public.generate_invoice_number(), booking_row.customer_id, booking_row.subtotal_paise, booking_row.discount_paise, booking_row.tax_paise, booking_row.total_paise)
    on conflict (booking_id) do nothing;
  return payment_row;
end;
$$;

create or replace function public.assign_technician(p_booking_id uuid, p_technician_id uuid)
returns public.booking_assignments
language plpgsql
security definer
set search_path = public
as $$
declare
  assignment_row public.booking_assignments;
  booking_area uuid;
  eligible boolean;
begin
  if not public.has_role('admin') then
    raise exception 'admin_required' using errcode = 'P0001';
  end if;
  select service_area_id into booking_area from public.bookings where id = p_booking_id for update;
  select exists (
    select 1 from public.technicians t
    join public.technician_service_areas tsa on tsa.technician_id = t.id
    where t.id = p_technician_id and t.status = 'active' and t.is_verified and tsa.service_area_id = booking_area
  ) into eligible;
  if not eligible then
    raise exception 'technician_not_eligible' using errcode = 'P0001';
  end if;
  insert into public.booking_assignments (booking_id, technician_id, status)
  values (p_booking_id, p_technician_id, 'assigned')
  on conflict (booking_id, technician_id) do update set status = 'assigned', assigned_at = now()
  returning * into assignment_row;
  update public.bookings set status = 'technician_assigned' where id = p_booking_id;
  insert into public.booking_status_history (booking_id, status, note) values (p_booking_id, 'technician_assigned', 'Technician assigned');
  insert into public.audit_logs (actor_user_id, actor_role, action, entity_type, entity_id, metadata)
    values (auth.uid(), 'admin', 'technician_assigned', 'booking', p_booking_id, jsonb_build_object('technician_id', p_technician_id));
  return assignment_row;
end;
$$;

create or replace function public.transition_technician_job(p_booking_id uuid, p_next_status public.booking_status)
returns public.bookings
language plpgsql
security definer
set search_path = public
as $$
declare
  booking_row public.bookings;
  tech_id uuid;
  allowed boolean := false;
begin
  select t.id into tech_id
  from public.booking_assignments ba
  join public.technicians t on t.id = ba.technician_id
  where ba.booking_id = p_booking_id and t.user_id = auth.uid() and ba.status in ('assigned','accepted')
  limit 1;
  if tech_id is null then
    raise exception 'technician_required' using errcode = 'P0001';
  end if;
  select * into booking_row from public.bookings where id = p_booking_id for update;
  allowed :=
    (booking_row.status = 'technician_assigned' and p_next_status = 'technician_on_the_way')
    or (booking_row.status = 'technician_on_the_way' and p_next_status = 'arrived')
    or (booking_row.status = 'arrived' and p_next_status = 'service_started')
    or (booking_row.status = 'service_started' and p_next_status = 'service_completed');
  if not allowed then
    raise exception 'invalid_booking_transition' using errcode = 'P0001';
  end if;
  update public.bookings set status = p_next_status where id = p_booking_id returning * into booking_row;
  if p_next_status = 'service_completed' then
    update public.booking_assignments set status = 'completed', completed_at = now() where booking_id = p_booking_id and technician_id = tech_id;
  elsif p_next_status = 'technician_on_the_way' then
    update public.booking_assignments set status = 'accepted', accepted_at = coalesce(accepted_at, now()) where booking_id = p_booking_id and technician_id = tech_id;
  end if;
  insert into public.booking_status_history (booking_id, status, note) values (p_booking_id, p_next_status, 'Technician updated job status');
  insert into public.notifications (user_id, booking_id, type, title, message, channel, status, sent_at)
    values (booking_row.customer_id, p_booking_id, 'booking_status_changed', 'Booking status updated', 'Your Purple Squad booking status has been updated.', 'in_app', 'sent', now());
  return booking_row;
end;
$$;
