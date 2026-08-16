do $$ begin
  create type public.support_ticket_status as enum ('open','in_progress','waiting_customer','resolved','closed');
exception when duplicate_object then null;
end $$;

do $$ begin
  create type public.support_ticket_priority as enum ('low','normal','high','urgent');
exception when duplicate_object then null;
end $$;

do $$ begin
  create type public.review_status as enum ('pending','published','hidden');
exception when duplicate_object then null;
end $$;

do $$ begin
  create type public.refund_status as enum ('requested','processing','processed','failed','cancelled');
exception when duplicate_object then null;
end $$;

create table if not exists public.business_settings (
  id boolean primary key default true,
  business_name text not null default 'Purple Squad',
  legal_name text,
  tax_registration_number text,
  invoice_prefix text not null default 'PS-INV',
  tax_enabled boolean not null default false,
  tax_rate numeric not null default 0 check (tax_rate >= 0),
  support_phone text,
  support_email text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (id)
);

insert into public.business_settings (id, business_name, invoice_prefix, tax_enabled, tax_rate)
values (true, 'Purple Squad', 'PS-INV', false, 0)
on conflict (id) do nothing;

create table if not exists public.support_tickets (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid not null references public.profiles(id) on delete cascade,
  booking_id uuid references public.bookings(id) on delete set null,
  category text not null,
  subject text not null,
  status public.support_ticket_status not null default 'open',
  priority public.support_ticket_priority not null default 'normal',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  closed_at timestamptz
);

create table if not exists public.support_messages (
  id uuid primary key default gen_random_uuid(),
  ticket_id uuid not null references public.support_tickets(id) on delete cascade,
  sender_id uuid references public.profiles(id) on delete set null,
  sender_role public.user_role not null,
  message text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.notification_deliveries (
  id uuid primary key default gen_random_uuid(),
  notification_id uuid not null references public.notifications(id) on delete cascade,
  channel text not null,
  provider text not null,
  status text not null default 'created',
  attempt_count integer not null default 0 check (attempt_count >= 0),
  last_error text,
  sent_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique(notification_id, channel, provider)
);

alter table public.reviews add column if not exists status public.review_status not null default 'published';
alter table public.reviews add column if not exists hidden_reason text;

create table if not exists public.technician_availability (
  id uuid primary key default gen_random_uuid(),
  technician_id uuid not null references public.technicians(id) on delete cascade,
  weekday integer not null check (weekday between 0 and 6),
  start_time time not null,
  end_time time not null,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  check (start_time < end_time)
);

create table if not exists public.technician_time_off (
  id uuid primary key default gen_random_uuid(),
  technician_id uuid not null references public.technicians(id) on delete cascade,
  starts_at timestamptz not null,
  ends_at timestamptz not null,
  reason text,
  created_at timestamptz not null default now(),
  check (starts_at < ends_at)
);

create table if not exists public.sla_events (
  id uuid primary key default gen_random_uuid(),
  booking_id uuid not null references public.bookings(id) on delete cascade,
  event_type text not null,
  due_at timestamptz,
  breached_at timestamptz,
  resolved_at timestamptz,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

alter table public.refunds
  alter column status type text;

create index if not exists idx_support_tickets_customer on public.support_tickets(customer_id, created_at desc);
create index if not exists idx_support_tickets_status on public.support_tickets(status, priority);
create index if not exists idx_support_messages_ticket on public.support_messages(ticket_id, created_at);
create index if not exists idx_notification_deliveries_notification on public.notification_deliveries(notification_id);
create index if not exists idx_technician_availability_tech on public.technician_availability(technician_id, weekday);
create index if not exists idx_technician_time_off_tech on public.technician_time_off(technician_id, starts_at, ends_at);
create index if not exists idx_sla_events_booking on public.sla_events(booking_id);

create trigger business_settings_set_updated_at before update on public.business_settings for each row execute function public.set_updated_at();
create trigger support_tickets_set_updated_at before update on public.support_tickets for each row execute function public.set_updated_at();
create trigger notification_deliveries_set_updated_at before update on public.notification_deliveries for each row execute function public.set_updated_at();

alter table public.business_settings enable row level security;
alter table public.support_tickets enable row level security;
alter table public.support_messages enable row level security;
alter table public.notification_deliveries enable row level security;
alter table public.technician_availability enable row level security;
alter table public.technician_time_off enable row level security;
alter table public.sla_events enable row level security;

create policy "business_settings_public_read" on public.business_settings for select using (true);
create policy "support_tickets_select_own" on public.support_tickets for select using (auth.uid() = customer_id);
create policy "support_tickets_insert_own" on public.support_tickets for insert with check (auth.uid() = customer_id);
create policy "support_messages_select_own_ticket" on public.support_messages for select using (
  exists (select 1 from public.support_tickets t where t.id = ticket_id and t.customer_id = auth.uid())
);
create policy "support_messages_insert_own_ticket" on public.support_messages for insert with check (
  exists (select 1 from public.support_tickets t where t.id = ticket_id and t.customer_id = auth.uid())
  and sender_id = auth.uid()
);
create policy "notification_deliveries_select_admin" on public.notification_deliveries for select using (public.has_role('admin'));
create policy "technician_availability_select_own_or_admin" on public.technician_availability for select using (
  public.has_role('admin') or exists (select 1 from public.technicians t where t.id = technician_id and t.user_id = auth.uid())
);
create policy "technician_time_off_select_own_or_admin" on public.technician_time_off for select using (
  public.has_role('admin') or exists (select 1 from public.technicians t where t.id = technician_id and t.user_id = auth.uid())
);
create policy "sla_events_select_admin" on public.sla_events for select using (public.has_role('admin'));

create policy "admin_all_support_tickets" on public.support_tickets for all using (public.has_role('admin')) with check (public.has_role('admin'));
create policy "admin_all_support_messages" on public.support_messages for all using (public.has_role('admin')) with check (public.has_role('admin'));
create policy "admin_all_business_settings" on public.business_settings for all using (public.has_role('admin')) with check (public.has_role('admin'));
create policy "admin_all_technician_availability" on public.technician_availability for all using (public.has_role('admin')) with check (public.has_role('admin'));
create policy "admin_all_technician_time_off" on public.technician_time_off for all using (public.has_role('admin')) with check (public.has_role('admin'));
create policy "admin_all_sla_events" on public.sla_events for all using (public.has_role('admin')) with check (public.has_role('admin'));

create or replace function public.request_refund(
  p_payment_id uuid,
  p_amount_paise bigint,
  p_reason text
)
returns public.refunds
language plpgsql
security definer
set search_path = public
as $$
declare
  payment_row public.payments;
  refund_row public.refunds;
begin
  if auth.uid() is null then
    raise exception 'unauthenticated' using errcode = 'P0001';
  end if;
  select * into payment_row
  from public.payments
  where id = p_payment_id
    and status = 'paid'
    and (customer_id = auth.uid() or public.has_role('admin'))
  for update;
  if not found then
    raise exception 'payment_not_refundable' using errcode = 'P0001';
  end if;
  if p_amount_paise <= 0 or p_amount_paise > payment_row.amount_paise then
    raise exception 'invalid_refund_amount' using errcode = 'P0001';
  end if;
  insert into public.refunds (payment_id, booking_id, amount_paise, reason, status)
  values (payment_row.id, payment_row.booking_id, p_amount_paise, p_reason, 'requested')
  returning * into refund_row;
  insert into public.audit_logs (actor_user_id, actor_role, action, entity_type, entity_id, metadata)
  values (auth.uid(), case when public.has_role('admin') then 'admin' else 'customer' end, 'refund_requested', 'payment', p_payment_id, jsonb_build_object('amount_paise', p_amount_paise));
  return refund_row;
end;
$$;

create or replace function public.create_support_ticket(
  p_booking_id uuid,
  p_category text,
  p_subject text,
  p_message text
)
returns public.support_tickets
language plpgsql
security definer
set search_path = public
as $$
declare
  ticket_row public.support_tickets;
begin
  if auth.uid() is null then
    raise exception 'unauthenticated' using errcode = 'P0001';
  end if;
  if p_booking_id is not null and not exists (select 1 from public.bookings where id = p_booking_id and customer_id = auth.uid()) then
    raise exception 'booking_not_found' using errcode = 'P0002';
  end if;
  insert into public.support_tickets (customer_id, booking_id, category, subject)
  values (auth.uid(), p_booking_id, p_category, p_subject)
  returning * into ticket_row;
  insert into public.support_messages (ticket_id, sender_id, sender_role, message)
  values (ticket_row.id, auth.uid(), 'customer', p_message);
  return ticket_row;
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
  booking_row public.bookings;
  eligible boolean;
  conflict_exists boolean;
begin
  if not public.has_role('admin') then
    raise exception 'admin_required' using errcode = 'P0001';
  end if;
  select * into booking_row from public.bookings where id = p_booking_id for update;
  if not found then
    raise exception 'booking_not_found' using errcode = 'P0002';
  end if;
  select exists (
    select 1 from public.technicians t
    join public.technician_service_areas tsa on tsa.technician_id = t.id
    where t.id = p_technician_id and t.status = 'active' and t.is_verified and tsa.service_area_id = booking_row.service_area_id
  ) into eligible;
  if not eligible then
    raise exception 'technician_not_eligible' using errcode = 'P0001';
  end if;
  select exists (
    select 1
    from public.booking_assignments ba
    join public.bookings b on b.id = ba.booking_id
    where ba.technician_id = p_technician_id
      and ba.status in ('assigned','accepted')
      and b.scheduled_date = booking_row.scheduled_date
      and b.slot_id = booking_row.slot_id
      and b.id <> booking_row.id
  ) into conflict_exists;
  if conflict_exists then
    raise exception 'technician_schedule_conflict' using errcode = 'P0001';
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
