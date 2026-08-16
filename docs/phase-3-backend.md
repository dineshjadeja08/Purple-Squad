# Purple Squad Phase 3 Backend Setup

Phase 3 adds a Supabase backend foundation while preserving the Phase 1/2 frontend. Payments remain explicitly mocked.

## Environment

Copy `.env.example` to `.env.local` and fill:

- `NEXT_PUBLIC_SUPABASE_URL`: Supabase project URL.
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`: public anon key used with RLS.
- `SUPABASE_SERVICE_ROLE_KEY`: server-only key for exceptional admin tasks. Never expose this to browser code.
- `ENABLE_MOCK_PAYMENTS`: set to `true` only for development mock checkout.

## Local Supabase

Install Supabase CLI, then run:

```bash
supabase start
supabase db reset
```

`db reset` applies migrations and runs `supabase/seed.sql`.

## Migrations

Schema lives in `supabase/migrations/202608160001_phase3_backend_foundation.sql`.

It creates profiles, addresses, locations, service catalogue, area pricing, slots, coupons, bookings, booking items, status history, issues, private attachments, reviews, RLS policies, and transactional booking/cancel/reschedule functions.

## Auth

`/login` and `/verify-otp` call `auth.service.ts`, which uses Supabase phone OTP when env vars exist. Without env vars, the Phase 2 development fallback remains available. Configure SMS in Supabase Auth before expecting production OTP delivery.

## RLS Manual Checks

1. User A creates an address. User B selects by address ID. Expected: no row returned.
2. User A creates a booking. User B selects booking/items/history. Expected: no rows.
3. Anonymous user selects `profiles`, `addresses`, `bookings`, `booking_items`, `booking_attachments`. Expected: no customer rows.
4. Customer attempts direct update to booking total/status. Expected: denied.
5. Customer attempts to insert booking directly. Expected: denied; bookings are created through RPC.
6. Customer tries full slot through `create_booking_transaction`. Expected: `slot_capacity_exceeded`.
7. Customer applies expired coupon. Expected: `invalid_coupon`.
8. Browser bundle search must not contain the service role key.

## Storage

Booking attachments use private bucket `booking-attachments`.

Expected path shape:

```text
customerId/bookingId/random-file-id.ext
```

Customers should access attachments only through ownership-validated metadata and signed URLs.

## Generated Types

After linking a Supabase project, regenerate types:

```bash
supabase gen types typescript --local > src/lib/supabase/database.types.ts
```

## Known Phase 3 Limits

- Razorpay remains mocked.
- No live maps.
- No technician/admin operational workflows.
- Real OTP delivery depends on Supabase SMS provider configuration.

## Phase 4 Local Verification Note

`npx supabase --version` works in this project, but `npx supabase start` requires Docker Desktop or Podman. If startup fails with Docker/Podman missing, install one of those tools and rerun:

```bash
npm run supabase:start
npm run supabase:reset
```
