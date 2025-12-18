import { Navigation } from './components/Navigation';
import { HomePage } from './components/HomePage';
import { AboutPage } from './components/AboutPage';
import { ServicesPage } from './components/ServicesPage';
import { BlogPage } from './components/BlogPage';
import { FAQPage } from './components/FAQPage';
import { ContactPage } from './components/ContactPage';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <main>
        <HomePage />
        <AboutPage />
        <ServicesPage />
        <BlogPage />
        <FAQPage />
        <ContactPage />
      </main>
      <Footer />
    </div>
  );
}
