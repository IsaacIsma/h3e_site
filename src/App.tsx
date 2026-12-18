import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider, useAuth } from '@/lib/auth';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { ScrollToTop } from '@/components/layout/ScrollToTop';
import { HomePage } from '@/pages/HomePage';
import { FormationsPage } from '@/pages/FormationsPage';
import { BibliothequePage } from '@/pages/BibliothequePage';
import { EvenementsPage } from '@/pages/EvenementsPage';
import { AlumniPage } from '@/pages/AlumniPage';
import { PartenairesPage } from '@/pages/PartenairesPage';
import { DonateurPage } from '@/pages/DonateurPage';
import { MarketplacePage } from '@/pages/MarketplacePage';
import { ContactPage } from '@/pages/ContactPage';
import { FAQPage } from '@/pages/FAQPage';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { AdminLoginPage } from '@/pages/AdminLoginPage';
import { AdminDashboardPage } from '@/pages/admin/AdminDashboardPage';

function AdminRoute() {
  const { session, isAdmin, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center">
        <p className="text-sm text-muted-foreground">Chargement...</p>
      </div>
    );
  }

  if (session && isAdmin) {
    return <AdminDashboardPage />;
  }

  return <AdminLoginPage />;
}

export default function App() {
  return (
    <AuthProvider>
    <BrowserRouter>
      <ScrollToTop />
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/formations" element={<FormationsPage />} />
            <Route path="/bibliotheque" element={<BibliothequePage />} />
            <Route path="/evenements" element={<EvenementsPage />} />
            <Route path="/alumni" element={<AlumniPage />} />
            <Route path="/partenaires" element={<PartenairesPage />} />
            <Route path="/donateur" element={<DonateurPage />} />
            <Route path="/marketplace" element={<MarketplacePage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/faq" element={<FAQPage />} />
            <Route path="/admin" element={<AdminRoute />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
    </AuthProvider>
  );
}
