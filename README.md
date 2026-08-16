# Purple Squad

Purple Squad is a premium home-services marketplace built with Next.js, TypeScript, Tailwind CSS, Zustand, Zod, and Supabase.

## Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Quality Checks

```bash
npx tsc --noEmit
npm run lint
npm test
npm run build
```

## Production Readiness

Phase 5 adds environment validation, health/readiness endpoints, security headers, support tickets, notification read state, refund requests, payment reconciliation foundations, technician assignment conflict checks, SLA tables, and production runbooks.

See:

- `docs/phase-5-production-readiness.md`
- `docs/phase-6-staging-verification.md`
- `docs/production-checklist.md`

## Supabase Backend

Phase 3 backend files live in:

- `supabase/migrations`
- `supabase/seed.sql`
- `src/lib/supabase`
- `src/repositories`
- `src/app/actions`

Copy `.env.example` to `.env.local` and configure Supabase credentials. See `docs/phase-3-backend.md` for local setup, migrations, RLS checks, and known Phase 3 limits.

Useful commands:

```bash
npm run supabase:start
npm run supabase:reset
```

These require Docker Desktop or Podman on PATH.

## Razorpay Sandbox

Phase 4 adds server-side Razorpay order creation, signature verification, webhook handling, payment attempts, retry architecture, and invoice/refund foundations.

Required environment variables:

- `NEXT_PUBLIC_RAZORPAY_KEY_ID`
- `RAZORPAY_KEY_SECRET`
- `RAZORPAY_WEBHOOK_SECRET`

The secret values must remain server-only. Webhook URL:

```text
/api/webhooks/razorpay
```
