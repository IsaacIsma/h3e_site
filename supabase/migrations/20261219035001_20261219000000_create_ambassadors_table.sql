/*
# Table des ambassadeurs (réseau des ambassadeurs)

1. Résumé
- Crée une table `ambassadors` distincte de `alumni_profiles` (Marketplace),
  car le réseau des ambassadeurs et la marketplace sont deux sections
  différentes du site, gérées séparément depuis l'administration.

2. Nouvelles tables
- `ambassadors` : profils affichés sur la page « Réseau des ambassadeurs ».
  id, name, role, promo_year, field, location, quote, linkedin_url,
  position, created_at (même structure que `alumni_profiles`).

3. Sécurité
- RLS activé.
- Lecture (SELECT) publique : anon + authenticated.
- Écriture (INSERT / UPDATE / DELETE) : réservée aux administrateurs
  (e-mail présent dans la table `admins`), comme pour les autres tables
  de contenu.
- Grants : SELECT sur anon + authenticated ; INSERT/UPDATE/DELETE sur
  authenticated uniquement.

4. Notes
- Migration idempotente (IF NOT EXISTS / DROP POLICY IF EXISTS).
- Aucune donnée existante n'est modifiée ni supprimée.
*/

CREATE TABLE IF NOT EXISTS public.ambassadors (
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

ALTER TABLE public.ambassadors ENABLE ROW LEVEL SECURITY;

-- Lecture publique du contenu

DROP POLICY IF EXISTS "Public can read ambassadors" ON public.ambassadors;
CREATE POLICY "Public can read ambassadors" ON public.ambassadors
  FOR SELECT TO anon, authenticated USING (true);

-- Écriture réservée aux administrateurs (via la liste blanche d'e-mails)

DROP POLICY IF EXISTS "Admins can insert ambassadors" ON public.ambassadors;
CREATE POLICY "Admins can insert ambassadors" ON public.ambassadors
  FOR INSERT TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.admins
      WHERE lower(admins.email) = lower((SELECT auth.email()))
    )
  );

DROP POLICY IF EXISTS "Admins can update ambassadors" ON public.ambassadors;
CREATE POLICY "Admins can update ambassadors" ON public.ambassadors
  FOR UPDATE TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.admins
      WHERE lower(admins.email) = lower((SELECT auth.email()))
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.admins
      WHERE lower(admins.email) = lower((SELECT auth.email()))
    )
  );

DROP POLICY IF EXISTS "Admins can delete ambassadors" ON public.ambassadors;
CREATE POLICY "Admins can delete ambassadors" ON public.ambassadors
  FOR DELETE TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.admins
      WHERE lower(admins.email) = lower((SELECT auth.email()))
    )
  );

-- Grants

GRANT SELECT ON public.ambassadors TO anon, authenticated;

GRANT INSERT, UPDATE, DELETE ON public.ambassadors TO authenticated;
