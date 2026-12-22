# Streamers Point

Streamers Point is a Turkish-language web app where Twitch and Kick streamers can apply to join a creator network. Visitors can browse approved channels, and creators can track their applications and refresh channel statistics from their profiles.

Built with **Next.js 14** (App Router), **React 18**, **TypeScript**, **Tailwind CSS**, and **Supabase**.

## How it works

1. **Create an account** at `/register` and sign in with email and password.
2. **Submit a channel** at `/apply`. The app fetches the channel's follower count before saving the application as pending.
3. **Track the decision** at `/apply/status`. Administrators review applications at `/admin`. Approved creators appear on the homepage.
4. **Refresh channel data** at `/profile` to update follower counts, live status, and profile images.

## Run locally

You need Node.js, npm, and a configured Supabase project.

~~~bash
git clone https://github.com/BathanCaln/Streeams.git
cd Streeams
npm ci
cp .env.example .env.local
~~~

Fill in `.env.local` before starting the app. Keep this file out of Git.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Public client key for authentication and database access |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-only key for channel statistics updates |
| `TWITCH_CLIENT_ID` | Twitch application ID for Twitch channel lookups |
| `TWITCH_CLIENT_SECRET` | Server-only secret for obtaining a Twitch app access token |

### Supabase setup

The repository does not include database migrations. A new Supabase project needs email/password authentication, the tables below, and a PostgreSQL function for statistics updates.

| Database object | What the app expects |
| --- | --- |
| `users` | A profile keyed by the Supabase Auth user ID, with contact details, level, balance, XP, profile image, and stream history |
| `applications` | An application keyed by the same user ID, with creator details, platform, channel link, follower count, and review status |
| `update_streamer_stats_v3` | A function that updates channel statistics. See the [API route](app/api/sync-stats/route.ts) for the exact parameter names. |

Configure Row Level Security so applicants can access their own records, only administrators can change review decisions, and visitors can read only public details of approved creators.

### Start the development server

~~~bash
npm run dev
~~~

Open [localhost:3000](http://localhost:3000). To test the production build locally, run `npm run build` followed by `npm start`. The build downloads Inter and Outfit from Google Fonts.

## Channel statistics

The application form and profile page both call `POST /api/sync-stats`.

- **Twitch** uses the Helix API for channel details, followers, live status, and recent archived broadcasts.
- **Kick** uses Puppeteer to read channel data. Development uses Puppeteer's browser, while production uses `puppeteer-core` with `@sparticuz/chromium`. The current integration does not populate weekly stream history for Kick.

## Before deploying

Review the administrator email checks in [middleware.ts](middleware.ts) and [Navbar.tsx](components/Navbar.tsx). Replace them with a server-verified administrator role and enforce permissions in the database. Verify the signed-in user's identity and ownership of the target profile before allowing the statistics endpoint to write with the service role key.
