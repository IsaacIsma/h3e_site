/*
# Import sécurisé des fichiers vidéo du banner

1. Résumé
- Configure le bucket public `site-media` pour servir les vidéos visibles sur
  le banner de la page d'accueil.
- Limite les fichiers aux formats MP4 et WebM et à 100 Mo maximum.
- Autorise la lecture publique des fichiers du dossier `banner/`.
- Réserve l'import, le remplacement et la suppression aux administrateurs
  vérifiés par `public.is_admin()`.

2. Stockage
- Bucket `site-media` (public, contenu destiné à être visible par les
  visiteurs).
- Chemin accepté : `banner/<nom-genere>.<extension>`.
- Le nom de fichier original n'est pas utilisé comme chemin de stockage.

3. Sécurité
- Les politiques Storage sont distinctes des politiques des tables.
- Aucune écriture anonyme n'est autorisée.
- Le navigateur valide le fichier pour aider l'utilisateur, mais le bucket
  applique aussi les limites de type et de taille.
*/

INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'site-media',
  'site-media',
  true,
  104857600,
  ARRAY['video/mp4', 'video/webm']::text[]
)
ON CONFLICT (id) DO UPDATE SET
  public = EXCLUDED.public,
  file_size_limit = EXCLUDED.file_size_limit,
  allowed_mime_types = EXCLUDED.allowed_mime_types;

DROP POLICY IF EXISTS "Public can read banner media" ON storage.objects;
CREATE POLICY "Public can read banner media" ON storage.objects
  FOR SELECT TO anon, authenticated
  USING (
    bucket_id = 'site-media'
    AND (storage.foldername(name))[1] = 'banner'
  );

DROP POLICY IF EXISTS "Admins can upload banner media" ON storage.objects;
CREATE POLICY "Admins can upload banner media" ON storage.objects
  FOR INSERT TO authenticated
  WITH CHECK (
    bucket_id = 'site-media'
    AND (storage.foldername(name))[1] = 'banner'
    AND public.is_admin()
  );

DROP POLICY IF EXISTS "Admins can update banner media" ON storage.objects;
CREATE POLICY "Admins can update banner media" ON storage.objects
  FOR UPDATE TO authenticated
  USING (
    bucket_id = 'site-media'
    AND (storage.foldername(name))[1] = 'banner'
    AND public.is_admin()
  )
  WITH CHECK (
    bucket_id = 'site-media'
    AND (storage.foldername(name))[1] = 'banner'
    AND public.is_admin()
  );

DROP POLICY IF EXISTS "Admins can delete banner media" ON storage.objects;
CREATE POLICY "Admins can delete banner media" ON storage.objects
  FOR DELETE TO authenticated
  USING (
    bucket_id = 'site-media'
    AND (storage.foldername(name))[1] = 'banner'
    AND public.is_admin()
  );