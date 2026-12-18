/*
# Lecture complète des vidéos du banner par les administrateurs

1. Résumé
- Ajoute une politique SELECT dédiée aux administrateurs sur `banner_videos`.
- Les visiteurs continuent de voir uniquement la vidéo active.
- Les administrateurs voient toutes les vidéos, y compris celles désactivées,
  afin de pouvoir les modifier, les réactiver ou les supprimer.

2. Sécurité
- La lecture complète est limitée aux utilisateurs vérifiés par
  `public.is_admin()`.
- La politique publique existante reste limitée à `is_active = true`.
*/

DROP POLICY IF EXISTS "Admins can read all banner videos" ON public.banner_videos;
CREATE POLICY "Admins can read all banner videos" ON public.banner_videos
  FOR SELECT TO authenticated USING (public.is_admin());