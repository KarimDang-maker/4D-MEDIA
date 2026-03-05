import { Navigation } from './components/Navigation';
import { HomePage } from './components/HomePage';
import { AboutPage } from './components/AboutPage';
import { ServicesPage } from './components/ServicesPage';
import { PortfolioPage } from './components/PortfolioPage';
import { BlogPage } from './components/BlogPage';
import { ContactPage } from './components/ContactPage';
import { Footer } from './components/Footer';
import { PlatformServicePage } from './components/PlatformServicePage';
import { SocialAdsServicePage } from './components/SocialAdsServicePage';
import { AnimatePresence } from 'motion/react';
import { useState } from 'react';

export default function App() {
  const [activeServicePage, setActiveServicePage] = useState<string | null>(null);

  const handleServiceClick = (serviceId: string) => {
    setActiveServicePage(serviceId);
  };

  const handleCloseServicePage = () => {
    setActiveServicePage(null);
  };

  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <main>
        <HomePage />
        <AboutPage />
        <ServicesPage onServiceClick={handleServiceClick} />
        <PortfolioPage />
        <BlogPage />
        <ContactPage />
      </main>
      <Footer />
      
      {/* Service Detail Pages */}
      <AnimatePresence>
        {activeServicePage === 'platform' && (
          <PlatformServicePage onClose={handleCloseServicePage} />
        )}
        {activeServicePage === 'social-ads' && (
          <SocialAdsServicePage onClose={handleCloseServicePage} />
        )}
      </AnimatePresence>
    </div>
  );
}