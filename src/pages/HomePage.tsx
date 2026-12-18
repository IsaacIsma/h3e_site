import { Link } from 'react-router-dom';
import {
  GraduationCap,
  BookOpen,
  HelpCircle,
  ArrowRight,
  Award,
  TrendingUp,
  Sparkles,
  Star,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { useTable } from '@/lib/useTable';

interface PopularCourse {
  id: string;
  title: string;
  category: string;
  instructor: string;
  rating: number;
  students: number;
  featured?: boolean;
  image_url?: string;
}

interface BannerVideo {
  id: string;
  title: string;
  video_url: string;
  poster_url: string;
}

const whyChoose = [
  {
    icon: BookOpen,
    title: 'Contenu de qualite',
    description: 'Des cours crees par des experts reconnus dans leur domaine.',
  },
  {
    icon: TrendingUp,
    title: 'Apprentissage flexible',
    description: 'Apprenez a votre rythme, ou que vous soyez.',
  },
  {
    icon: Award,
    title: 'Certifications reconnues',
    description: 'Obtenez des certificats valorises par les employeurs.',
  },
];

const testimonials = [
  {
    name: 'Amine Benali',
    role: 'Diplome 2023',
    content:
      'H3E a transforme mon parcours professionnel. Les formations sont d une qualite exceptionnelle et le reseau Alumni m a ouvert de nombreuses portes.',
    rating: 5,
  },
  {
    name: 'Sophie Martin',
    role: 'Etudiante en Management',
    content:
      'La bibliotheque numerique est une mine d or. J ai acces a tous les ressources dont j ai besoin, quand je veux, ou je veux.',
    rating: 5,
  },
  {
    name: 'Karim El Fassi',
    role: 'Alumni & Mentor',
    content:
      'Etre membre du reseau Alumni me permet de partager mon experience avec la nouvelle generation. C est extremement gratifiant.',
    rating: 5,
  },
];

export function HomePage() {
  const { data: allCourses } = useTable<PopularCourse>('courses');
  const { data: bannerVideos } = useTable<BannerVideo>('banner_videos');
  const popularCourses = allCourses.filter((c) => c.featured !== false).slice(0, 3);
  const activeVideo = bannerVideos[0];
  const courseVisuals = [
    'from-primary-900 via-primary-600 to-primary-400',
    'from-primary-800 via-accent/70 to-accent',
    'from-accent via-primary-400 to-primary-700',
  ];

  return (
    <div className="flex flex-col">
      {/* Banner vidéo */}
      <section
        aria-label="Vidéo de présentation H3E"
        className="relative isolate h-[420px] w-full overflow-hidden bg-primary-950 sm:h-[520px] lg:h-[640px]"
      >
        {activeVideo && (
          <video
            key={activeVideo.id}
            className="absolute inset-0 block h-full w-full object-cover"
            src={activeVideo.video_url}
            poster={activeVideo.poster_url || undefined}
            autoPlay
            muted
            loop
            playsInline
            disablePictureInPicture
            preload="metadata"
            aria-hidden="true"
          />
        )}
        <div className="pointer-events-none absolute inset-0 bg-primary-950/20" />
      </section>

      {/* Popular courses */}
      <section className="bg-muted/30 py-16 md:py-24">
        <div className="container-h3e">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              Formations populaires
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Decouvrez les formations les plus appreciees par nos etudiants.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {popularCourses.map((course, i) => (
              <Card key={course.id} className="group overflow-hidden transition-all hover:-translate-y-1 hover:shadow-xl">
                <div className="flex h-44 items-center justify-center bg-gradient-to-br">
                  {course.image_url ? (
                    <img
                      src={course.image_url}
                      alt={course.title}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <div className={`flex h-full w-full items-center justify-center bg-gradient-to-br ${courseVisuals[i % 3]}`}>
                      <GraduationCap className="h-16 w-16 text-white/85 transition-transform duration-300 group-hover:scale-110" />
                    </div>
                  )}
                </div>
                <CardContent className="flex flex-col p-6">
                  <span className="text-sm font-semibold text-accent">{course.category}</span>
                  <h3 className="mt-3 font-display text-xl font-bold text-foreground">{course.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">Par {course.instructor}</p>
                  <div className="mt-5 flex items-center gap-2 text-sm text-muted-foreground">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-semibold text-foreground">{course.rating}</span>
                    <span>({course.students.toLocaleString('fr-FR')} etudiants)</span>
                  </div>
                  <Button asChild variant="accent" className="mt-6 self-end">
                    <Link to="/formations">En savoir plus</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Button asChild variant="accent" size="lg">
              <Link to="/formations">Voir toutes les formations</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Why choose H3E */}
      <section className="gradient-hero py-16 md:py-24">
        <div className="container-h3e">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-3xl font-bold tracking-tight text-white md:text-4xl">
              Pourquoi choisir H3E ?
            </h2>
            <p className="mt-4 text-lg text-white/80">
              Nous offrons une experience d apprentissage unique et adaptee a vos besoins.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-3">
            {whyChoose.map((item) => (
              <div key={item.title} className="text-center">
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-white/15 text-white">
                  <item.icon className="h-10 w-10" />
                </div>
                <h3 className="mt-6 font-display text-xl font-bold text-white">{item.title}</h3>
                <p className="mx-auto mt-3 max-w-xs text-base leading-relaxed text-white/75">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ambitions */}
      <section className="bg-muted/30 py-16 md:py-24">
        <div className="container-h3e text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight text-foreground md:text-4xl">Nos ambitions</h2>
          <p className="mx-auto mt-4 max-w-3xl text-lg leading-relaxed text-muted-foreground">
            H3E est une plateforme specialisee dans le developpement du potentiel humain et la formation de leaders. Nous croyons que chaque individu possede une capacite unique a evoluer, a reussir et a impacter positivement son environnement.
          </p>
          <div className="mx-auto mt-12 grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-3">
            {[
              { value: '+ 10 000', label: 'Apprenants enregistres' },
              { value: '+ 500', label: 'Projets' },
              { value: '+ 25', label: 'Pays representes' },
            ].map((stat) => (
              <div key={stat.label} className="rounded-2xl border border-border bg-card px-6 py-10 shadow-sm transition-shadow hover:shadow-md">
                <div className="font-display text-4xl font-bold text-accent">{stat.value}</div>
                <div className="mt-3 text-base text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
          <Button asChild variant="accent" size="lg" className="mt-10 rounded-full px-10">
            <Link to="/contact">En savoir plus</Link>
          </Button>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 md:py-24">
        <div className="container-h3e">
          <div className="mx-auto max-w-2xl text-center">
            <Badge variant="accent">Temoignages</Badge>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              Ce que disent nos etudiants
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {testimonials.map((t) => (
              <Card key={t.name} className="flex flex-col">
                <CardContent className="flex flex-1 flex-col pt-6">
                  <div className="mb-3 flex gap-0.5">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-4 w-4 fill-accent text-accent"
                      />
                    ))}
                  </div>
                  <p className="flex-1 text-sm leading-relaxed text-muted-foreground">
                    "{t.content}"
                  </p>
                  <div className="mt-4 border-t border-border pt-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 font-semibold text-primary">
                        {t.name.charAt(0)}
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-foreground">
                          {t.name}
                        </div>
                        <div className="text-xs text-muted-foreground">{t.role}</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24">
        <div className="container-h3e">
          <div className="relative overflow-hidden rounded-3xl gradient-hero px-6 py-14 text-center md:px-12 md:py-20">
            <div className="absolute -right-20 -top-20 h-60 w-60 rounded-full bg-primary-400/20 blur-3xl" />
            <div className="absolute -bottom-20 -left-20 h-60 w-60 rounded-full bg-accent/20 blur-3xl" />
            <div className="relative mx-auto max-w-2xl">
              <h2 className="font-display text-3xl font-bold tracking-tight text-white md:text-4xl">
                Pret a commencer votre parcours ?
              </h2>
              <p className="mt-4 text-lg text-white/80">
                Rejoignez des milliers d'etudiants qui developpent leurs competences avec H3E.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
                <Button asChild size="xl" variant="accent">
                  <Link to="/formations">
                    Commencer maintenant
                    <ArrowRight className="h-5 w-5" />
                  </Link>
                </Button>
                <Button
                  asChild
                  size="xl"
                  variant="outline"
                  className="border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white"
                >
                  <Link to="/faq">
                    <HelpCircle className="h-5 w-5" />
                    Questions ?
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
