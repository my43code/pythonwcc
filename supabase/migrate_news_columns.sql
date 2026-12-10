-- =============================================================
-- Migration: Add author_name, image2_url, video_url to news table
-- Run this in Supabase SQL Editor if the news table already exists
-- =============================================================

ALTER TABLE news ADD COLUMN IF NOT EXISTS author_name text DEFAULT '';
ALTER TABLE news ADD COLUMN IF NOT EXISTS image2_url text;
ALTER TABLE news ADD COLUMN IF NOT EXISTS video_url text;
