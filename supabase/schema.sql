-- WaYaSay Database Schema
-- Run this in the Supabase SQL editor

-- Challenges table
CREATE TABLE IF NOT EXISTS challenges (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  date date NOT NULL UNIQUE,
  phrase text NOT NULL,
  phonetic text,
  difficulty text NOT NULL CHECK (difficulty IN ('easy', 'medium', 'hard')),
  dialect text NOT NULL CHECK (dialect IN ('jamaican', 'trinidadian', 'bajan', 'guyanese')),
  correct_meaning text NOT NULL,
  wrong_options text[] NOT NULL,
  cultural_context text NOT NULL,
  example_sentence text NOT NULL,
  audio_url text,
  created_at timestamptz DEFAULT now()
);

-- Index for fast date lookups
CREATE INDEX IF NOT EXISTS idx_challenges_date ON challenges (date);

-- Enable RLS
ALTER TABLE challenges ENABLE ROW LEVEL SECURITY;

-- Public read policy for challenges
CREATE POLICY "Anyone can read challenges"
  ON challenges
  FOR SELECT
  TO anon, authenticated
  USING (true);

-- Leaderboard table
CREATE TABLE IF NOT EXISTS leaderboard (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  name text NOT NULL CHECK (char_length(name) <= 20),
  streak integer NOT NULL CHECK (streak >= 0),
  created_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE leaderboard ENABLE ROW LEVEL SECURITY;

-- Public read policy for leaderboard
CREATE POLICY "Anyone can read leaderboard"
  ON leaderboard
  FOR SELECT
  TO anon, authenticated
  USING (true);

-- Public insert policy for leaderboard
CREATE POLICY "Anyone can insert to leaderboard"
  ON leaderboard
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

-- Create storage bucket for audio files
INSERT INTO storage.buckets (id, name, public)
VALUES ('audio', 'audio', true)
ON CONFLICT (id) DO NOTHING;

-- Public read policy for audio bucket
CREATE POLICY "Public audio access"
  ON storage.objects
  FOR SELECT
  TO anon, authenticated
  USING (bucket_id = 'audio');
