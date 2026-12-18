import { useState, type FormEvent } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle,
  Clock,
} from 'lucide-react';
import { PageHeader } from '@/components/shared/PageHeader';
import { Card, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input, Textarea } from '@/components/ui/Input';
import { SITE } from '@/lib/site';

const contactInfo = [
  { icon: Mail, label: 'Email', value: SITE.email, href: `mailto:${SITE.email}` },
  { icon: Phone, label: 'Téléphone', value: SITE.phone, href: `tel:${SITE.phone}` },
  { icon: MapPin, label: 'Adresse', value: SITE.address, href: '#' },
  { icon: Clock, label: 'Horaires', value: 'Lun - Ven, de 8 h à 16 h', href: '#' },
];

export function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setForm({ name: '', email: '', subject: '', message: '' });
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div>
      <PageHeader
        title="Contact"
        subtitle="Une question ? Un projet ? Nous sommes là pour vous répondre. N'hésitez pas à nous contacter."
      />

      <section className="py-12 md:py-16">
        <div className="container-h3e">
          <div className="grid gap-12 lg:grid-cols-2">
            {/* Contact info */}
            <div>
              <h2 className="font-display text-2xl font-bold text-foreground md:text-3xl">
                Nos coordonnées
              </h2>
              <p className="mt-3 text-muted-foreground">
                Nous sommes disponibles pour répondre à toutes vos questions. Choisissez
                le canal qui vous convient le mieux.
              </p>

              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {contactInfo.map((info) => (
                  <Card key={info.label} className="hover:shadow-md">
                    <CardContent className="pt-6">
                      <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                        <info.icon className="h-5 w-5 text-primary" />
                      </div>
                      <div className="text-sm font-medium text-foreground">{info.label}</div>
                      <a
                        href={info.href}
                        className="mt-1 block text-sm text-muted-foreground hover:text-primary"
                      >
                        {info.value}
                      </a>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <div className="mt-8 rounded-xl border border-border bg-muted/30 p-6">
                <h3 className="font-semibold text-foreground">Suivez-nous</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Restez connecté et informé de toutes nos actualités.
                </p>
                <div className="mt-4 flex gap-3">
                  {['Facebook', 'Instagram', 'LinkedIn', 'Twitter', 'YouTube'].map((social) => (
                    <a
                      key={social}
                      href="#"
                      className="rounded-lg border border-border bg-background px-3 py-2 text-xs font-medium text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                    >
                      {social}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Contact form */}
            <Card>
              <CardContent className="pt-6">
                <h2 className="font-display text-2xl font-bold text-foreground">
                  Envoyez-nous un message
                </h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  Remplissez ce formulaire et nous vous répondrons dans les plus brefs délais.
                </p>

                {submitted && (
                  <div className="mt-4 flex items-center gap-3 rounded-lg border border-green-200 bg-green-50 p-4 text-sm text-green-700 animate-fade-in">
                    <CheckCircle className="h-5 w-5 shrink-0" />
                    Votre message a été envoyé avec succès. Nous vous répondrons bientôt.
                  </div>
                )}

                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-sm font-medium text-foreground">
                        Nom complet
                      </label>
                      <Input
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Votre nom"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-sm font-medium text-foreground">
                        Email
                      </label>
                      <Input
                        required
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="vous@exemple.com"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-foreground">
                      Sujet
                    </label>
                    <Input
                      required
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      placeholder="Objet de votre message"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-foreground">
                      Message
                    </label>
                    <Textarea
                      required
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Votre message..."
                      rows={5}
                    />
                  </div>
                  <Button type="submit" size="lg" className="w-full">
                    <Send className="h-4 w-4" />
                    Envoyer le message
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
