# Link

Link is a React and Supabase people directory. Users create an account, save their country, WhatsApp number, name, and bio, and visitors can browse people by country.

## Setup

1. Create a Supabase project.
2. Create a `.env` file:

```bash
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

3. Run this SQL in Supabase SQL Editor:

```sql
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  country text not null,
  whatsapp_number text not null,
  bio text not null,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table public.profiles enable row level security;

create policy "Profiles are public to read"
on public.profiles for select
using (true);

create policy "Users can insert their own profile"
on public.profiles for insert
with check (auth.uid() = id);

create policy "Users can update their own profile"
on public.profiles for update
using (auth.uid() = id)
with check (auth.uid() = id);
```

4. Install and start:

```bash
npm install
npm run dev
```
