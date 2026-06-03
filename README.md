# WTTA School Management

A small Next.js App Router project for attendance, marks, and daily class activity capture.

## Project Structure

These files must be at the project root for Vercel:

```text
package.json
next.config.mjs
tsconfig.json
app/
lib/
supabase-schema.sql
```

## Vercel Setup

1. Import or upload this project folder as the Vercel project root.
2. If this folder is nested inside a larger GitHub repository, set Vercel's Root Directory to `wtta`.
3. Add these environment variables in Vercel:

```text
NEXT_PUBLIC_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY
```

4. Redeploy.

## Supabase Setup

Run `supabase-schema.sql` in the Supabase SQL editor before using the app with live data.

## Local Development

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`.
