import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Clock,
  Users,
  Star,
  Search,
  Filter,
  Award,
  ArrowRight,
  TrendingUp,
} from 'lucide-react';
import { PageHeader } from '@/components/shared/PageHeader';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useTable } from '@/lib/useTable';
import { cn } from '@/lib/utils';

interface Course {
  id: string;
  title: string;
  description: string;
  category: string;
  level: 'Debutant' | 'Intermediaire' | 'Avance' | 'Expert';
  duration: string;
  students: number;
  rating: number;
  price: string;
  instructor: string;
  featured?: boolean;
  trending?: boolean;
  image_url?: string;
}

const categories = ['Tous', 'Management', 'Informatique', 'Marketing', 'Finance', 'Soft Skills', 'Droit', 'Langues'];
const levels = ['Tous niveaux', 'Debutant', 'Intermediaire', 'Avance', 'Expert'];
const levelLabels: Record<Course['level'], string> = {
  Debutant: 'Débutant',
  Intermediaire: 'Intermédiaire',
  Avance: 'Avancé',
  Expert: 'Expert',
};

const levelColors: Record<Course['level'], string> = {
  Debutant: 'success',
  Intermediaire: 'default',
  Avance: 'warning',
  Expert: 'destructive',
};

export function FormationsPage() {
  const { data: courses, loading, error } = useTable<Course>('courses');
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('Tous');
  const [level, setLevel] = useState('Tous niveaux');

  const dynamicCategories = useMemo(
    () => ['Tous', ...new Set(courses.map((c) => c.category))],
    [courses]
  );

  const filtered = useMemo(() => {
    return courses.filter((c) => {
      const matchesSearch =
        c.title.toLowerCase().includes(search.toLowerCase()) ||
        c.description.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = category === 'Tous' || c.category === category;
      const matchesLevel = level === 'Tous niveaux' || c.level === level;
      return matchesSearch && matchesCategory && matchesLevel;
    });
  }, [courses, search, category, level]);

  const trendingCourses = useMemo(
    () => courses.filter((c) => c.trending === true),
    [courses]
  );

  return (
    <div>
      <PageHeader
        title="Formations"
        subtitle="Plus de 120 formations certifiantes dans tous les domaines. Trouvez celle qui correspond à vos ambitions."
      />

      {/* Filters */}
      <section className="border-b border-border bg-background py-6">
        <div className="container-h3e">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Rechercher une formation..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Filter className="h-4 w-4 text-muted-foreground" />
              {dynamicCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={cn(
                    'rounded-full px-3 py-1.5 text-sm font-medium transition-colors',
                    category === cat
                      ? 'bg-primary text-primary-foreground'
                      : 'border border-border bg-background text-muted-foreground hover:bg-muted'
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-muted-foreground">Niveau:</span>
            {levels.map((lvl) => (
              <button
                key={lvl}
                onClick={() => setLevel(lvl)}
                className={cn(
                  'rounded-full px-3 py-1 text-xs font-medium transition-colors',
                  level === lvl
                    ? 'bg-accent text-accent-foreground'
                    : 'border border-border bg-background text-muted-foreground hover:bg-muted'
                )}
              >
                {lvl === 'Tous niveaux' ? lvl : levelLabels[lvl as Course['level']]}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Course grid */}
      <section className="py-12 md:py-16">
        <div className="container-h3e">
          <div className="mb-6 flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              {filtered.length} formation{filtered.length > 1 ? 's' : ''} trouvée{filtered.length > 1 ? 's' : ''}
            </p>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <Card key={i} className="h-64 animate-pulse" />
              ))}
            </div>
          ) : error ? (
            <div className="rounded-xl border border-destructive/30 bg-destructive/10 py-16 text-center">
              <p className="text-lg font-medium text-destructive">Impossible de charger les formations</p>
              <p className="mt-1 text-sm text-muted-foreground">Veuillez réessayer plus tard.</p>
            </div>
          ) : filtered.length === 0 ? (
            <div className="rounded-xl border border-dashed border-border py-20 text-center">
              <Search className="mx-auto mb-4 h-12 w-12 text-muted-foreground/50" />
              <p className="text-lg font-medium text-foreground">Aucune formation trouvée</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Essayez de modifier vos critères de recherche.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((course) => (
                <Card
                  key={course.id}
                  className="group flex flex-col overflow-hidden hover:-translate-y-1 hover:shadow-lg"
                >
                  {course.image_url && (
                    <div className="h-44 w-full overflow-hidden">
                      <img
                        src={course.image_url}
                        alt={course.title}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                  )}
                  <CardHeader className="space-y-3">
                    <div className="flex items-center justify-between">
                      <Badge variant="outline">{course.category}</Badge>
                      <Badge variant={levelColors[course.level] as 'success' | 'default' | 'warning' | 'destructive'}>
                        {levelLabels[course.level]}
                      </Badge>
                    </div>
                    <CardTitle className="text-lg leading-snug">{course.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex flex-1 flex-col">
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {course.description}
                    </p>
                    <div className="mt-4 flex items-center gap-4 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5" />
                        {course.duration}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Users className="h-3.5 w-3.5" />
                        {course.students.toLocaleString('fr-FR')}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Star className="h-3.5 w-3.5 fill-accent text-accent" />
                        {course.rating}
                      </span>
                    </div>
                    <div className="mt-4 flex items-center justify-between border-t border-border pt-4">
                      <div>
                        <div className="text-sm font-semibold text-foreground">{course.price}</div>
                        <div className="text-xs text-muted-foreground">par {course.instructor}</div>
                      </div>
                      <Button asChild size="sm" variant="default">
                        <Link to="/contact">
                          S'inscrire
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Formation Tendance du Futur */}
      {!loading && !error && trendingCourses.length > 0 && (
        <section className="bg-muted/30 py-12 md:py-16">
          <div className="container-h3e">
            <div className="mx-auto max-w-2xl text-center">
              <Badge variant="accent">
                <TrendingUp className="h-3.5 w-3.5" />
                Tendances
              </Badge>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-foreground md:text-4xl">
                Formation Tendance du Futur
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Les formations qui préparent aux métiers de demain, choisies par notre équipe.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {trendingCourses.map((course) => (
                <Card
                  key={course.id}
                  className="group flex flex-col overflow-hidden hover:-translate-y-1 hover:shadow-lg"
                >
                  {course.image_url && (
                    <div className="h-44 w-full overflow-hidden">
                      <img
                        src={course.image_url}
                        alt={course.title}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                  )}
                  <CardHeader className="space-y-3">
                    <div className="flex items-center justify-between">
                      <Badge variant="outline">{course.category}</Badge>
                      <Badge variant={levelColors[course.level] as 'success' | 'default' | 'warning' | 'destructive'}>
                        {levelLabels[course.level]}
                      </Badge>
                    </div>
                    <CardTitle className="text-lg leading-snug">{course.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex flex-1 flex-col">
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {course.description}
                    </p>
                    <div className="mt-4 flex items-center gap-4 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5" />
                        {course.duration}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Users className="h-3.5 w-3.5" />
                        {course.students.toLocaleString('fr-FR')}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Star className="h-3.5 w-3.5 fill-accent text-accent" />
                        {course.rating}
                      </span>
                    </div>
                    <div className="mt-4 flex items-center justify-between border-t border-border pt-4">
                      <div>
                        <div className="text-sm font-semibold text-foreground">{course.price}</div>
                        <div className="text-xs text-muted-foreground">par {course.instructor}</div>
                      </div>
                      <Button asChild size="sm" variant="default">
                        <Link to="/contact">
                          S'inscrire
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Certification banner */}
      <section className="bg-muted/30 py-12 md:py-16">
        <div className="container-h3e">
          <div className="grid items-center gap-8 lg:grid-cols-2">
            <div>
              <Badge variant="accent">
                <Award className="h-3.5 w-3.5" />
                Certifications reconnues
              </Badge>
              <h2 className="mt-4 font-display text-2xl font-bold text-foreground md:text-3xl">
                Obtenez un certificat à la fin de chaque formation
              </h2>
              <p className="mt-3 text-muted-foreground">
                Nos certificats sont reconnus par les entreprises et institutions partenaires.
                Ils attestent de vos compétences et valorisent votre profil professionnel.
              </p>
            </div>
            <div className="grid grid-cols-3 gap-4">
              {[
                { value: '80+', label: 'Certificats' },
                { value: '92%', label: 'Taux de réussite' },
                { value: '45+', label: 'Pays reconnus' },
              ].map((stat) => (
                <div key={stat.label} className="rounded-xl border border-border bg-card p-5 text-center">
                  <div className="font-display text-2xl font-bold text-primary">{stat.value}</div>
                  <div className="mt-1 text-xs text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
