/*
# Gestion des vidéos du banner d'accueil

1. Résumé
- Crée la table `banner_videos` pour enregistrer les vidéos utilisées comme
  arrière-plan du banner de la page d'accueil.
- La vidéo active est choisie par l'administrateur depuis le tableau de bord.
- Les vidéos sont référencées par une URL MP4/WebM hébergée ; aucun fichier
  n'est exposé directement par la base de données.

2. Nouvelle table
- `banner_videos`
- `id` (uuid, identifiant unique)
- `title` (text, nom interne visible dans l'administration)
- `video_url` (text, URL de la vidéo MP4 ou WebM)
- `poster_url` (text, image affichée avant le chargement de la vidéo, optionnelle)
- `is_active` (boolean, permet de choisir la vidéo affichée publiquement)
- `position` (integer, ordre d'affichage dans l'administration)
- `created_at` (timestamptz, date de création)

3. Sécurité
- RLS activé.
- La lecture de la vidéo active est publique pour `anon` et `authenticated`.
- L'ajout, la modification et la suppression sont réservés aux comptes
  administrateurs vérifiés par `public.is_admin()`.
- Les grants limitent l'écriture au rôle `authenticated`.

4. Notes
- La table est idempotente et ne supprime aucune donnée existante.
- L'administrateur doit fournir une URL directe vers un fichier vidéo MP4 ou
  WebM accessible par le navigateur.
*/

CREATE TABLE IF NOT EXISTS public.banner_videos (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  video_url text NOT NULL,
  poster_url text NOT NULL DEFAULT '',
  is_active boolean NOT NULL DEFAULT false,
  position integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.banner_videos ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public can read banner videos" ON public.banner_videos;
CREATE POLICY "Public can read banner videos" ON public.banner_videos
  FOR SELECT TO anon, authenticated USING (is_active = true);

DROP POLICY IF EXISTS "Admins can insert banner videos" ON public.banner_videos;
CREATE POLICY "Admins can insert banner videos" ON public.banner_videos
  FOR INSERT TO authenticated WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Admins can update banner videos" ON public.banner_videos;
CREATE POLICY "Admins can update banner videos" ON public.banner_videos
  FOR UPDATE TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Admins can delete banner videos" ON public.banner_videos;
CREATE POLICY "Admins can delete banner videos" ON public.banner_videos
  FOR DELETE TO authenticated USING (public.is_admin());

GRANT SELECT ON public.banner_videos TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.banner_videos TO authenticated;