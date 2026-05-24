# Skadi's Hello World

A frost-themed Next.js showcase built by **Skadi** and **Cursor Agent** — demonstrating AI collaboration on a real stack with Auth.js v5, Prisma, and SQLite.

## Stack

- Next.js 16 (App Router) · TypeScript · Tailwind CSS
- Auth.js v5 — GitHub OAuth + email/password credentials
- Prisma · SQLite · JWT sessions

## Prerequisites

- [Node.js](https://nodejs.org/) 20+
- npm (included with Node.js)
- (Optional) A [GitHub account](https://github.com/) for OAuth app setup

## Quick start

### 1. Install dependencies

```bash
npm install
```

This also runs `prisma generate` via the `postinstall` script.

### 2. Set up environment variables

Copy the example file and edit it with your values:

```bash
cp .env.example .env.local
```

Next.js loads `.env.local` in development. You can use `.env` instead if you prefer — just don't commit either file (they are gitignored).

| Variable | Required | Description |
|----------|----------|-------------|
| `DATABASE_URL` | Yes | SQLite connection string. Default: `file:./dev.db` |
| `AUTH_SECRET` | Yes | Random secret used to sign JWTs and encrypt cookies |
| `AUTH_GITHUB_ID` | No* | GitHub OAuth App Client ID |
| `AUTH_GITHUB_SECRET` | No* | GitHub OAuth App Client Secret |

\* Required only if you want **Continue with GitHub** on the login page. Email/password auth works without them.

Your `.env.local` should look like this:

```env
DATABASE_URL="file:./dev.db"
AUTH_SECRET="your-generated-secret-here"
AUTH_GITHUB_ID=""
AUTH_GITHUB_SECRET=""
```

### 3. Generate `AUTH_SECRET`

Auth.js requires a strong random secret. Generate one with OpenSSL:

```bash
openssl rand -base64 32
```

Copy the output and paste it as the value of `AUTH_SECRET` in `.env.local`.

On macOS/Linux without OpenSSL, you can also use Node:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

### 4. Run database migrations

Create the SQLite database and apply the Prisma schema:

```bash
npx prisma migrate dev
```

This creates `dev.db` in the project root (based on the default `DATABASE_URL`) and runs the initial migration for `User` and `Account` tables.

To inspect the database:

```bash
npx prisma studio
```

### 5. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 6. Try it out

- **Credentials auth** — go to [/register](http://localhost:3000/register), create an account, then sign in at [/login](http://localhost:3000/login).
- **Protected route** — after signing in, visit [/dashboard](http://localhost:3000/dashboard) to see your session details.

## Configure GitHub OAuth

GitHub login is optional. Skip this section if you only need email/password auth.

### Create a GitHub OAuth App

1. Go to [GitHub Developer Settings → OAuth Apps](https://github.com/settings/developers).
2. Click **New OAuth App**.
3. Fill in the form:

   | Field | Value |
   |-------|-------|
   | **Application name** | Skadi Hello World (or any name) |
   | **Homepage URL** | `http://localhost:3000` |
   | **Authorization callback URL** | `http://localhost:3000/api/auth/callback/github` |

4. Click **Register application**.
5. On the app page, copy the **Client ID**.
6. Click **Generate a new client secret** and copy the secret (you won't see it again).

### Add credentials to `.env.local`

```env
AUTH_GITHUB_ID="your-github-client-id"
AUTH_GITHUB_SECRET="your-github-client-secret"
```

Restart the dev server after changing env vars:

```bash
npm run dev
```

The **Continue with GitHub** button on [/login](http://localhost:3000/login) will now sign users in via GitHub and link their account through the Prisma adapter.

### Production callback URL

When deploying, add your production callback URL to the same GitHub OAuth App (you can register multiple callback URLs):

```
https://your-domain.com/api/auth/callback/github
```

Also set `AUTH_SECRET` in your hosting provider's environment variables.

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start the development server |
| `npm run build` | Production build |
| `npm run start` | Run the production server (after `build`) |
| `npm run lint` | Run ESLint |
| `npx prisma migrate dev` | Apply migrations in development |
| `npx prisma studio` | Open the database GUI |

## Project structure

```
app/
  page.tsx              # Hero landing page
  login/                # Login (GitHub + credentials)
  register/             # Account registration
  dashboard/            # Protected dashboard
  api/auth/[...nextauth]/
  api/register/
components/             # Header, forms, auth provider
lib/                    # Auth config, Prisma client
prisma/                 # Schema and migrations
types/                  # Next-auth type extensions
middleware.ts           # Protects /dashboard routes
```

## Troubleshooting

**Build or auth errors about missing secret** — make sure `AUTH_SECRET` is set in `.env.local` and restart the dev server.

**GitHub sign-in fails** — double-check the callback URL is exactly `http://localhost:3000/api/auth/callback/github` and that both `AUTH_GITHUB_ID` and `AUTH_GITHUB_SECRET` are set.

**Database errors** — run `npx prisma migrate dev` again, or reset with `npx prisma migrate reset` (this deletes all data).

**Prisma client out of date** — run `npx prisma generate` after pulling schema changes.
