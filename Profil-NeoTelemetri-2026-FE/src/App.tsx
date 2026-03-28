import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './index.css';

// Landing Page sections
import Navbar from './components/layout/Navbar';
import HeroSection from './components/ui/HeroSection';
import AboutSection from './components/ui/AboutSection';
import DivisionSection from './components/ui/DivisionSection';
import PortfolioSection from './components/ui/PortfolioSection';
import BulletinSection from './components/ui/BulletinSection';
import EventSection from './components/ui/EventSection';
import FamilySection from './components/ui/FamilySection';
import Footer from './components/layout/Footer';

// Division Pages
import MultimediaPage from './pages/multimedia/MultimediaPage';
import ProgrammingPage from './pages/programming/ProgrammingPage';
import SKJPage from './pages/skj/SKJPage';

// Marketing Page
import MarketingPage from './pages/marketing/MarketingPage';

// Admin Pages
import AdminMarketingPage from './pages/admin/marketing/AdminMarketingPage';
import AdminPRPage from './pages/admin/pr/AdminPRPage';
import LoginPage from './pages/admin/login/LoginPage';
import { ProtectedRoute } from './components/auth/ProtectedRoute';

// Division Products Pages
import ProgrammingProductsPage from './pages/programming-products/ProgrammingProductsPage';
import SKJProductsPage from './pages/skj-products/SKJProductsPage';
import MultimediaProductsPage from './pages/multimedia-products/MultimediaProductsPage';
import ProjectDetailPage from './pages/project-detail/ProjectDetailPage';

// Landing Page layout
const LandingPage = () => (
  <>
    <Navbar />
    <main>
      <HeroSection />
      <AboutSection />
      <DivisionSection />
      <PortfolioSection />
      <BulletinSection />
      <EventSection />
      <FamilySection />
    </main>
    <Footer />
  </>
);

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/division/multimedia" element={<MultimediaPage />} />
        <Route path="/division/programming" element={<ProgrammingPage />} />
        <Route path="/division/sistem-komputer" element={<SKJPage />} />
        <Route path="/marketing" element={<MarketingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/admin/marketing" element={<ProtectedRoute allowedRoles={['marketing']}><AdminMarketingPage /></ProtectedRoute>} />
        <Route path="/admin/pr" element={<ProtectedRoute allowedRoles={['pr']}><AdminPRPage /></ProtectedRoute>} />
        <Route path="/programming-products" element={<ProgrammingProductsPage />} />
        <Route path="/skj-products" element={<SKJProductsPage />} />
        <Route path="/multimedia-products" element={<MultimediaProductsPage />} />
        <Route path="/project/:projectId" element={<ProjectDetailPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
