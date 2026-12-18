import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Heart,
  Gift,
  Users,
  BookOpen,
  GraduationCap,
  ArrowRight,
  Check,
  Sparkles,
  Shield,
  TrendingUp,
} from 'lucide-react';
import { PageHeader } from '@/components/shared/PageHeader';
import { Card, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useTable } from '@/lib/useTable';
import { cn } from '@/lib/utils';

interface DonationTier {
  id: string;
  name: string;
  amount_label: string;
  period_label: string;
  description: string;
  features: string[];
  popular: boolean;
}

const impact = [
  { icon: Users, value: '500+', label: 'Bourses financees', description: 'Etudiants qui ont beneficie d une bourse grace aux dons.' },
  { icon: BookOpen, value: '30+', label: 'Formations creees', description: 'Nouvelles formations developpees grace aux contributions.' },
  { icon: GraduationCap, value: '120+', label: 'Diplomes aides', description: 'Etudiants accompagnes jusqu a l obtention de leur diplome.' },
];

export function DonateurPage() {
  const { data: tiers, loading, error } = useTable<DonationTier>('donation_tiers');
  const [selectedTier, setSelectedTier] = useState(1);
  const [amount, setAmount] = useState('');

  return (
    <div>
      <PageHeader
        title="Faire un don"
        subtitle="Soutenez l'excellence educative. Votre contribution finance des bourses, des formations et l'avenir de milliers d'etudiants."
      />

      {/* Impact */}
      <section className="py-16 md:py-24">
        <div className="container-h3e">
          <div className="mx-auto max-w-2xl text-center">
            <Badge variant="accent">Notre impact</Badge>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              Votre don, un impact reel
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Grace a la generosite de nos donateurs, nous avons pu changer des vies.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {impact.map((item) => (
              <Card key={item.label} className="text-center hover:shadow-md">
                <CardContent className="pt-6">
                  <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-xl bg-accent/10">
                    <item.icon className="h-7 w-7 text-accent" />
                  </div>
                  <div className="font-display text-3xl font-bold text-foreground">{item.value}</div>
                  <div className="mt-1 font-medium text-foreground">{item.label}</div>
                  <p className="mt-2 text-sm text-muted-foreground">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Tiers */}
      <section className="bg-muted/30 py-16 md:py-24">
        <div className="container-h3e">
          <div className="mx-auto max-w-2xl text-center">
            <Badge variant="accent">Niveaux de don</Badge>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              Choisissez votre niveau d'engagement
            </h2>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {[1, 2, 3].map((i) => (
                <Card key={i} className="h-80 animate-pulse" />
              ))}
            </div>
          ) : error ? (
            <div className="rounded-xl border border-destructive/30 bg-destructive/10 py-16 text-center">
              <p className="text-lg font-medium text-destructive">Impossible de charger les niveaux de don</p>
              <p className="mt-1 text-sm text-muted-foreground">Veuillez reessayer plus tard.</p>
            </div>
          ) : (
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {tiers.map((tier, i) => (
              <Card
                key={tier.id}
                className={cn(
                  'relative flex flex-col hover:shadow-lg',
                  tier.popular && 'border-primary shadow-md ring-1 ring-primary/20'
                )}
              >
                {tier.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <Badge variant="accent">Le plus choisi</Badge>
                  </div>
                )}
                <CardContent className="flex flex-1 flex-col pt-6">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                    <Heart className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-foreground">{tier.name}</h3>
                  <div className="mt-2 flex items-baseline gap-1">
                    <span className="font-display text-2xl font-bold text-primary">{tier.amount_label}</span>
                    <span className="text-sm text-muted-foreground">{tier.period_label}</span>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">{tier.description}</p>
                  <ul className="mt-4 flex-1 space-y-2">
                    {tier.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2 text-sm text-foreground">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button
                    asChild
                    className="mt-6"
                    variant={tier.popular ? 'default' : 'outline'}
                  >
                    <Link to="/contact" onClick={() => setSelectedTier(i)}>
                      Choisir {tier.name}
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
          )}
        </div>
      </section>

      {/* One-time donation */}
      <section className="py-16 md:py-24">
        <div className="container-h3e">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <Badge variant="accent">Don unique</Badge>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-foreground md:text-4xl">
                Preferez un don ponctuel ?
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
                Chaque contribution compte. Choisissez le montant qui vous convient
                et faites la difference des aujourd hui.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {[20, 50, 100, 250, 500].map((amt) => (
                  <button
                    key={amt}
                    onClick={() => setAmount(String(amt))}
                    className={cn(
                      'rounded-lg border px-4 py-2 text-sm font-medium transition-colors',
                      amount === String(amt)
                        ? 'border-primary bg-primary text-primary-foreground'
                        : 'border-border bg-background text-foreground hover:bg-muted'
                    )}
                  >
                    {amt} EUR
                  </button>
                ))}
              </div>
              <div className="mt-4 flex gap-3">
                <Input
                  type="number"
                  placeholder="Autre montant (EUR)"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                />
                <Button asChild>
                  <Link to="/contact">
                    Faire un don
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>

            <div className="space-y-4">
              {[
                { icon: Shield, title: 'Transparence totale', description: 'Chaque euro est trace et publie dans notre rapport annuel.' },
                { icon: TrendingUp, title: 'Impact mesure', description: 'Nous suivons l impact reel de chaque don sur la vie des etudiants.' },
                { icon: Heart, title: 'Deductibilite fiscale', description: 'Votre don est deductible a 66% de vos impots (receipt fourni).' },
              ].map((item) => (
                <div key={item.title} className="flex gap-4 rounded-xl border border-border bg-card p-5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-accent/10">
                    <item.icon className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">{item.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
