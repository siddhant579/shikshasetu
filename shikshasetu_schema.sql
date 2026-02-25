-- ═══════════════════════════════════════════════════════════════════════════
--  ShikshaSetu — Complete Supabase SQL Schema
--  Run this entire script in: Supabase Dashboard → SQL Editor → New Query
-- ═══════════════════════════════════════════════════════════════════════════


-- ─────────────────────────────────────────────────────────────────────────────
-- 1. EXTENSIONS
-- ─────────────────────────────────────────────────────────────────────────────
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";      -- UUID generation
CREATE EXTENSION IF NOT EXISTS "pgcrypto";        -- Encryption helpers


-- ─────────────────────────────────────────────────────────────────────────────
-- 2. PROFILES TABLE
--    One row per authenticated user. Extends auth.users.
-- ─────────────────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.profiles (
  id               UUID        PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email            TEXT,
  name             TEXT,
  avatar_url       TEXT,

  -- Credit system: new users get 3 free PDF downloads
  credits          INTEGER     NOT NULL DEFAULT 3 CHECK (credits >= 0),

  -- Subscription
  is_pro           BOOLEAN     NOT NULL DEFAULT FALSE,
  plan             TEXT        CHECK (plan IN ('monthly', 'yearly', NULL)),
  pro_started_at   TIMESTAMPTZ,
  pro_expires_at   TIMESTAMPTZ,

  -- Stats (denormalised for fast dashboard reads)
  total_papers     INTEGER     NOT NULL DEFAULT 0,
  total_downloads  INTEGER     NOT NULL DEFAULT 0,

  created_at       TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at       TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Index for quick lookup by email
CREATE INDEX IF NOT EXISTS idx_profiles_email ON public.profiles(email);


-- ─────────────────────────────────────────────────────────────────────────────
-- 3. PAPERS TABLE
--    Stores every question paper created by a user.
-- ─────────────────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.papers (
  id           UUID        PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id      UUID        NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,

  -- Basic metadata
  title        TEXT        NOT NULL DEFAULT 'Untitled Paper',
  subject      TEXT,                                -- Physics | Chemistry | Mathematics
  class        TEXT,                                -- 10 | 11 | 12 | JEE | NEET
  template_id  INTEGER,                             -- Refers to TEMPLATES array in frontend

  -- Paper meta (stored as JSONB for flexibility)
  -- Shape: { institute, teacher, marks, duration }
  meta         JSONB       NOT NULL DEFAULT '{}',

  -- Questions array (stored as JSONB)
  -- Shape: [{ id, type, text, marks, options, answer, imageUrl }]
  questions    JSONB       NOT NULL DEFAULT '[]',

  -- Stats
  downloads    INTEGER     NOT NULL DEFAULT 0,

  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_papers_user_id   ON public.papers(user_id);
CREATE INDEX IF NOT EXISTS idx_papers_subject    ON public.papers(subject);
CREATE INDEX IF NOT EXISTS idx_papers_created_at ON public.papers(created_at DESC);


-- ─────────────────────────────────────────────────────────────────────────────
-- 4. PAYMENT_REQUESTS TABLE
--    Tracks UPI payment submissions awaiting manual verification.
-- ─────────────────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.payment_requests (
  id             UUID        PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id        UUID        NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,

  plan           TEXT        NOT NULL CHECK (plan IN ('monthly', 'yearly')),
  amount         INTEGER     NOT NULL,              -- Amount in INR (200 or 2000)
  utr_number     TEXT        NOT NULL,              -- Transaction / UTR ID from user
  upi_id         TEXT        NOT NULL DEFAULT 'shikshasetu@upi',

  -- Verification status
  status         TEXT        NOT NULL DEFAULT 'pending'
                             CHECK (status IN ('pending', 'verified', 'rejected')),
  verified_at    TIMESTAMPTZ,
  verified_by    TEXT,                              -- Admin email / identifier
  rejection_note TEXT,

  created_at     TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at     TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_payment_requests_user_id ON public.payment_requests(user_id);
CREATE INDEX IF NOT EXISTS idx_payment_requests_status  ON public.payment_requests(status);


-- ─────────────────────────────────────────────────────────────────────────────
-- 5. PAPER_IMAGES TABLE  (Supabase Storage integration)
--    Tracks images uploaded for individual questions.
-- ─────────────────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.paper_images (
  id           UUID        PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id      UUID        NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  paper_id     UUID        REFERENCES public.papers(id) ON DELETE CASCADE,
  question_id  TEXT,                                -- Local question id from JSONB

  storage_path TEXT        NOT NULL,               -- Path in Supabase Storage bucket
  public_url   TEXT        NOT NULL,               -- CDN URL for rendering
  file_name    TEXT,
  file_size    INTEGER,                             -- Bytes
  mime_type    TEXT,

  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_paper_images_paper_id ON public.paper_images(paper_id);


-- ─────────────────────────────────────────────────────────────────────────────
-- 6. FUNCTIONS
-- ─────────────────────────────────────────────────────────────────────────────

-- 6a. Auto-update `updated_at` on any row change
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER LANGUAGE plpgsql AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$;


-- 6b. Safely decrement credits (never goes below 0)
CREATE OR REPLACE FUNCTION public.decrement_credit(p_user_id UUID)
RETURNS INTEGER LANGUAGE plpgsql SECURITY DEFINER AS $$
DECLARE
  v_new_credits INTEGER;
BEGIN
  UPDATE public.profiles
  SET    credits = GREATEST(0, credits - 1)
  WHERE  id = p_user_id
    AND  is_pro = FALSE          -- Pro users never lose credits
    AND  credits > 0
  RETURNING credits INTO v_new_credits;

  RETURN COALESCE(v_new_credits, -1);  -- -1 means "already 0 or user is Pro"
END;
$$;


-- 6c. Activate Pro subscription after payment verification
CREATE OR REPLACE FUNCTION public.activate_pro(p_user_id UUID, p_plan TEXT)
RETURNS VOID LANGUAGE plpgsql SECURITY DEFINER AS $$
DECLARE
  v_days INTEGER;
BEGIN
  v_days := CASE p_plan WHEN 'yearly' THEN 365 ELSE 30 END;

  UPDATE public.profiles
  SET
    is_pro         = TRUE,
    plan           = p_plan,
    pro_started_at = NOW(),
    pro_expires_at = NOW() + (v_days || ' days')::INTERVAL,
    updated_at     = NOW()
  WHERE id = p_user_id;
END;
$$;


-- 6d. Increment paper download counter + user total
CREATE OR REPLACE FUNCTION public.record_download(p_paper_id UUID, p_user_id UUID)
RETURNS VOID LANGUAGE plpgsql SECURITY DEFINER AS $$
BEGIN
  -- Increment on the paper
  UPDATE public.papers
  SET    downloads = downloads + 1,
         updated_at = NOW()
  WHERE  id = p_paper_id;

  -- Increment on the user profile
  UPDATE public.profiles
  SET    total_downloads = total_downloads + 1,
         updated_at = NOW()
  WHERE  id = p_user_id;
END;
$$;


-- 6e. Auto-create profile when a new user signs up via Supabase Auth
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER LANGUAGE plpgsql SECURITY DEFINER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, name, avatar_url)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', split_part(NEW.email, '@', 1)),
    NEW.raw_user_meta_data->>'avatar_url'
  )
  ON CONFLICT (id) DO NOTHING;   -- Safe re-run guard
  RETURN NEW;
END;
$$;


-- 6f. Increment total_papers counter when a paper is inserted
CREATE OR REPLACE FUNCTION public.increment_paper_count()
RETURNS TRIGGER LANGUAGE plpgsql AS $$
BEGIN
  UPDATE public.profiles
  SET    total_papers = total_papers + 1,
         updated_at   = NOW()
  WHERE  id = NEW.user_id;
  RETURN NEW;
END;
$$;


-- 6g. Decrement total_papers counter when a paper is deleted
CREATE OR REPLACE FUNCTION public.decrement_paper_count()
RETURNS TRIGGER LANGUAGE plpgsql AS $$
BEGIN
  UPDATE public.profiles
  SET    total_papers = GREATEST(0, total_papers - 1),
         updated_at   = NOW()
  WHERE  id = OLD.user_id;
  RETURN OLD;
END;
$$;


-- ─────────────────────────────────────────────────────────────────────────────
-- 7. TRIGGERS
-- ─────────────────────────────────────────────────────────────────────────────

-- Auto-update updated_at timestamps
CREATE TRIGGER trg_profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TRIGGER trg_papers_updated_at
  BEFORE UPDATE ON public.papers
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TRIGGER trg_payment_requests_updated_at
  BEFORE UPDATE ON public.payment_requests
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- Auto-create profile on signup
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Paper count tracking
CREATE TRIGGER trg_papers_insert_count
  AFTER INSERT ON public.papers
  FOR EACH ROW EXECUTE FUNCTION public.increment_paper_count();

CREATE TRIGGER trg_papers_delete_count
  AFTER DELETE ON public.papers
  FOR EACH ROW EXECUTE FUNCTION public.decrement_paper_count();


-- ─────────────────────────────────────────────────────────────────────────────
-- 8. ROW-LEVEL SECURITY (RLS)
-- ─────────────────────────────────────────────────────────────────────────────
ALTER TABLE public.profiles        ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.papers          ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.payment_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.paper_images    ENABLE ROW LEVEL SECURITY;

-- Profiles: users can only see/edit their own row
CREATE POLICY "profiles_select_own" ON public.profiles
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "profiles_update_own" ON public.profiles
  FOR UPDATE USING (auth.uid() = id);

-- Papers: full CRUD on own papers only
CREATE POLICY "papers_select_own" ON public.papers
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "papers_insert_own" ON public.papers
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "papers_update_own" ON public.papers
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "papers_delete_own" ON public.papers
  FOR DELETE USING (auth.uid() = user_id);

-- Payment requests: insert own, select own
CREATE POLICY "payments_insert_own" ON public.payment_requests
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "payments_select_own" ON public.payment_requests
  FOR SELECT USING (auth.uid() = user_id);

-- Paper images: full CRUD on own images
CREATE POLICY "images_select_own" ON public.paper_images
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "images_insert_own" ON public.paper_images
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "images_delete_own" ON public.paper_images
  FOR DELETE USING (auth.uid() = user_id);


-- ─────────────────────────────────────────────────────────────────────────────
-- 9. STORAGE BUCKET  (run separately if needed)
-- ─────────────────────────────────────────────────────────────────────────────
-- Creates a private bucket for question diagram uploads.
-- In Supabase Dashboard → Storage → New Bucket, OR via SQL:

INSERT INTO storage.buckets (id, name, public)
VALUES ('paper-images', 'paper-images', false)
ON CONFLICT (id) DO NOTHING;

-- Allow authenticated users to upload to their own folder
CREATE POLICY "storage_upload_own" ON storage.objects
  FOR INSERT WITH CHECK (
    bucket_id = 'paper-images' AND
    auth.uid()::text = (storage.foldername(name))[1]
  );

-- Allow authenticated users to read their own images
CREATE POLICY "storage_read_own" ON storage.objects
  FOR SELECT USING (
    bucket_id = 'paper-images' AND
    auth.uid()::text = (storage.foldername(name))[1]
  );

-- Allow authenticated users to delete their own images
CREATE POLICY "storage_delete_own" ON storage.objects
  FOR DELETE USING (
    bucket_id = 'paper-images' AND
    auth.uid()::text = (storage.foldername(name))[1]
  );


-- ─────────────────────────────────────────────────────────────────────────────
-- 10. SUPABASE AUTH — Enable Providers
--     Do this in Dashboard → Authentication → Providers (not via SQL):
--     ✅ Email (OTP / Magic Link) — enable "Email OTP"
--     ✅ Google OAuth — add Client ID + Secret from Google Cloud Console
-- ─────────────────────────────────────────────────────────────────────────────


-- ─────────────────────────────────────────────────────────────────────────────
-- ✅ DONE — Verify setup with these test queries:
-- ─────────────────────────────────────────────────────────────────────────────
/*
SELECT table_name FROM information_schema.tables
WHERE table_schema = 'public'
ORDER BY table_name;

SELECT trigger_name, event_object_table
FROM information_schema.triggers
WHERE trigger_schema = 'public';
*/
