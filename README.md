# Rently

Rently is a responsive hotel search and booking simulation. Explore destinations, compare properties, plan dates and revisit saved trips. The catalog and user accounts use Supabase. Payment and inventory are simulated. Signed-in trips and favorites sync through Supabase.

**Use fictitious guest and card details only.** No hotel inventory is reserved, no payment is processed and no booking email is sent. Authentication emails are separate.

## Run locally

Use Node.js 24 LTS or newer and npm. The test suite runs TypeScript directly with Node's built-in test runner.

```sh
npm ci
cp .env.example .env
npm run dev
```

Before starting Vite, replace the example values in your local environment. Keep an existing .env file if the project is already configured.

| Variable | Value |
| --- | --- |
| VITE_SUPABASE_URL | Supabase project origin, without a trailing slash |
| VITE_API_URL | Same origin followed by /rest/v1 |
| VITE_API_KEY | Supabase publishable key |

All VITE_ variables are public in the browser bundle. Never use a secret or service role key. Restart Vite after changing the environment.

### Supabase setup

The app expects an existing populated catalog with the relationships used by [propertyService](src/api/propertyService.ts). It contains destinations, properties, property_images, amenities, rooms and reviews. The repository does not provision this schema. Keep RLS enabled and grant only the read access needed by anonymous and authenticated users.

On a new project with the catalog in place, apply [the account travel migration](supabase/migrations/20261217000552_account_travel.sql) once. Keep `rently_private` outside the exposed Data API schemas. Only authenticated users can call the travel RPCs. See [travelService](src/api/travelService.ts) for the request contracts.

Enable email and password authentication. In [Supabase URL configuration](https://supabase.com/docs/guides/auth/redirect-urls), set the Site URL to the deployed origin and allow `/auth/confirm` and `/reset-password` on each trusted origin.

Use the actual Vite port if it changes. Check that the email templates preserve the confirmation link and redirect destination. Test password recovery with an inbox you control.

## Product flows

- Search by a partial destination or property name. Sort stays within a destination by nightly price or guest rating. Sorting and pagination are reflected in the URL.
- Select dates and one to four adults within the room capacity. A valid demo payment uses a fictitious name, any 16 digits, an unexpired MM/YY and a three-digit code.
- Guests can print a confirmation or save it as a PDF through the browser. Direct visits without checkout state show an empty state.
- Signed-in users see prefilled contact fields, favorites and trip history. Each checkout has its own reference, even for the same hotel and dates. Repeat submissions of the same form are ignored. Cancelling a future stay also updates its confirmation page.
- The dashboard requires a session. Registration and sign-in redirect signed-in users to their dashboard.

## Architecture

React 19, TypeScript, Vite, Tailwind CSS, React Router, React Icons, Axios, TanStack Query and Supabase Auth.

| Path | Responsibility |
| --- | --- |
| src/api | HTTP requests and authentication services |
| src/contexts/auth | Session lifecycle and logout |
| src/hooks | Server state, auth access, dates and account queries |
| src/services | Trip validation, grouping and legacy import |
| src/pages | Route components and page-specific UI |
| src/components | Shared UI, navigation, search and booking controls |
| src/utils | Calendar arithmetic, filters and pricing |

### Storage and limits

Supabase Auth uses sessionStorage for the current tab. Sign in again after upgrading. Rently never writes to localStorage. On the first account query in each browser and origin, Rently imports that account’s earlier demo trips and favorites. It removes the old record only after a successful import. Check the dashboard for import errors before clearing browser data. Imported demo records retain their original totals and are flagged as imported.

The database validates the room, capacity, dates and total for new bookings and checks ownership on cancellation. Simulations do not block dates for other users. Guest checkout has no account history. The confirmation uses router history state for contact details. No payment or guest contact fields are sent to the travel RPCs.

## Quality checks

```sh
npm test
npm run lint
npm run build
npm run preview
```

The [SQL integration checks](tests/account-travel.sql) run in a transaction with a temporary account and end with a rollback. Run them in a test project after loading the catalog and migration. They assume room 1 costs EUR 185 and sleeps two.

The automated tests cover dates, totals, filtering, pagination, simulated payment validation, data minimization, duplicate submissions and trip status. For a browser check, try a guest checkout, sign in, save a favorite, submit a second trip, refresh the dashboard, cancel a future stay and sign out. Verify that another account has its own list.

## Deploy on Vercel

Use the Vite preset and the project root. Add the three public variables above to the intended deployment environment before building. The included [Vercel configuration](vercel.json) serves dist and rewrites deep links to the SPA entry point. Follow the [Vite deployment guide](https://vercel.com/docs/frameworks/frontend/vite).

After deployment, set the exact Supabase URLs for the production domain. Verify a hard refresh on /stays and /dashboard, authentication callbacks, the recovery email and guest checkout. Deployments using the same Supabase project share account data.
