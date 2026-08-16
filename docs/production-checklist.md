# Purple Squad Production Checklist

Use this checklist before any public launch.

Allowed status values:

```text
PASS
BLOCKED
NOT CONFIGURED
NOT APPLICABLE
```

Minimum current Phase 6 status: BLOCKED until staging Supabase, Razorpay test mode, RLS, booking concurrency, webhook, and role authorization checks are externally verified.

## Environment

- `APP_ENV=production`.
- `NODE_ENV=production`.
- `NEXT_PUBLIC_APP_URL` points to the production domain.
- `NEXT_PUBLIC_SUPABASE_URL` is set.
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` is set.
- `SUPABASE_SERVICE_ROLE_KEY` is set only in server runtime.
- `NEXT_PUBLIC_RAZORPAY_KEY_ID` is set.
- `RAZORPAY_KEY_SECRET` is set only in server runtime.
- `RAZORPAY_WEBHOOK_SECRET` is set only in server runtime.
- `ENABLE_MOCK_PAYMENTS` is unset or `false`.
- Email provider credentials are set.
- WhatsApp provider credentials are set.
- Analytics and error monitoring identifiers are set.

## Supabase

- Apply migrations `202608160001`, `202608160002`, and `202608160003` in order.
- Run seed data only in non-production or controlled staging.
- Confirm `payments.status` includes `created` and `cancelled` before Phase 4/5 operations.
- Verify customer RLS cannot read or mutate another user's bookings, addresses, payments, refunds, notifications, support tickets, or reviews.
- Verify technician RLS is limited to assigned jobs and allowed profile data.
- Verify admin RLS can inspect operational tables.
- Back up database before launch.
- Document restore procedure and target recovery time.

## Payments

- Create a Razorpay test order from checkout.
- Complete a successful test payment.
- Verify server signature validation marks the payment paid.
- Verify invalid signatures are rejected.
- Verify duplicate payment verification is idempotent.
- Verify `payment.captured` webhook processing is idempotent.
- Verify `payment.failed` webhook records failure state.
- Verify checkout retry does not create uncontrolled duplicate attempts.
- Verify production does not allow mock payments.

## Refunds And Invoices

- Request a refund from an eligible payment.
- Confirm refund policy blocks completed and cancelled bookings.
- Confirm review-required statuses are routed for admin handling.
- Confirm invoice view totals match booking totals, discounts, tax, and paid amount.
- Confirm actual Razorpay refund submission before launch.

## Support And Notifications

- Customer can create a support ticket.
- Customer can view only their own tickets and messages.
- Admin can view and update tickets.
- Notification read and mark-all-read actions work.
- Notification delivery attempts are recorded by channel and provider.
- Failed delivery paths are visible to operations.

## Technician And Scheduling

- Technician assignment cannot double-book the same technician for the same slot.
- Technician can view assigned jobs.
- Technician cannot view unrelated jobs.
- Time-off and availability data are respected before operational assignment.
- Booking status transitions follow the expected lifecycle.

## Admin And Operations

- Admin route is protected.
- Non-admin users cannot access admin data.
- Audit logs are created for privileged actions.
- SLA events can be recorded and reviewed.
- Business settings are editable only by admins.
- Review moderation can hide inappropriate reviews.

## Security

- Browser bundle contains no server secrets.
- Security headers are present in production responses.
- CSP allows Razorpay checkout and blocks unexpected third-party scripts.
- Webhook endpoint reads and verifies the raw body.
- Public routes do not expose privileged data.
- API and server actions use validation schemas.
- Rate limiting or bot protection is active for sensitive write paths.

## Quality

- TypeScript passes.
- Lint passes.
- Unit tests pass.
- Production build passes.
- Accessibility audit passes for primary customer journeys.
- Performance audit passes on mobile.
- SEO audit passes for public service pages.
- Error monitoring receives a test event.
- Analytics receives a test page view and conversion event.

## Deployment

- Preview deployment smoke test passes.
- Production deployment smoke test passes.
- `/api/health` returns `200`.
- `/api/ready` returns `200` only after required configuration is present.
- `robots.txt` and `sitemap.xml` use the production domain.
- Rollback path is documented.
