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
        question: "Comment m'inscrire à une formation ?",
        answer:
          "Rendez-vous sur la page Formations, choisissez la formation qui vous intéresse et cliquez sur « S'inscrire ». Vous serez redirigé vers un formulaire d'inscription. Une fois votre inscription validée, vous recevrez un e-mail de confirmation avec vos identifiants de connexion.",
      },
      {
        question: 'Les formations sont-elles certifiantes ?',
        answer:
          "Oui, toutes nos formations débouchent sur un certificat H3E reconnu par nos entreprises et institutions partenaires. Le certificat est délivré après réussite à l'évaluation finale.",
      },
      {
        question: 'Puis-je suivre plusieurs formations en même temps ?',
        answer:
          'Oui, vous pouvez vous inscrire à autant de formations que vous le souhaitez. Nous vous recommandons cependant de ne pas en suivre plus de 3 simultanément pour garantir la qualité de votre apprentissage.',
      },
      {
        question: 'Les formations sont-elles en présentiel ou en ligne ?',
        answer:
          "La plupart de nos formations sont 100% en ligne et accessibles à tout moment. Certaines formations incluent des sessions en présentiel optionnelles. Consultez les détails de chaque formation pour plus d'informations.",
      },
    ],
  },
  {
    category: 'Paiements & Certifications',
    icon: CreditCard,
    items: [
      {
        question: 'Quels sont les moyens de paiement acceptés ?',
        answer:
          'Nous acceptons les cartes bancaires (Visa, Mastercard, American Express), PayPal et les virements bancaires. Pour les dons, les chèques sont également acceptés.',
      },
      {
        question: 'Proposez-vous des bourses ou des aides financières ?',
        answer:
          "Oui, grâce à nos donateurs, nous proposons des bourses complètes et partielles. Rendez-vous sur la page Donateur pour plus d'informations, ou contactez-nous directement pour candidater à une bourse.",
      },
      {
        question: 'Les certificats sont-ils reconnus par les entreprises ?',
        answer:
          'Nos certificats sont reconnus par plus de 50 entreprises et institutions partenaires. Ils attestent de vos compétences et sont valorisés par les recruteurs.',
      },
      {
        question: 'Puis-je obtenir un remboursement ?',
        answer:
          'Oui, vous pouvez demander un remboursement intégral dans les 14 jours suivant votre inscription, sous réserve de ne pas avoir complété plus de 30 % de la formation.',
      },
    ],
  },
  {
    category: 'Bibliothèque & Ressources',
    icon: BookOpen,
    items: [
      {
        question: 'Comment accéder à la bibliothèque ?',
        answer:
          'La bibliothèque est accessible à tous les étudiants inscrits. Connectez-vous avec vos identifiants H3E pour parcourir et télécharger les ressources. Certaines ressources sont également disponibles sans inscription.',
      },
      {
        question: 'Puis-je télécharger les ressources hors ligne ?',
        answer:
          'Oui, la plupart des ressources numériques (livres, supports de cours, articles) sont téléchargeables pour une consultation hors ligne. Les vidéos sont accessibles en streaming uniquement.',
      },
      {
        question: 'Comment contribuer à la bibliothèque ?',
        answer:
          'Si vous êtes enseignant ou ambassadeur, vous pouvez soumettre vos ressources via la page Contact. Notre équipe scientifique validera votre contribution avant publication.',
      },
    ],
  },
  {
    category: 'Ambassadeurs & Communauté',
    icon: Users,
    items: [
      {
        question: 'Comment rejoindre le réseau des ambassadeurs ?',
        answer:
          "Le réseau des ambassadeurs est ouvert à tous les diplômés H3E. Après l'obtention de votre diplôme, vous recevrez automatiquement une invitation. Vous pouvez également vous inscrire via la page Ambassadeurs.",
      },
      {
        question: 'Puis-je devenir mentor ?',
        answer:
          "Oui, si vous êtes ambassadeur avec au moins 3 ans d'expérience professionnelle, vous pouvez devenir mentor. Contactez-nous via le formulaire de contact pour postuler.",
      },
    ],
  },
  {
    category: 'Sécurité & Confidentialité',
    icon: Shield,
    items: [
      {
        question: 'Comment protégez-vous mes données personnelles ?',
        answer:
          'Nous appliquons les standards les plus élevés en matière de protection des données (RGPD). Vos données sont chiffrées, stockées de manière sécurisée et ne sont jamais partagées avec des tiers sans votre consentement.',
      },
      {
        question: 'Puis-je supprimer mon compte ?',
        answer:
          'Oui, vous pouvez demander la suppression de votre compte à tout moment. Contactez-nous via le formulaire de contact et nous procéderons à la suppression de vos données dans un délai de 30 jours.',
      },
    ],
  },
];

export function FAQPage() {
  return (
    <div>
      <PageHeader
        title="Foire aux questions"
        subtitle="Trouvez rapidement les réponses aux questions les plus fréquentes sur H3E, nos formations, nos services et notre communauté."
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
                  Vous n'avez pas trouvé votre réponse ?
                </h2>
                <p className="mt-3 text-muted-foreground">
                  Notre équipe est là pour vous aider. Contactez-nous et nous vous
                  répondrons dans les plus brefs délais.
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
