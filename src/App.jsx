import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Home } from './pages/Home';
import { PolitiqueConfidentialite } from './pages/PolitiqueConfidentialite';
import { MentionsLegales } from './pages/MentionsLegales';
import { PrepDivision } from './pages/PrepDivision';
import { Maintenance } from './pages/Maintenance';
import { NotFound } from './pages/NotFound';
import { VerificationInscriptions } from './pages/VerificationInscriptions';
import { GenerateurDevis } from './pages/GenerateurDevis';
import { GenerateurEmail } from './pages/GenerateurEmail';
import { Admin } from './pages/Admin';
import { Boutique } from './pages/Boutique';

const MAINTENANCE = import.meta.env.VITE_MAINTENANCE === 'true';

function App() {
  if (MAINTENANCE) return <Maintenance />;

  return (
    <BrowserRouter>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/politique-de-confidentialite" element={<PolitiqueConfidentialite />} />
          <Route path="/mentions-legales" element={<MentionsLegales />} />
          <Route path="/division-prep" element={<PrepDivision />} />
          <Route path="/boutique" element={<Boutique />} />
          <Route path="/admin-da7c27dc" element={<Admin />} />
          <Route path="/admin-da7c27dc/verification-inscriptions" element={<VerificationInscriptions />} />
          <Route path="/admin-da7c27dc/generateur-devis" element={<GenerateurDevis />} />
          <Route path="/admin-da7c27dc/email-template" element={<GenerateurEmail />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
