# Purple Squad Phase 4 Operations

Phase 4 adds operational commerce foundations while preserving the customer experience.

## Implemented

- Razorpay server SDK dependency.
- Server-only Razorpay client and signature verification helpers.
- Payment attempts repository and service.
- Payment order server action.
- Payment verification server action.
- Razorpay webhook route with signature validation and idempotent `webhook_events` insert.
- Payments, refunds, invoices, notifications, technicians, assignments, roles, audit logs, and service checklist migration.
- Admin route foundations.
- Technician mobile route foundations.
- Printable invoice foundation.

## Environment

```text
NEXT_PUBLIC_RAZORPAY_KEY_ID=
RAZORPAY_KEY_SECRET=
RAZORPAY_WEBHOOK_SECRET=
```

Do not expose `RAZORPAY_KEY_SECRET`, `RAZORPAY_WEBHOOK_SECRET`, or `SUPABASE_SERVICE_ROLE_KEY` to the browser.

## Security Checks To Run With Real Supabase

1. Customer cannot open `/admin`.
2. Technician cannot open `/admin`.
3. Customer cannot open technician jobs.
4. Technician cannot open unrelated jobs.
5. Customer cannot update booking totals.
6. Customer cannot mark payment paid.
7. Invalid Razorpay webhook signature returns `401`.
8. Replayed webhook event returns duplicate-safe success and does not duplicate effects.
9. Already-paid booking cannot create uncontrolled duplicate payment attempts.
10. Browser bundle does not include server secrets.

## External Verification Still Required

This environment does not have Docker/Podman, so Supabase migrations were not executed locally. Razorpay sandbox calls require real test credentials.
