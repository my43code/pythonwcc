-- =============================================================
-- Waigani Christian College — Supabase schema
-- Run this in the Supabase SQL Editor (Dashboard → SQL Editor)
-- =============================================================

-- ── Profiles (for admin auth) ─────────────────────────────────
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name text NOT NULL DEFAULT '',
  role text NOT NULL DEFAULT 'admin' CHECK (role IN ('admin','super_admin')),
  created_at timestamptz NOT NULL DEFAULT now()
);

-- ── Staff ─────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS staff (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  title text NOT NULL,
  position text DEFAULT '',
  bio text DEFAULT '',
  email text,
  phone text,
  linkedin_url text,
  photo_url text,
  display_order int DEFAULT 0,
  published boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

-- ── Programs ──────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS programs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  slug text NOT NULL UNIQUE,
  award text NOT NULL,
  duration text NOT NULL,
  fees text DEFAULT '',
  fees_breakdown text DEFAULT '',
  requirements_file text,
  summary text DEFAULT '',
  description text DEFAULT '',
  entry_requirements jsonb DEFAULT '[]',
  image_url text,
  featured boolean DEFAULT false,
  published boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

-- ── News ──────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS news (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  slug text NOT NULL UNIQUE,
  author_name text DEFAULT '',
  excerpt text DEFAULT '',
  body text DEFAULT '',
  category text DEFAULT 'Announcement',
  image_url text,
  image2_url text,
  video_url text,
  published_at timestamptz,
  published boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

-- ── Events ────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  slug text NOT NULL UNIQUE,
  summary text DEFAULT '',
  description text DEFAULT '',
  venue text,
  starts_at timestamptz NOT NULL,
  ends_at timestamptz,
  image_url text,
  registration_url text,
  published boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

-- ── Media library ─────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS media (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  media_type text NOT NULL CHECK (media_type IN ('image','video')),
  url text NOT NULL,
  thumbnail_url text,
  alt_text text DEFAULT '',
  display_order int DEFAULT 0,
  published boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

-- ── CMS pages ─────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS pages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  slug text NOT NULL UNIQUE,
  eyebrow text DEFAULT '',
  summary text DEFAULT '',
  body text DEFAULT '',
  image_url text,
  published boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

-- ── Contact submissions ───────────────────────────────────────
CREATE TABLE IF NOT EXISTS contact_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text,
  subject text NOT NULL,
  message text NOT NULL,
  status text DEFAULT 'new' CHECK (status IN ('new','read','replied','archived')),
  created_at timestamptz DEFAULT now()
);

-- ── Site settings (key-value) ─────────────────────────────────
CREATE TABLE IF NOT EXISTS site_settings (
  key text PRIMARY KEY,
  value jsonb DEFAULT '{}',
  updated_at timestamptz DEFAULT now()
);

-- =============================================================
-- NEW TABLES
-- =============================================================

-- ── Hero slides ───────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS slides (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  eyebrow text DEFAULT '',
  heading text NOT NULL,
  description text DEFAULT '',
  image_url text,
  button_text text DEFAULT 'Learn more',
  button_url text DEFAULT '/programs',
  button2_text text DEFAULT '',
  button2_url text DEFAULT '',
  display_order int DEFAULT 0,
  published boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

-- ── Documents (fees, application forms, prospectus, policies) ─
CREATE TABLE IF NOT EXISTS documents (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  slug text NOT NULL UNIQUE,
  category text NOT NULL DEFAULT 'general' CHECK (category IN ('fees','application','prospectus','policy','general')),
  description text DEFAULT '',
  file_path text,
  file_type text DEFAULT 'pdf',
  file_size int DEFAULT 0,
  display_order int DEFAULT 0,
  published boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

-- ── Testimonials ──────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS testimonials (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  role text DEFAULT '',
  quote text NOT NULL,
  photo_url text,
  display_order int DEFAULT 0,
  published boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

-- ── Banners / posters ─────────────────────────────────────────
CREATE TABLE IF NOT EXISTS banners (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  image_url text NOT NULL,
  link_url text DEFAULT '',
  placement text DEFAULT 'homepage' CHECK (placement IN ('homepage','sidebar','popup','all')),
  starts_at timestamptz,
  ends_at timestamptz,
  display_order int DEFAULT 0,
  published boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

-- ── Page sections (dynamic content blocks per page) ──────────
CREATE TABLE IF NOT EXISTS page_sections (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  page_slug text NOT NULL,
  section_type text NOT NULL CHECK (section_type IN ('card','timeline','step','requirement','date','goal','feature','facility','cta')),
  title text DEFAULT '',
  subtitle text DEFAULT '',
  content text DEFAULT '',
  image_url text,
  icon text DEFAULT '',
  link_url text DEFAULT '',
  link_label text DEFAULT '',
  display_order int DEFAULT 0,
  published boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

-- ── Student applications ──────────────────────────────────────
CREATE TABLE IF NOT EXISTS applications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  date_of_birth text,
  gender text CHECK (gender IN ('male','female','other')),
  email text NOT NULL,
  phone text NOT NULL,
  address text DEFAULT '',
  previous_school text DEFAULT '',
  grade12_gpa text DEFAULT '',
  program_applied text NOT NULL,
  personal_statement text DEFAULT '',
  guardian_name text DEFAULT '',
  guardian_phone text DEFAULT '',
  documents_url text,
  status text DEFAULT 'pending' CHECK (status IN ('pending','reviewing','accepted','rejected')),
  admin_notes text DEFAULT '',
  created_at timestamptz DEFAULT now()
);

-- =============================================================
-- STORAGE BUCKETS (create in Dashboard → Storage)
-- =============================================================
-- 1. "program-requirements" — private, PDF only
-- 2. "uploads"              — PUBLIC, images (JPG/PNG/WebP/GIF)
-- 3. "documents"            — PUBLIC, PDFs (fee sheets, forms)
--
-- For "uploads" and "documents", enable public access:
--   Dashboard → Storage → bucket → Policies → allow public SELECT
--
-- Example RLS policy for public read on "uploads" bucket:
--   CREATE POLICY "Public read" ON storage.objects
--     FOR SELECT USING (bucket_id = 'uploads');
--
-- Example RLS policy for public read on "documents" bucket:
--   CREATE POLICY "Public read" ON storage.objects
--     FOR SELECT USING (bucket_id = 'documents');

-- ── Row-level security (enable on each table) ─────────────────
-- For the service role key, RLS is bypassed. If you want
-- anon-key public reads, enable RLS and add SELECT policies:
--
-- ALTER TABLE slides ENABLE ROW LEVEL SECURITY;
-- CREATE POLICY "Public read" ON slides FOR SELECT USING (published = true);
-- (repeat for each public table)
