import { Facebook, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

export function Footer() {
  const services = [
    "Développement Web",
    "Marketing Digital",
    "SEO & Référencement",
    "Réseaux Sociaux",
    "UI/UX Design",
    "Analytics"
  ];

  const links = [
    { label: "Accueil", href: "#accueil" },
    { label: "À propos", href: "#apropos" },
    { label: "Services", href: "#services" },
    { label: "Réalisations", href: "#realisations" },
    { label: "Blog", href: "#blog" },
    { label: "Contact", href: "#contact" }
  ];

  const socialLinks = [
    { icon: <Facebook className="w-5 h-5" />, href: "#", name: "Facebook" },
    { icon: <Instagram className="w-5 h-5" />, href: "#", name: "Instagram" },
    { icon: <Linkedin className="w-5 h-5" />, href: "#", name: "LinkedIn" }
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#333333] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div>
              <div className="flex items-center gap-4 mb-6"> {/* espacement augmenté */}
                <img
                  src="/src/app/images/logo.png"  // chemin vers ton logo
                  alt="Logo Agence"
                  className="w-16 h-16 object-contain" // logo agrandi
                />
                <span className="text-3xl font-bold">
                  Agence
                </span>
              </div>
            <p className="text-gray-300 mb-6">
              Votre partenaire digital de confiance pour transformer vos idées en succès.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-white/10 hover:bg-[#1E90FF] rounded-full flex items-center justify-center transition-all duration-300"
                  aria-label={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-6">Liens rapides</h3>
            <ul className="space-y-3">
              {links.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-gray-300 hover:text-[#1E90FF] transition-colors duration-200"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xl font-bold mb-6">Nos Services</h3>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li key={index}>
                  <button
                    onClick={() => scrollToSection('#services')}
                    className="text-gray-300 hover:text-[#1E90FF] transition-colors duration-200"
                  >
                    {service}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-bold mb-6">Contact</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#1E90FF] flex-shrink-0 mt-1" />
                <span className="text-gray-300">
                  123 Avenue des Champs-Élysées<br />
                  75008 Paris, France
                </span>
              </li>
              <li>
                <a href="tel:+33123456789" className="flex items-center gap-3 text-gray-300 hover:text-[#1E90FF] transition-colors duration-200">
                  <Phone className="w-5 h-5 text-[#1E90FF] flex-shrink-0" />
                  +33 1 23 45 67 89
                </a>
              </li>
              <li>
                <a href="mailto:contact@agence.fr" className="flex items-center gap-3 text-gray-300 hover:text-[#1E90FF] transition-colors duration-200">
                  <Mail className="w-5 h-5 text-[#1E90FF] flex-shrink-0" />
                  contact@agence.fr
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-center md:text-left">
              © {new Date().getFullYear()} Agence. Tous droits réservés.
            </p>
            <div className="flex gap-6">
              <button className="text-gray-400 hover:text-white transition-colors duration-200">
                Mentions légales
              </button>
              <button className="text-gray-400 hover:text-white transition-colors duration-200">
                Politique de confidentialité
              </button>
              <button className="text-gray-400 hover:text-white transition-colors duration-200">
                CGV
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
