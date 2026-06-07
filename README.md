# Scout — Meet people building things.

A free builder network. Share what you're making. Find the people you need.

## Stack
- **Next.js 14** (App Router)
- **Supabase** (Auth + Database)
- **Tailwind CSS**

---

## Setup

### 1. Clone and install

```bash
git clone <your-repo>
cd scout
npm install
```

### 2. Create a Supabase project

Go to [supabase.com](https://supabase.com) and create a new project.

### 3. Run the database schema

In your Supabase dashboard, go to **SQL Editor** and run the contents of `supabase-schema.sql`.

This creates:
- `builder_profiles` table
- Row Level Security policies
- Performance indexes

### 4. Configure environment variables

Copy the example env file:

```bash
cp .env.local.example .env.local
```

Fill in your Supabase credentials from your project's **Settings → API** page:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

### 5. Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Pages

| Route | Description |
|-------|-------------|
| `/` | Discover feed — all builder profiles |
| `/profile` | Create / edit your profile (auth required) |
| `/auth` | Sign in / Sign up |

---

## Database: `builder_profiles`

| Column | Type | Description |
|--------|------|-------------|
| `id` | UUID | Primary key |
| `user_id` | UUID | References `auth.users` |
| `name` | TEXT | Builder's name |
| `age` | INTEGER | Optional age |
| `location` | TEXT | City, State |
| `linkedin` | TEXT | LinkedIn URL |
| `building` | TEXT | Project / startup name |
| `looking_for` | TEXT | Developer / Designer / Co-Founder / Investor / Marketer / Other |
| `compensation` | TEXT | Paid / Unpaid / Equity / Paid + Equity / Co-Founder / Open To Discuss |
| `about` | TEXT | Short bio |
| `created_at` | TIMESTAMPTZ | Auto-set on insert |

---

## Supabase Auth Setup

In your Supabase dashboard:
1. Go to **Authentication → Providers**
2. Email is enabled by default ✓
3. Go to **Authentication → URL Configuration**
4. Set **Site URL** to your production domain (or `http://localhost:3000` for dev)

---

## Deploy

Deploy to [Vercel](https://vercel.com) in one click:

1. Push to GitHub
2. Import to Vercel
3. Add environment variables
4. Deploy

```bash
npm run build  # Test production build locally
```
