import { Link } from 'react-router-dom';
import {
  Users,
  Briefcase,
  GraduationCap,
  Award,
  Linkedin,
  ArrowRight,
  Quote,
} from 'lucide-react';
import { PageHeader } from '@/components/shared/PageHeader';
import { Card, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';

const alumni = [
  { name: 'Amine Benali', role: 'CEO, TechStart', year: '2020', field: 'Entrepreneuriat', location: 'Paris, FR', quote: "H3E m'a donné les outils et le réseau pour lancer ma startup." },
  { name: 'Sophie Martin', role: 'Product Manager, Google', year: '2019', field: 'Informatique', location: 'Dublin, IE', quote: "Les formations et le réseau des ambassadeurs m'ont ouvert les portes de la tech." },
  { name: 'Karim El Fassi', role: 'Consultant Senior, McKinsey', year: '2018', field: 'Management', location: 'Casablanca, MA', quote: "L'excellence pédagogique de H3E est reconnue dans tout le monde professionnel." },
  { name: 'Linda Chen', role: 'Data Scientist, Microsoft', year: '2021', field: 'Data Science', location: 'Seattle, US', quote: "La formation en IA m'a préparée aux défis réels de la data science." },
  { name: 'Omar Diallo', role: 'CFO, FinCorp', year: '2017', field: 'Finance', location: 'Abidjan, CI', quote: 'Le diplôme H3E est un vrai tremplin pour une carrière internationale.' },
  { name: 'Maria Rossi', role: 'Marketing Director, LVMH', year: '2019', field: 'Marketing', location: 'Milan, IT', quote: 'Le réseau des ambassadeurs est une communauté soudée et bienveillante.' },
];

const benefits = [
  {
    icon: Users,
    title: 'Réseau professionnel',
    description: 'Connectez-vous avec 8 500+ ambassadeurs dans 45 pays. Échangez opportunités, conseils et expériences.',
  },
  {
    icon: Briefcase,
    title: "Offres d'emploi exclusives",
    description: "Accédez à des offres d'emploi et de stage partagées par nos ambassadeurs et entreprises partenaires.",
  },
  {
    icon: GraduationCap,
    title: 'Mentorat',
    description: 'Devenez mentor ou trouvez un mentor. Partagez votre expérience avec la nouvelle génération.',
  },
  {
    icon: Award,
    title: 'Événements des ambassadeurs',
    description: 'Réunions, conférences et rencontres networking réservées aux membres du réseau.',
  },
];

export function AlumniPage() {
  return (
    <div>
      <PageHeader
        title="Réseau des ambassadeurs"
        subtitle="Rejoignez un réseau dynamique de plus de 8 500 anciens étudiants à travers le monde. Échangez, partagez et grandissez ensemble."
      />

      {/* Benefits */}
      <section className="py-16 md:py-24">
        <div className="container-h3e">
          <div className="mx-auto max-w-2xl text-center">
            <Badge variant="accent">Avantages</Badge>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              Pourquoi rejoindre le réseau ?
            </h2>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {benefits.map((benefit) => (
              <Card key={benefit.title} className="hover:shadow-md">
                <CardContent className="flex gap-4 pt-6">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                    <benefit.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">{benefit.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {benefit.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured alumni */}
      <section className="bg-muted/30 py-16 md:py-24">
        <div className="container-h3e">
          <div className="mx-auto max-w-2xl text-center">
            <Badge variant="accent">Nos diplômés</Badge>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              Ambassadeurs qui inspirent
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Découvrez le parcours d'anciens étudiants qui font la différence dans leur domaine.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {alumni.map((person) => (
              <Card key={person.name} className="flex flex-col hover:-translate-y-1 hover:shadow-lg">
                <CardContent className="flex flex-1 flex-col pt-6">
                  <Quote className="h-8 w-8 text-primary/20" />
                  <p className="mt-2 flex-1 text-sm italic leading-relaxed text-muted-foreground">
                    "{person.quote}"
                  </p>
                  <div className="mt-4 border-t border-border pt-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full gradient-primary text-sm font-bold text-white">
                        {person.name.split(' ').map((n) => n.charAt(0)).join('')}
                      </div>
                      <div className="flex-1">
                        <div className="font-semibold text-foreground">{person.name}</div>
                        <div className="text-xs text-muted-foreground">{person.role}</div>
                      </div>
                      <a
                        href="#"
                        aria-label="LinkedIn"
                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                      >
                        <Linkedin className="h-4 w-4" />
                      </a>
                    </div>
                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <Badge variant="outline" className="text-xs">{person.field}</Badge>
                      <Badge variant="secondary" className="text-xs">Promo {person.year}</Badge>
                      <span className="text-xs text-muted-foreground">{person.location}</span>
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
            <div className="relative mx-auto max-w-2xl">
              <h2 className="font-display text-3xl font-bold tracking-tight text-white md:text-4xl">
                Vous êtes diplômé H3E ?
              </h2>
              <p className="mt-4 text-lg text-white/80">
                Rejoignez le réseau des ambassadeurs et restez connecté à votre communauté. C'est gratuit.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
                <Button asChild size="xl" variant="accent">
                  <Link to="/contact">
                    Rejoindre le réseau
                    <ArrowRight className="h-5 w-5" />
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
