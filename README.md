# WaYaSay

Daily Caribbean Patois challenge game. Wordle-style, one challenge per day, shareable results.

## Quick Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Set up Supabase

- Create a project at [supabase.com](https://supabase.com)
- Go to SQL Editor and run `supabase/schema.sql`
- Then run `supabase/seed.sql` to load 30 days of challenges

### 3. Configure environment

```bash
cp .env.example .env.local
```

Fill in your Supabase URL and anon key (found in Project Settings > API).

### 4. Run dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### 5. Generate more content (optional)

```bash
# Generate 30 more challenges using GPT-4o-mini
npm run generate-content

# Generate audio for challenges using ElevenLabs
npm run generate-audio
```

Requires `OPENAI_API_KEY` and `ELEVENLABS_API_KEY` in `.env.local`.

## Deploy

Push to GitHub and connect to [Vercel](https://vercel.com). Add environment variables in Vercel project settings.

## Tech Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Supabase (PostgreSQL + Storage)
- html-to-image (shareable result cards)
- localStorage (streak tracking, no login required)
