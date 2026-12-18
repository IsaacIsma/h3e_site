/*
# Tables de contenu gérées par les administrateurs

1. Résumé
- Crée 5 tables de contenu pour la plateforme H3E : courses (formations),
  events (événements), partners (partenaires), alumni_profiles (profils
  alumni affichés dans la Marketplace), donation_tiers (niveaux de don).
- Crée la table de liaison admins (utilisateur auth ↔ rôle administrateur).

2. Nouvelles tables
- `admins`            : user_id (uuid, clé primaire, référence auth.users) —
                        liste blanche des comptes administrateurs.
- `courses`           : formations. id, title, description, category, level,
                        duration, students, rating, price, instructor,
                        featured, position, created_at.
- `events`            : événements. id, title, description, event_date (date),
                        end_date (date, optionnel), time_label, location,
                        is_online, attendees, max_attendees, category, status
                        ('upcoming' | 'past'), position, created_at.
- `partners`          : partenaires. id, name, description, sector, type,
                        position, created_at.
- `alumni_profiles`   : profils alumni (Marketplace). id, name, role, promo_year,
                        field, location, quote, linkedin_url, position, created_at.
- `donation_tiers`    : niveaux de don. id, name, amount_label, period_label,
                        description, features (text[]), popular, position, created_at.

3. Sécurité
- RLS activé sur toutes les tables.
- Lecture (SELECT) publique : `anon` + `authenticated` peuvent lire le contenu
  affiché sur le site public.
- Écriture (INSERT / UPDATE / DELETE) : réservée aux utilisateurs dont l'id
  figure dans la table `admins`, via des sous-requêtes de politique.
- Grants : SELECT sur anon + authenticated ; INSERT/UPDATE/DELETE sur
  authenticated uniquement.

4. Notes
- Aucune donnée n'est supprimée ; migration idempotente (IF NOT EXISTS /
  DROP POLICY IF EXISTS).
- `position` permet de réordonner l'affichage ; `status` des événements est
  libre ('upcoming'/'past') pour rester simple côté interface admin.
*/

-- Tables de contenu ---------------------------------------------------------

CREATE TABLE IF NOT EXISTS public.courses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL DEFAULT '',
  category text NOT NULL DEFAULT 'General',
  level text NOT NULL DEFAULT 'Debutant',
  duration text NOT NULL DEFAULT '',
  students integer NOT NULL DEFAULT 0,
  rating numeric(2,1) NOT NULL DEFAULT 4.5,
  price text NOT NULL DEFAULT 'Gratuit',
  instructor text NOT NULL DEFAULT '',
  featured boolean NOT NULL DEFAULT false,
  position integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL DEFAULT '',
  event_date date NOT NULL DEFAULT CURRENT_DATE,
  end_date date,
  time_label text NOT NULL DEFAULT '',
  location text NOT NULL DEFAULT '',
  is_online boolean NOT NULL DEFAULT false,
  attendees integer NOT NULL DEFAULT 0,
  max_attendees integer NOT NULL DEFAULT 0,
  category text NOT NULL DEFAULT 'Conference',
  status text NOT NULL DEFAULT 'upcoming',
  position integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.partners (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text NOT NULL DEFAULT '',
  sector text NOT NULL DEFAULT 'General',
  type text NOT NULL DEFAULT 'Entreprise',
  position integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.alumni_profiles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  role text NOT NULL DEFAULT '',
  promo_year text NOT NULL DEFAULT '',
  field text NOT NULL DEFAULT '',
  location text NOT NULL DEFAULT '',
  quote text NOT NULL DEFAULT '',
  linkedin_url text NOT NULL DEFAULT '',
  position integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.donation_tiers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  amount_label text NOT NULL DEFAULT '',
  period_label text NOT NULL DEFAULT '/ mois',
  description text NOT NULL DEFAULT '',
  features text[] NOT NULL DEFAULT '{}',
  popular boolean NOT NULL DEFAULT false,
  position integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- Liste blanche des administrateurs ----------------------------------------

CREATE TABLE IF NOT EXISTS public.admins (
  user_id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- RLS -----------------------------------------------------------------------

ALTER TABLE public.courses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.partners ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.alumni_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.donation_tiers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admins ENABLE ROW LEVEL SECURITY;

-- Lecture publique du contenu

DROP POLICY IF EXISTS "Public can read courses" ON public.courses;
CREATE POLICY "Public can read courses" ON public.courses
  FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "Public can read events" ON public.events;
CREATE POLICY "Public can read events" ON public.events
  FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "Public can read partners" ON public.partners;
CREATE POLICY "Public can read partners" ON public.partners
  FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "Public can read alumni profiles" ON public.alumni_profiles;
CREATE POLICY "Public can read alumni profiles" ON public.alumni_profiles
  FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "Public can read donation tiers" ON public.donation_tiers;
CREATE POLICY "Public can read donation tiers" ON public.donation_tiers
  FOR SELECT TO anon, authenticated USING (true);

-- Un utilisateur connecté peut vérifier s'il est admin (nécessaire pour la UI)

DROP POLICY IF EXISTS "Users can read own admin row" ON public.admins;
CREATE POLICY "Users can read own admin row" ON public.admins
  FOR SELECT TO authenticated USING (auth.uid() = user_id);

-- Écriture réservée aux administrateurs (via liste blanche)

DROP POLICY IF EXISTS "Admins can insert courses" ON public.courses;
CREATE POLICY "Admins can insert courses" ON public.courses
  FOR INSERT TO authenticated
  WITH CHECK (EXISTS (SELECT 1 FROM public.admins WHERE user_id = auth.uid()));

DROP POLICY IF EXISTS "Admins can update courses" ON public.courses;
CREATE POLICY "Admins can update courses" ON public.courses
  FOR UPDATE TO authenticated
  USING (EXISTS (SELECT 1 FROM public.admins WHERE user_id = auth.uid()))
  WITH CHECK (EXISTS (SELECT 1 FROM public.admins WHERE user_id = auth.uid()));

DROP POLICY IF EXISTS "Admins can delete courses" ON public.courses;
CREATE POLICY "Admins can delete courses" ON public.courses
  FOR DELETE TO authenticated
  USING (EXISTS (SELECT 1 FROM public.admins WHERE user_id = auth.uid()));

DROP POLICY IF EXISTS "Admins can insert events" ON public.events;
CREATE POLICY "Admins can insert events" ON public.events
  FOR INSERT TO authenticated
  WITH CHECK (EXISTS (SELECT 1 FROM public.admins WHERE user_id = auth.uid()));

DROP POLICY IF EXISTS "Admins can update events" ON public.events;
CREATE POLICY "Admins can update events" ON public.events
  FOR UPDATE TO authenticated
  USING (EXISTS (SELECT 1 FROM public.admins WHERE user_id = auth.uid()))
  WITH CHECK (EXISTS (SELECT 1 FROM public.admins WHERE user_id = auth.uid()));

DROP POLICY IF EXISTS "Admins can delete events" ON public.events;
CREATE POLICY "Admins can delete events" ON public.events
  FOR DELETE TO authenticated
  USING (EXISTS (SELECT 1 FROM public.admins WHERE user_id = auth.uid()));

DROP POLICY IF EXISTS "Admins can insert partners" ON public.partners;
CREATE POLICY "Admins can insert partners" ON public.partners
  FOR INSERT TO authenticated
  WITH CHECK (EXISTS (SELECT 1 FROM public.admins WHERE user_id = auth.uid()));

DROP POLICY IF EXISTS "Admins can update partners" ON public.partners;
CREATE POLICY "Admins can update partners" ON public.partners
  FOR UPDATE TO authenticated
  USING (EXISTS (SELECT 1 FROM public.admins WHERE user_id = auth.uid()))
  WITH CHECK (EXISTS (SELECT 1 FROM public.admins WHERE user_id = auth.uid()));

DROP POLICY IF EXISTS "Admins can delete partners" ON public.partners;
CREATE POLICY "Admins can delete partners" ON public.partners
  FOR DELETE TO authenticated
  USING (EXISTS (SELECT 1 FROM public.admins WHERE user_id = auth.uid()));

DROP POLICY IF EXISTS "Admins can insert alumni profiles" ON public.alumni_profiles;
CREATE POLICY "Admins can insert alumni profiles" ON public.alumni_profiles
  FOR INSERT TO authenticated
  WITH CHECK (EXISTS (SELECT 1 FROM public.admins WHERE user_id = auth.uid()));

DROP POLICY IF EXISTS "Admins can update alumni profiles" ON public.alumni_profiles;
CREATE POLICY "Admins can update alumni profiles" ON public.alumni_profiles
  FOR UPDATE TO authenticated
  USING (EXISTS (SELECT 1 FROM public.admins WHERE user_id = auth.uid()))
  WITH CHECK (EXISTS (SELECT 1 FROM public.admins WHERE user_id = auth.uid()));

DROP POLICY IF EXISTS "Admins can delete alumni profiles" ON public.alumni_profiles;
CREATE POLICY "Admins can delete alumni profiles" ON public.alumni_profiles
  FOR DELETE TO authenticated
  USING (EXISTS (SELECT 1 FROM public.admins WHERE user_id = auth.uid()));

DROP POLICY IF EXISTS "Admins can insert donation tiers" ON public.donation_tiers;
CREATE POLICY "Admins can insert donation tiers" ON public.donation_tiers
  FOR INSERT TO authenticated
  WITH CHECK (EXISTS (SELECT 1 FROM public.admins WHERE user_id = auth.uid()));

DROP POLICY IF EXISTS "Admins can update donation tiers" ON public.donation_tiers;
CREATE POLICY "Admins can update donation tiers" ON public.donation_tiers
  FOR UPDATE TO authenticated
  USING (EXISTS (SELECT 1 FROM public.admins WHERE user_id = auth.uid()))
  WITH CHECK (EXISTS (SELECT 1 FROM public.admins WHERE user_id = auth.uid()));

DROP POLICY IF EXISTS "Admins can delete donation tiers" ON public.donation_tiers;
CREATE POLICY "Admins can delete donation tiers" ON public.donation_tiers
  FOR DELETE TO authenticated
  USING (EXISTS (SELECT 1 FROM public.admins WHERE user_id = auth.uid()));

-- Grants ---------------------------------------------------------------------

GRANT SELECT ON public.courses, public.events, public.partners,
  public.alumni_profiles, public.donation_tiers, public.admins
  TO anon, authenticated;

GRANT INSERT, UPDATE, DELETE ON public.courses, public.events, public.partners,
  public.alumni_profiles, public.donation_tiers
  TO authenticated;