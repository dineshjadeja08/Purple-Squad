# Purple Squad Phase 6 Staging Verification

Phase 6 moves Purple Squad from local implementation checks toward externally verified staging. This document separates implemented code from systems that still require credentials or deployed infrastructure.

## Environment Strategy

Use separate credentials for each environment:

- `local`: local development, optional explicit dev mocks.
- `staging`: external Supabase staging project, Razorpay test mode, staging email/monitoring credentials.
- `production`: production Supabase project, Razorpay live mode, production email/monitoring credentials.

Required identity variables:

```text
APP_ENV=staging
NEXT_PUBLIC_APP_ENV=staging
NEXT_PUBLIC_APP_URL=https://<staging-domain>
```

Local-only mock flags:

```text
ENABLE_DEV_MOCK_AUTH=true
NEXT_PUBLIC_ENABLE_DEV_MOCK_AUTH=true
ENABLE_DEV_MOCK_PAYMENT=true
NEXT_PUBLIC_ENABLE_DEV_MOCK_PAYMENT=true
```

These flags must be false or unset in staging and production. The readiness check reports staging/production as degraded if development mocks are enabled.

## Current Status Matrix

| Subsystem | Status | Evidence / Blocker |
| --- | --- | --- |
| Environment validation | LOCALLY VERIFIED | Staging/production reject missing core credentials and dev mock flags. |
| Supabase migrations | IMPLEMENTED, BLOCKED | Migrations exist; external staging project credentials are not configured here. |
| Supabase seed | IMPLEMENTED, BLOCKED | `supabase/seed.sql` exists; not applied to a staging project here. |
| Supabase Auth OTP | IMPLEMENTED, BLOCKED | Supabase OTP path exists; SMS provider and staging credentials are not configured here. |
| RLS verification | IMPLEMENTED FOUNDATION, BLOCKED | Policies exist; cross-user tests require real authenticated staging users. |
| Booking RPC | IMPLEMENTED, BLOCKED | RPC exists; external execution and concurrency testing require Supabase staging. |
| Slot concurrency | IMPLEMENTED FOUNDATION, BLOCKED | Transactional slot increment exists; concurrent staging test not run. |
| Razorpay order creation | IMPLEMENTED, BLOCKED | Server SDK flow exists; Razorpay test credentials are not configured here. |
| Razorpay checkout | IMPLEMENTED, BLOCKED | Checkout button exists; test-mode browser flow not run here. |
| Razorpay webhook | IMPLEMENTED, BLOCKED | Signature validation and replay table exist; no staging webhook configured here. |
| Payment reconciliation | IMPLEMENTED FOUNDATION | Local payment-attempt state reconciliation exists; provider lookup is not implemented. |
| Refunds | IMPLEMENTED FOUNDATION, BLOCKED | Refund request RPC exists; actual Razorpay refund API not implemented or verified. |
| Invoices | IMPLEMENTED FOUNDATION | Invoice route exists; print/PDF audit not run. |
| Email | NOT CONFIGURED | Env placeholders exist; provider delivery is not implemented. |
| WhatsApp | NOT CONFIGURED | Env placeholders exist; Meta Cloud API credentials/templates not configured. |
| Sentry | NOT CONFIGURED | Env placeholders exist; SDK integration and staging test event not configured. |
| Analytics | NOT CONFIGURED | GA measurement placeholder exists; event instrumentation not yet implemented. |
| Playwright E2E | IMPLEMENTED FOUNDATION | `tests/e2e` and `npm run test:e2e` added; browser install/run still required. |
| Accessibility audit | BLOCKED | Requires Playwright/axe or external audit run. |
| Performance audit | BLOCKED | Requires local production server or staging deployment with Lighthouse. |
| SEO audit | IMPLEMENTED FOUNDATION | robots and sitemap exist; deployed-domain validation not run. |
| CI | IMPLEMENTED | GitHub Actions runs install, typecheck, lint, unit tests, and build. |
| Secret scan | LOCALLY VERIFIED | Repository search found placeholders/test strings only; no real secrets were printed or identified. |

## Staging Supabase Flow

Use only a staging Supabase project:

```bash
npx supabase login
npx supabase link --project-ref <STAGING_PROJECT_REF>
npx supabase db push
```

Do not run `supabase db reset` against a linked remote staging or production database unless the team explicitly intends to destroy and recreate data.

After migration push, verify:

- enum creation
- foreign keys
- triggers
- functions
- indexes
- storage buckets
- RLS policies
- seed compatibility

## RLS Verification Plan

Create:

- Customer A
- Customer B
- Technician A
- Admin A

Verify Customer A cannot read or modify Customer B:

- profile
- addresses
- bookings
- booking items
- booking history
- attachments
- payments
- refunds
- notifications
- support tickets

Verify:

- anonymous users cannot read private tables
- customer cannot mutate pricing
- customer cannot mark payment paid
- customer cannot assign technician
- customer cannot promote themselves
- technician cannot access unrelated booking
- admin-only actions reject non-admin sessions

## Booking RPC Verification Plan

Run against staging:

- valid booking succeeds
- wrong address ownership fails
- inactive package fails
- unsupported service area fails
- expired coupon fails
- full slot fails
- authoritative database price is used
- booking items are created
- status history is created
- slot count increments

Concurrency test:

- create one slot with capacity `1`
- fire multiple booking RPC requests concurrently
- expect exactly one success and the rest `SLOT_UNAVAILABLE`
- confirm final `booked_count` is `1`

## Razorpay Test-Mode Plan

Use Razorpay test keys only.

Verify:

- server creates order using booking total from database
- payment attempt is persisted
- checkout opens with correct amount and merchant name
- valid callback signature is accepted
- invalid callback signature is rejected
- `payment.captured` webhook is accepted
- `payment.failed` webhook records failure
- duplicate webhook event is idempotent
- callback-before-webhook and webhook-before-callback end in the same final state
- already-paid booking cannot start another charge

## Release Blockers

Production launch is blocked if any of these remain true:

- staging migrations have not been applied
- RLS cross-user verification has not passed
- mock auth or mock payment can run in staging/production
- booking price can be manipulated
- slot capacity can overbook
- Razorpay signature validation fails
- webhook replay creates duplicate effects
- admin role can be self-assigned
- production secrets are exposed to browser code
