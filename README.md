# Rently

Rently is a responsive hotel search and booking simulation. Explore destinations, compare properties, plan dates and revisit saved trips. The catalog and user accounts use Supabase. Checkout is a local simulation.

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

Enable email and password authentication. In [Supabase URL configuration](https://supabase.com/docs/guides/auth/redirect-urls), set the Site URL to the deployed origin and allow these paths on each trusted origin.

- `http://localhost:5173/auth/confirm`
- `http://localhost:5173/reset-password`
- `https://YOUR_DOMAIN/auth/confirm`
- `https://YOUR_DOMAIN/reset-password`

Use the actual Vite port if it changes. Check that the email templates preserve the confirmation link and redirect destination. Test password recovery with an inbox you control.

## Product flows

- Search by a partial destination or property name. Sort stays within a destination by nightly price or guest rating. Sorting and pagination are reflected in the URL.
- Select dates and one to four adults. A valid demo payment uses a fictitious name, any 16 digits, an unexpired MM/YY and a three-digit code.
- Guests can print a confirmation or save it as a PDF through the browser. Direct visits without checkout state show an empty state.
- Signed-in users see prefilled contact fields, favorites and trip history. Each checkout has its own reference, even for the same hotel and dates. Repeat submissions of the same form are ignored. Cancelling a future stay locally also updates its confirmation page.
- The dashboard requires a session. Registration and sign-in redirect signed-in users to their dashboard.

## Architecture

React 19, TypeScript, Vite, Tailwind CSS, React Router, React Icons, Axios, TanStack Query and Supabase Auth.

| Path | Responsibility |
| --- | --- |
| src/api | HTTP requests and authentication services |
| src/contexts/auth | Session lifecycle and logout |
| src/hooks | Server state, auth access, dates and browser storage |
| src/services | Local trip records, duplicate checks and favorites |
| src/pages | Route components and page-specific UI |
| src/components | Shared UI, navigation, search and booking controls |
| src/utils | Calendar arithmetic, filters and pricing |

### Storage and limits

Supabase manages the authentication session. Travel data uses a separate localStorage key per user and origin. Only trip summaries and favorite IDs are stored there. The confirmation uses router history state for contact details. Card fields are excluded from FormData and the booking record. Local storage can be inspected or changed by anyone with access to the browser. Use a private device and clear site data when finished. Local trips do not sync across devices and clearing browser storage deletes them.

## Quality checks

```sh
npm test
npm run lint
npm run build
npm run preview
```

The automated tests cover dates, totals, filtering, pagination, simulated payment validation, data minimization, duplicate submissions and trip status. For a browser check, try a guest checkout, sign in, save a favorite, submit a second trip, refresh the dashboard, cancel a future stay and sign out. Verify that another account has its own list.

## Deploy on Vercel

Use the Vite preset and the project root. Add the three public variables above to the intended deployment environment before building. The included [Vercel configuration](vercel.json) serves dist and rewrites deep links to the SPA entry point. Follow the [Vite deployment guide](https://vercel.com/docs/frameworks/frontend/vite).

After deployment, set the exact Supabase URLs for the production domain. Verify a hard refresh on /stays and /dashboard, authentication callbacks, the recovery email and guest checkout. A preview deployment and production have separate browser storage.
