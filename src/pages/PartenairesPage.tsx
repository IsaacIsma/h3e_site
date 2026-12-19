import { Link } from 'react-router-dom';
import {
  Briefcase,
  Building2,
  Handshake,
  Globe,
  Award,
  ArrowRight,
  Check,
} from 'lucide-react';
import { PageHeader } from '@/components/shared/PageHeader';
import { Card, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { useTable } from '@/lib/useTable';

interface Partner {
  id: string;
  name: string;
  description: string;
  sector: string;
  type: string;
}

export function PartenairesPage() {
  const { data: partners, loading, error } = useTable<Partner>('partners');

  const benefits = [
  { icon: Briefcase, title: 'Stages & emplois', description: "Nos partenaires offrent des stages et des opportunités d'emploi exclusives à nos étudiants." },
  { icon: Handshake, title: 'Projets collaboratifs', description: 'Travaillez sur des projets réels proposés par nos entreprises partenaires.' },
  { icon: Award, title: 'Certifications reconnues', description: 'Les certifications H3E sont reconnues par nos partenaires, un atout pour votre CV.' },
  { icon: Globe, title: 'Réseau international', description: "Accédez à un réseau d'entreprises et d'institutions dans plus de 45 pays." },
];

  return (
    <div>
      <PageHeader
        title="Partenaires"
        subtitle="Entreprises, institutions et laboratoires de recherche qui s'engagent à nos côtés pour l'excellence éducative."
      />

      {/* Benefits */}
      <section className="py-16 md:py-24">
        <div className="container-h3e">
          <div className="mx-auto max-w-2xl text-center">
            <Badge variant="accent">Collaboration</Badge>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              Ce que nos partenariats apportent
            </h2>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((benefit) => (
              <Card key={benefit.title} className="text-center hover:shadow-md">
                <CardContent className="pt-6">
                  <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                    <benefit.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground">{benefit.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {benefit.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Partner grid */}
      <section className="bg-muted/30 py-16 md:py-24">
        <div className="container-h3e">
          <div className="mx-auto max-w-2xl text-center">
            <Badge variant="accent">Nos partenaires</Badge>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              Ils nous font confiance
            </h2>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <Card key={i} className="h-32 animate-pulse" />
              ))}
            </div>
          ) : error ? (
            <div className="rounded-xl border border-destructive/30 bg-destructive/10 py-16 text-center">
              <p className="text-lg font-medium text-destructive">Impossible de charger les partenaires</p>
              <p className="mt-1 text-sm text-muted-foreground">Veuillez réessayer plus tard.</p>
            </div>
          ) : partners.length === 0 ? (
            <div className="mt-12 rounded-xl border border-dashed border-border bg-background py-20 text-center">
              <Handshake className="mx-auto mb-4 h-12 w-12 text-muted-foreground/50" />
              <p className="font-display text-2xl font-bold text-foreground">À venir</p>
              <p className="mt-2 text-sm text-muted-foreground">Nos partenaires seront présentés ici très bientôt.</p>
            </div>
          ) : (
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {partners.map((partner) => (
              <Card key={partner.id} className="group hover:-translate-y-1 hover:shadow-lg">
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl gradient-primary text-lg font-bold text-white">
                      {partner.name.split(' ').map((part) => part.charAt(0)).join('').slice(0, 2).toUpperCase()}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h3 className="font-display font-semibold text-foreground">{partner.name}</h3>
                      </div>
                      <p className="mt-1 text-sm text-muted-foreground">{partner.description}</p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        <Badge variant="outline" className="text-xs">{partner.sector}</Badge>
                        <Badge variant="secondary" className="text-xs">{partner.type}</Badge>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          )}
        </div>
      </section>

      {/* Become partner */}
      <section className="py-16 md:py-24">
        <div className="container-h3e">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <Badge variant="accent">Devenir partenaire</Badge>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-foreground md:text-4xl">
                Associez votre entreprise à l'excellence H3E
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
                Rejoignez notre réseau de partenaires et bénéficiez d'un accès direct
                à nos talents, à nos projets collaboratifs et à notre communauté éducative.
              </p>
              <ul className="mt-6 space-y-3">
                {[
                  'Accès au vivier de talents H3E',
                  'Visibilité auprès de 15 000+ étudiants',
                  'Projets de recherche collaboratifs',
                  'Recrutement simplifié et ciblé',
                  'Présence à nos forums et événements',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm text-foreground">
                    <div className="flex h-5 w-5 items-center justify-center rounded-full bg-primary/10">
                      <Check className="h-3 w-3 text-primary" />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
              <Button asChild size="lg" className="mt-8">
                <Link to="/contact">
                  Devenir partenaire
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                { value: '50+', label: 'Entreprises partenaires', icon: Building2 },
                { value: '15 000+', label: 'Étudiants exposés', icon: Briefcase },
                { value: '45+', label: 'Pays couverts', icon: Globe },
                { value: '500+', label: 'Stages / an', icon: Handshake },
              ].map((stat) => (
                <Card key={stat.label} className="text-center">
                  <CardContent className="pt-6">
                    <stat.icon className="mx-auto mb-2 h-8 w-8 text-primary" />
                    <div className="font-display text-2xl font-bold text-foreground">{stat.value}</div>
                    <div className="mt-1 text-xs text-muted-foreground">{stat.label}</div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
