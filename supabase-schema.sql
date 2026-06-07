-- ============================================================
-- Scout — Supabase Database Setup
-- Run this in your Supabase SQL Editor
-- ============================================================

-- 1. Create the builder_profiles table
CREATE TABLE IF NOT EXISTS public.builder_profiles (
  id          UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id     UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL UNIQUE,
  name        TEXT NOT NULL,
  age         INTEGER CHECK (age >= 13 AND age <= 120),
  location    TEXT,
  linkedin    TEXT,
  building    TEXT,
  looking_for TEXT CHECK (looking_for IN ('Developer','Designer','Co-Founder','Investor','Marketer','Other')),
  compensation TEXT CHECK (compensation IN ('Paid','Unpaid','Equity','Paid + Equity','Co-Founder','Open To Discuss')),
  about       TEXT,
  avatar_url  TEXT,
  created_at  TIMESTAMPTZ DEFAULT now() NOT NULL
);

-- 2. Enable Row Level Security
ALTER TABLE public.builder_profiles ENABLE ROW LEVEL SECURITY;

-- 3. RLS Policies

-- Anyone can read all profiles (public discover feed)
CREATE POLICY "Public profiles are viewable by everyone"
  ON public.builder_profiles
  FOR SELECT
  USING (true);

-- Only the owner can insert their own profile
CREATE POLICY "Users can insert their own profile"
  ON public.builder_profiles
  FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Only the owner can update their own profile
CREATE POLICY "Users can update their own profile"
  ON public.builder_profiles
  FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Only the owner can delete their own profile
CREATE POLICY "Users can delete their own profile"
  ON public.builder_profiles
  FOR DELETE
  USING (auth.uid() = user_id);

-- 4. Index for fast feed ordering
CREATE INDEX IF NOT EXISTS idx_builder_profiles_created_at
  ON public.builder_profiles(created_at DESC);

-- 5. Optional: Storage bucket for avatars (if you add photo upload later)
-- INSERT INTO storage.buckets (id, name, public) VALUES ('avatars', 'avatars', true);
