/*
# Candidatures d'ambassadeurs

1. Résumé
- Crée la table `ambassador_applications` pour recueillir les candidatures
  au réseau des ambassadeurs H3E, envoyées depuis la page
  « Réseau des ambassadeurs ».
- Les candidatures sont visibles et gérées par les administrateurs depuis
  le tableau de bord (nouvel onglet « Candidatures Ambassadeurs »).

2. Nouvelle table
- `ambassador_applications` : id, full_name, email, phone, promo_year,
  field, linkedin_url, message, status ('pending' | 'approved' | 'rejected'),
  created_at.

3. Sécurité
- RLS activé.
- INSERT : ouvert à tous (anon + authenticated) — c'est un formulaire public.
- SELECT / UPDATE / DELETE : réservés aux administrateurs (liste blanche
  d'e-mails via la fonction `is_admin()`).
- Grants : INSERT sur anon + authenticated ; SELECT/UPDATE/DELETE sur
  authenticated uniquement.

4. Notes
- Migration idempotente (DROP POLICY IF EXISTS avant création).
- Aucune donnée existante n'est modifiée.
*/

CREATE TABLE IF NOT EXISTS public.ambassador_applications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL DEFAULT '',
  promo_year text NOT NULL DEFAULT '',
  field text NOT NULL DEFAULT '',
  linkedin_url text NOT NULL DEFAULT '',
  message text NOT NULL DEFAULT '',
  status text NOT NULL DEFAULT 'pending',
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.ambassador_applications ENABLE ROW LEVEL SECURITY;

-- Dépôt public d'une candidature

DROP POLICY IF EXISTS "Anyone can submit ambassador application" ON public.ambassador_applications;
CREATE POLICY "Anyone can submit ambassador application" ON public.ambassador_applications
  FOR INSERT TO anon, authenticated
  WITH CHECK (true);

-- Lecture et gestion réservées aux administrateurs

DROP POLICY IF EXISTS "Admins can read ambassador applications" ON public.ambassador_applications;
CREATE POLICY "Admins can read ambassador applications" ON public.ambassador_applications
  FOR SELECT TO authenticated
  USING (public.is_admin());

DROP POLICY IF EXISTS "Admins can update ambassador applications" ON public.ambassador_applications;
CREATE POLICY "Admins can update ambassador applications" ON public.ambassador_applications
  FOR UPDATE TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Admins can delete ambassador applications" ON public.ambassador_applications;
CREATE POLICY "Admins can delete ambassador applications" ON public.ambassador_applications
  FOR DELETE TO authenticated
  USING (public.is_admin());

-- Grants

GRANT INSERT ON public.ambassador_applications TO anon, authenticated;

GRANT SELECT, UPDATE, DELETE ON public.ambassador_applications TO authenticated;
