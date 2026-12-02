-- BolEnglish AI — Supabase PostgreSQL Schema
-- Run this in your Supabase SQL Editor to enable Auth, Progress Sync, Streaks & Saved Phrases.

create extension if not exists "uuid-ossp";

-- 1. Student Profiles
create table if not exists public.profiles (
  id uuid references auth.users on delete cascade primary key,
  full_name text not null default 'Learner',
  assigned_level text check (assigned_level in ('beginner', 'intermediate', 'advanced')) default 'beginner',
  preferred_support_lang text default 'hi',
  daily_goal_minutes int default 15,
  streak_count int default 1,
  last_active_date date default current_date,
  xp_points int default 0,
  profile_json jsonb default '{}'::jsonb,
  game_history_json jsonb default '[]'::jsonb,
  created_at timestamptz default now()
);

alter table public.profiles enable row level security;

create policy "Users can view own profile"
  on public.profiles for select using (auth.uid() = id);

create policy "Users can update own profile"
  on public.profiles for update using (auth.uid() = id);

create policy "Users can insert own profile"
  on public.profiles for insert with check (auth.uid() = id);

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, coalesce(new.raw_user_meta_data->>'full_name', split_part(new.email, '@', 1)));
  return new;
end;
$$ language plpgsql security definer;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- 2. Lesson Progress
create table if not exists public.lesson_progress (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references auth.users on delete cascade not null,
  lesson_id text not null,
  level text check (level in ('beginner', 'intermediate', 'advanced')) not null,
  quiz_score int default 0,
  completed_at timestamptz default now(),
  unique(user_id, lesson_id)
);

alter table public.lesson_progress enable row level security;

create policy "Users manage own lesson progress"
  on public.lesson_progress for all using (auth.uid() = user_id);

-- 3. Vocabulary Mastery & Saved Phrases
create table if not exists public.user_vocab_progress (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references auth.users on delete cascade not null,
  card_id text not null,
  mastered boolean default false,
  saved boolean default false,
  updated_at timestamptz default now(),
  unique(user_id, card_id)
);

alter table public.user_vocab_progress enable row level security;

create policy "Users manage own vocab progress"
  on public.user_vocab_progress for all using (auth.uid() = user_id);

-- 4. AI Practice Sessions Log
create table if not exists public.practice_sessions (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references auth.users on delete cascade not null,
  mode text not null,
  level text check (level in ('beginner', 'intermediate', 'advanced')) not null,
  duration_seconds int default 60,
  ai_feedback_summary text,
  created_at timestamptz default now()
);

alter table public.practice_sessions enable row level security;

create policy "Users manage own practice sessions"
  on public.practice_sessions for all using (auth.uid() = user_id);
