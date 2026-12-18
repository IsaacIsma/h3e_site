/*
# Administrateurs identifies par e-mail + fonction is_admin()

1. Resume
- Remplace la table `admins` (clee sur user_id) par une liste blanche d'adresses
  e-mail administrateurs. La table etait vide : aucune donnee n'est perdue.
- Cree la fonction `public.is_admin()` (SECURITY DEFINER) qui verifie si
  l'utilisateur connecte figure dans la liste blanche (comparaison entre
  l'e-mail du jeton de session et la table `admins`).
- Recree les politiques d'ecriture des 5 tables de contenu pour utiliser
  `is_admin()`.
- Pre-configure le compte administrateur : admin@educationh3e.com.

2. Tables modifiees
- `admins` : recreee avec `email` (text, cle primaire) au lieu de `user_id`.
- `courses`, `events`, `partners`, `alumni_profiles`, `donation_tiers` :
  politiques INSERT/UPDATE/DELETE rebranchees sur `is_admin()`.

3. Securite
- `is_admin()` : EXECUTE retire de PUBLIC et anon, accorde a authenticated.
- Lecture publique du contenu inchangee (SELECT anon + authenticated).
- La table `admins` est lisible uniquement par les administrateurs.

4. Notes
- L'utilisateur devra creer son compte une seule fois depuis la page
  Administrateur du site avec l'adresse admin@educationh3e.com pour obtenir
  les droits d'ecriture.
*/

-- Nettoyage des politiques dependantes ---------------------------------------

DROP POLICY IF EXISTS "Admins can insert courses" ON public.courses;
DROP POLICY IF EXISTS "Admins can update courses" ON public.courses;
DROP POLICY IF EXISTS "Admins can delete courses" ON public.courses;
DROP POLICY IF EXISTS "Admins can insert events" ON public.events;
DROP POLICY IF EXISTS "Admins can update events" ON public.events;
DROP POLICY IF EXISTS "Admins can delete events" ON public.events;
DROP POLICY IF EXISTS "Admins can insert partners" ON public.partners;
DROP POLICY IF EXISTS "Admins can update partners" ON public.partners;
DROP POLICY IF EXISTS "Admins can delete partners" ON public.partners;
DROP POLICY IF EXISTS "Admins can insert alumni profiles" ON public.alumni_profiles;
DROP POLICY IF EXISTS "Admins can update alumni profiles" ON public.alumni_profiles;
DROP POLICY IF EXISTS "Admins can delete alumni profiles" ON public.alumni_profiles;
DROP POLICY IF EXISTS "Admins can insert donation tiers" ON public.donation_tiers;
DROP POLICY IF EXISTS "Admins can update donation tiers" ON public.donation_tiers;
DROP POLICY IF EXISTS "Admins can delete donation tiers" ON public.donation_tiers;
DROP POLICY IF EXISTS "Users can read own admin row" ON public.admins;

-- Nouvelle table admins (liste blanche d'e-mails) ----------------------------

DROP TABLE IF EXISTS public.admins;

CREATE TABLE public.admins (
  email text PRIMARY KEY,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.admins ENABLE ROW LEVEL SECURITY;

INSERT INTO public.admins (email) VALUES ('admin@educationh3e.com');

CREATE POLICY "Admins can read admin list" ON public.admins
  FOR SELECT TO authenticated
  USING (email = auth.jwt() ->> 'email');

-- Fonction utilitaire --------------------------------------------------------

CREATE OR REPLACE FUNCTION public.is_admin() RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.admins
    WHERE email = auth.jwt() ->> 'email'
  );
$$;

REVOKE EXECUTE ON FUNCTION public.is_admin() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.is_admin() TO authenticated;

-- Politiques d'ecriture rebranchees sur is_admin() ---------------------------

-- courses
CREATE POLICY "Admins can insert courses" ON public.courses
  FOR INSERT TO authenticated WITH CHECK (public.is_admin());
CREATE POLICY "Admins can update courses" ON public.courses
  FOR UPDATE TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());
CREATE POLICY "Admins can delete courses" ON public.courses
  FOR DELETE TO authenticated USING (public.is_admin());

-- events
CREATE POLICY "Admins can insert events" ON public.events
  FOR INSERT TO authenticated WITH CHECK (public.is_admin());
CREATE POLICY "Admins can update events" ON public.events
  FOR UPDATE TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());
CREATE POLICY "Admins can delete events" ON public.events
  FOR DELETE TO authenticated USING (public.is_admin());

-- partners
CREATE POLICY "Admins can insert partners" ON public.partners
  FOR INSERT TO authenticated WITH CHECK (public.is_admin());
CREATE POLICY "Admins can update partners" ON public.partners
  FOR UPDATE TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());
CREATE POLICY "Admins can delete partners" ON public.partners
  FOR DELETE TO authenticated USING (public.is_admin());

-- alumni_profiles
CREATE POLICY "Admins can insert alumni profiles" ON public.alumni_profiles
  FOR INSERT TO authenticated WITH CHECK (public.is_admin());
CREATE POLICY "Admins can update alumni profiles" ON public.alumni_profiles
  FOR UPDATE TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());
CREATE POLICY "Admins can delete alumni profiles" ON public.alumni_profiles
  FOR DELETE TO authenticated USING (public.is_admin());

-- donation_tiers
CREATE POLICY "Admins can insert donation tiers" ON public.donation_tiers
  FOR INSERT TO authenticated WITH CHECK (public.is_admin());
CREATE POLICY "Admins can update donation tiers" ON public.donation_tiers
  FOR UPDATE TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());
CREATE POLICY "Admins can delete donation tiers" ON public.donation_tiers
  FOR DELETE TO authenticated USING (public.is_admin());