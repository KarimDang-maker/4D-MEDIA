import { Code, Globe, Target, Users, Zap, TrendingUp, Award, CheckCircle } from 'lucide-react';

export function ServicesPage() {
  const mainServices = [
    {
      icon: <Code className="w-12 h-12" />,
      title: "Développement Web & Mobile",
      description: "Sites web et applications mobiles sur mesure",
      features: [
        "Sites vitrine et e-commerce",
        "Applications web progressives (PWA)",
        "Applications mobiles iOS et Android",
        "API et intégrations personnalisées"
      ],
      color: "from-[#1E90FF] to-[#1877F2]"
    },
    {
      icon: <Globe className="w-12 h-12" />,
      title: "Marketing Digital",
      description: "Stratégies marketing pour booster votre visibilité",
      features: [
        "Stratégie de contenu",
        "Campagnes publicitaires (Google Ads, Facebook Ads)",
        "Email marketing et automation",
        "Growth hacking"
      ],
      color: "from-[#28A745] to-[#20833a]"
    },
    {
      icon: <Target className="w-12 h-12" />,
      title: "SEO & Référencement",
      description: "Optimisation pour les moteurs de recherche",
      features: [
        "Audit SEO complet",
        "Optimisation on-page et off-page",
        "Recherche de mots-clés",
        "Link building et netlinking"
      ],
      color: "from-[#FFC107] to-[#ff9800]"
    },
    {
      icon: <Users className="w-12 h-12" />,
      title: "Réseaux Sociaux",
      description: "Gestion et animation de vos comptes sociaux",
      features: [
        "Stratégie social media",
        "Création de contenu engageant",
        "Community management",
        "Publicité sur les réseaux sociaux"
      ],
      color: "from-[#DC3545] to-[#c82333]"
    },
    {
      icon: <Zap className="w-12 h-12" />,
      title: "UI/UX Design",
      description: "Design d'interfaces utilisateur exceptionnelles",
      features: [
        "Wireframing et prototypage",
        "Design d'interface utilisateur",
        "Tests utilisateurs",
        "Design system et charte graphique"
      ],
      color: "from-[#9C27B0] to-[#7B1FA2]"
    },
    {
      icon: <TrendingUp className="w-12 h-12" />,
      title: "Analytics & Data",
      description: "Analyse et optimisation de vos performances",
      features: [
        "Google Analytics et Tag Manager",
        "Tableaux de bord personnalisés",
        "A/B testing",
        "Reporting et recommandations"
      ],
      color: "from-[#00BCD4] to-[#0097A7]"
    }
  ];

  const process = [
    {
      step: "01",
      title: "Découverte",
      description: "Nous analysons vos besoins et objectifs pour définir la meilleure stratégie"
    },
    {
      step: "02",
      title: "Stratégie",
      description: "Nous élaborons un plan d'action détaillé et personnalisé"
    },
    {
      step: "03",
      title: "Création",
      description: "Notre équipe concrétise votre projet avec expertise et créativité"
    },
    {
      step: "04",
      title: "Optimisation",
      description: "Nous analysons les résultats et optimisons continuellement"
    }
  ];

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#1E90FF]/10 rounded-full mb-4">
            <Award className="w-5 h-5 text-[#1E90FF]" />
            <span className="text-[#1E90FF]">Nos expertises</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-[#333333] mb-6">
            Nos Services
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Des solutions complètes et personnalisées pour tous vos besoins digitaux
          </p>
        </div>

        {/* Main Services */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {mainServices.map((service, index) => (
            <div 
              key={index}
              className="bg-white rounded-2xl p-8 hover:shadow-2xl transition-all duration-300 group"
            >
              <div className={`w-20 h-20 bg-gradient-to-br ${service.color} rounded-xl flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform duration-300`}>
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold text-[#333333] mb-3">{service.title}</h3>
              <p className="text-gray-600 mb-6">{service.description}</p>
              <ul className="space-y-3">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-[#28A745] flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Process Section */}
        <div className="bg-white rounded-3xl p-12 shadow-xl">
          <h3 className="text-3xl font-bold text-[#333333] text-center mb-12">
            Notre Processus
          </h3>
          <div className="grid md:grid-cols-4 gap-8">
            {process.map((item, index) => (
              <div key={index} className="relative">
                {index < process.length - 1 && (
                  <div className="hidden md:block absolute top-12 left-[60%] w-full h-0.5 bg-gradient-to-r from-[#1E90FF] to-transparent"></div>
                )}
                <div className="text-center">
                  <div className="relative inline-block mb-4">
                    <div className="w-24 h-24 bg-gradient-to-br from-[#1E90FF] to-[#1877F2] rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-lg">
                      {item.step}
                    </div>
                  </div>
                  <h4 className="text-xl font-bold text-[#333333] mb-3">{item.title}</h4>
                  <p className="text-gray-600">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <h3 className="text-2xl font-bold text-[#333333] mb-4">
            Besoin d'un service personnalisé ?
          </h3>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Contactez-nous pour discuter de votre projet et obtenir un devis sur mesure
          </p>
          <button 
            onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-[#28A745] hover:bg-[#218838] text-white px-10 py-4 rounded-lg transition-colors duration-200 shadow-lg hover:shadow-xl"
          >
            Demander un devis
          </button>
        </div>
      </div>
    </section>
  );
}
