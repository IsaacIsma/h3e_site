import { Link } from 'react-router-dom';
import {
  GraduationCap,
  CreditCard,
  Users,
  BookOpen,
  Shield,
  Mail,
  ArrowRight,
} from 'lucide-react';
import { PageHeader } from '@/components/shared/PageHeader';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Accordion } from '@/components/ui/Accordion';

const faqData = [
  {
    category: 'Inscriptions & Formations',
    icon: GraduationCap,
    items: [
      {
        question: 'Comment m inscrire a une formation ?',
        answer:
          'Rendez-vous sur la page Formations, choisissez la formation qui vous interesse et cliquez sur S inscrire. Vous serez redirige vers un formulaire d inscription. Une fois votre inscription validee, vous recevrez un email de confirmation avec vos identifiants de connexion.',
      },
      {
        question: 'Les formations sont-elles certifiantes ?',
        answer:
          'Oui, toutes nos formations debouchent sur un certificat H3E reconnu par nos entreprises et institutions partenaires. Le certificat est delivre apres reussite a l evaluation finale.',
      },
      {
        question: 'Puis-je suivre plusieurs formations en meme temps ?',
        answer:
          'Oui, vous pouvez vous inscrire a autant de formations que vous le souhaitez. Nous vous recommandons cependant de ne pas en suivre plus de 3 simultanement pour garantir la qualite de votre apprentissage.',
      },
      {
        question: 'Les formations sont-elles en presentiel ou en ligne ?',
        answer:
          'La plupart de nos formations sont 100% en ligne et accessibles a tout moment. Certaines formations incluent des sessions en presentiel optionnelles. Consultez les details de chaque formation pour plus d informations.',
      },
    ],
  },
  {
    category: 'Paiements & Certifications',
    icon: CreditCard,
    items: [
      {
        question: 'Quels sont les moyens de paiement acceptes ?',
        answer:
          'Nous acceptons les cartes bancaires (Visa, Mastercard, American Express), PayPal et les virements bancaires. Pour les dons, les cheques sont egalement acceptes.',
      },
      {
        question: 'Proposez-vous des bourses ou des aides financieres ?',
        answer:
          'Oui, grace a nos donateurs, nous proposons des bourses completes et partielles. Rendez-vous sur la page Donateur pour plus d informations, ou contactez-nous directement pour candidater a une bourse.',
      },
      {
        question: 'Les certificats sont-ils reconnus par les entreprises ?',
        answer:
          'Nos certificats sont reconnus par plus de 50 entreprises et institutions partenaires. Ils attestent de vos competences et sont valorises par les recruteurs.',
      },
      {
        question: 'Puis-je obtenir un remboursement ?',
        answer:
          'Oui, vous pouvez demander un remboursement integral dans les 14 jours suivant votre inscription, sous reserve de ne pas avoir complete plus de 30% de la formation.',
      },
    ],
  },
  {
    category: 'Bibliotheque & Ressources',
    icon: BookOpen,
    items: [
      {
        question: 'Comment acceder a la bibliotheque ?',
        answer:
          'La bibliotheque est accessible a tous les etudiants inscrits. Connectez-vous avec vos identifiants H3E pour parcourir et telecharger les ressources. Certaines ressources sont egalement disponibles sans inscription.',
      },
      {
        question: 'Puis-je telecharger les ressources hors ligne ?',
        answer:
          'Oui, la plupart des ressources numeriques (livres, supports de cours, articles) sont telechargeables pour une consultation hors ligne. Les videos sont accessibles en streaming uniquement.',
      },
      {
        question: 'Comment contribuer a la bibliotheque ?',
        answer:
          'Si vous etes enseignant ou alumni, vous pouvez soumettre vos ressources via la page Contact. Notre equipe scientifique validera votre contribution avant publication.',
      },
    ],
  },
  {
    category: 'Alumni & Communaute',
    icon: Users,
    items: [
      {
        question: 'Comment rejoindre le reseau Alumni ?',
        answer:
          'Le reseau Alumni est ouvert a tous les diplomes H3E. Apres l obtention de votre diplome, vous recevrez automatiquement une invitation. Vous pouvez egalement vous inscrire via la page Alumni.',
      },
      {
        question: 'Puis-je devenir mentor ?',
        answer:
          'Oui, si vous etes alumni avec au moins 3 ans d experience professionnelle, vous pouvez devenir mentor. Contactez-nous via le formulaire de contact pour postuler.',
      },
    ],
  },
  {
    category: 'Securite & Confidentialite',
    icon: Shield,
    items: [
      {
        question: 'Comment protegez-vous mes donnees personnelles ?',
        answer:
          'Nous appliquons les standards les plus eleves en matiere de protection des donnees (RGPD). Vos donnees sont chiffrees, stockees de maniere securisee et ne sont jamais partagees avec des tiers sans votre consentement.',
      },
      {
        question: 'Puis-je supprimer mon compte ?',
        answer:
          'Oui, vous pouvez demander la suppression de votre compte a tout moment. Contactez-nous via le formulaire de contact et nous procederons a la suppression de vos donnees dans un delai de 30 jours.',
      },
    ],
  },
];

export function FAQPage() {
  return (
    <div>
      <PageHeader
        title="Foire aux questions"
        subtitle="Trouvez rapidement les reponses aux questions les plus frequentes sur H3E, nos formations, nos services et notre communaute."
      />

      <section className="py-12 md:py-16">
        <div className="container-h3e">
          <div className="mx-auto max-w-3xl">
            {faqData.map((section) => (
              <div key={section.category} className="mb-10">
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <section.icon className="h-5 w-5 text-primary" />
                  </div>
                  <h2 className="font-display text-xl font-bold text-foreground">
                    {section.category}
                  </h2>
                </div>
                <Accordion items={section.items} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Still have questions */}
      <section className="bg-muted/30 py-16">
        <div className="container-h3e">
          <Card className="overflow-hidden">
            <div className="grid items-center gap-8 p-8 md:grid-cols-2 md:p-12">
              <div>
                <h2 className="font-display text-2xl font-bold text-foreground md:text-3xl">
                  Vous n'avez pas trouve votre reponse ?
                </h2>
                <p className="mt-3 text-muted-foreground">
                  Notre equipe est la pour vous aider. Contactez-nous et nous vous
                  repondrons dans les plus brefs delais.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
                <Button asChild size="lg">
                  <Link to="/contact">
                    <Mail className="h-4 w-4" />
                    Nous contacter
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
}
