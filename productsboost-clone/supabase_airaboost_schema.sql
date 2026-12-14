-- =========================================================================
-- AIRABoost Full Production Schema for Supabase (PostgreSQL + RLS)
-- Paste this into Supabase Dashboard -> SQL Editor -> Run
-- Owner Admin Email: deepkumarnandvana8134@gmail.com
-- =========================================================================

-- 1. Registered Users / Profiles
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL DEFAULT 'Maker',
  role TEXT NOT NULL DEFAULT 'user' CHECK (role IN ('user', 'maker', 'admin')),
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'banned')),
  provider TEXT NOT NULL DEFAULT 'supabase',
  launches_count INTEGER NOT NULL DEFAULT 0,
  joined_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
  last_active_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- 2. Custom / Submitted AI Tools (Moderation Queue + Live Overrides)
CREATE TABLE IF NOT EXISTS public.submitted_tools (
  id TEXT PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  tagline TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  category TEXT NOT NULL,
  domain TEXT NOT NULL,
  url TEXT NOT NULL,
  pricing TEXT DEFAULT 'Freemium',
  visits INTEGER NOT NULL DEFAULT 0,
  votes INTEGER NOT NULL DEFAULT 0,
  maker_name TEXT NOT NULL DEFAULT 'Maker',
  submitted_by_email TEXT,
  boosted BOOLEAN NOT NULL DEFAULT false,
  verified BOOLEAN NOT NULL DEFAULT false,
  moderation_status TEXT NOT NULL DEFAULT 'pending' CHECK (moderation_status IN ('pending', 'approved', 'rejected')),
  rejection_reason TEXT,
  launched_at DATE NOT NULL DEFAULT CURRENT_DATE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- 3. Sponsored Ads & Featured Placements
CREATE TABLE IF NOT EXISTS public.booked_ads (
  id TEXT PRIMARY KEY,
  spot TEXT NOT NULL CHECK (spot IN ('featured', 'sidebar', 'floating', 'subpage')),
  brand_name TEXT NOT NULL,
  headline TEXT NOT NULL,
  url TEXT NOT NULL,
  cta_text TEXT NOT NULL DEFAULT 'Try now',
  week_label TEXT NOT NULL DEFAULT '7 Days',
  start_date TEXT,
  duration_days INTEGER NOT NULL DEFAULT 7,
  banner_url TEXT,
  owner_email TEXT,
  status TEXT NOT NULL DEFAULT 'approved' CHECK (status IN ('pending', 'approved', 'rejected')),
  rejection_reason TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- 4. Payments & Revenue Ledger
CREATE TABLE IF NOT EXISTS public.payments (
  id TEXT PRIMARY KEY,
  order_number TEXT UNIQUE NOT NULL,
  user_email TEXT NOT NULL,
  plan TEXT NOT NULL CHECK (plan IN ('boost', 'featured_ad', 'sidebar_ad', 'floating_ad', 'subpage_ad')),
  item_label TEXT NOT NULL,
  amount_usd NUMERIC(10, 2) NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('paid', 'pending', 'refunded')),
  gateway TEXT NOT NULL DEFAULT 'checkout_pending',
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- 5. Newsletter Subscribers
CREATE TABLE IF NOT EXISTS public.subscribers (
  id TEXT PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  source TEXT NOT NULL DEFAULT 'Website',
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'unsubscribed')),
  subscribed_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- 6. Admin Audit Logs
CREATE TABLE IF NOT EXISTS public.audit_logs (
  id TEXT PRIMARY KEY,
  actor_email TEXT NOT NULL,
  action TEXT NOT NULL,
  target TEXT NOT NULL,
  details TEXT NOT NULL DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- 7. Site Settings (Singleton Row id = 1)
CREATE TABLE IF NOT EXISTS public.site_settings (
  id INTEGER PRIMARY KEY DEFAULT 1,
  boost_price_usd NUMERIC(10, 2) NOT NULL DEFAULT 4.99,
  featured_ad_price_usd NUMERIC(10, 2) NOT NULL DEFAULT 29.00,
  sidebar_ad_price_usd NUMERIC(10, 2) NOT NULL DEFAULT 9.00,
  daily_drop_size INTEGER NOT NULL DEFAULT 30,
  auto_approve_submissions BOOLEAN NOT NULL DEFAULT false,
  maintenance_banner TEXT NOT NULL DEFAULT '',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

INSERT INTO public.site_settings (id) VALUES (1) ON CONFLICT (id) DO NOTHING;

-- =========================================================================
-- Enable Row Level Security (RLS)
-- =========================================================================
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.submitted_tools ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.booked_ads ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.subscribers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.audit_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;

-- Public Read Policies for directory content & settings
CREATE POLICY "Public read approved tools" ON public.submitted_tools
  FOR SELECT USING (moderation_status = 'approved' OR (auth.jwt() ->> 'email') = 'deepkumarnandvana8134@gmail.com');

CREATE POLICY "Public insert tool submission" ON public.submitted_tools
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Owner manage all tools" ON public.submitted_tools
  FOR ALL USING ((auth.jwt() ->> 'email') = 'deepkumarnandvana8134@gmail.com');

CREATE POLICY "Public read ads" ON public.booked_ads
  FOR SELECT USING (true);

CREATE POLICY "Public insert ads" ON public.booked_ads
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Owner manage ads" ON public.booked_ads
  FOR ALL USING ((auth.jwt() ->> 'email') = 'deepkumarnandvana8134@gmail.com');

CREATE POLICY "Public newsletter signup" ON public.subscribers
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Owner manage subscribers" ON public.subscribers
  FOR ALL USING ((auth.jwt() ->> 'email') = 'deepkumarnandvana8134@gmail.com');

CREATE POLICY "Users upsert own profile" ON public.profiles
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Users read own profile or owner reads all" ON public.profiles
  FOR SELECT USING (
    email = (auth.jwt() ->> 'email')
    OR (auth.jwt() ->> 'email') = 'deepkumarnandvana8134@gmail.com'
  );

CREATE POLICY "Owner update profiles" ON public.profiles
  FOR UPDATE USING ((auth.jwt() ->> 'email') = 'deepkumarnandvana8134@gmail.com');

CREATE POLICY "Public create pending payment" ON public.payments
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Owner manage payments" ON public.payments
  FOR ALL USING ((auth.jwt() ->> 'email') = 'deepkumarnandvana8134@gmail.com');

CREATE POLICY "Owner manage audit logs" ON public.audit_logs
  FOR ALL USING ((auth.jwt() ->> 'email') = 'deepkumarnandvana8134@gmail.com');

CREATE POLICY "Public read site settings" ON public.site_settings
  FOR SELECT USING (true);

CREATE POLICY "Owner update site settings" ON public.site_settings
  FOR ALL USING ((auth.jwt() ->> 'email') = 'deepkumarnandvana8134@gmail.com');
