import { ArrowRight, Zap, Target, TrendingUp, Users, Award, CheckCircle } from 'lucide-react';

export function HomePage() {
  const services = [
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Développement Web",
      description: "Sites web modernes et performants avec les dernières technologies"
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: "Marketing Digital",
      description: "Stratégies marketing efficaces pour développer votre présence en ligne"
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "SEO & Analytics",
      description: "Optimisation pour les moteurs de recherche et analyse de performance"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Réseaux Sociaux",
      description: "Gestion professionnelle de vos comptes et campagnes publicitaires"
    }
  ];

  const stats = [
    { value: "150+", label: "Projets réalisés" },
    { value: "98%", label: "Clients satisfaits" },
    { value: "10+", label: "Années d'expérience" },
    { value: "24/7", label: "Support disponible" }
  ];

  const features = [
    "Solutions sur mesure adaptées à vos besoins",
    "Équipe d'experts qualifiés et passionnés",
    "Respect des délais et du budget",
    "Support et maintenance continus",
    "Technologies modernes et performantes",
    "Approche data-driven et orientée résultats"
  ];

  return (
    <div id="accueil" className="pt-16">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#1E90FF] via-[#1877F2] to-[#DC3545] text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block mb-4 px-4 py-2 bg-white/20 rounded-full backdrop-blur-sm">
                <span className="flex items-center gap-2">
                  <Award className="w-4 h-4" />
                  Agence digitale certifiée
                </span>
              </div>
              <h1 className="text-5xl sm:text-6xl font-bold mb-6 leading-tight">
                Propulsez votre entreprise vers le succès digital
              </h1>
              <p className="text-xl mb-8 text-white/90">
                Nous créons des solutions digitales innovantes qui transforment votre vision en réalité et génèrent des résultats mesurables.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button 
                  onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className="bg-[#28A745] hover:bg-[#218838] text-white px-8 py-4 rounded-lg transition-all duration-200 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl"
                >
                  Démarrer un projet
                  <ArrowRight className="w-5 h-5" />
                </button>
                <button 
                  onClick={() => document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' })}
                  className="bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white px-8 py-4 rounded-lg transition-all duration-200"
                >
                  Découvrir nos services
                </button>
              </div>
            </div>
            <div className="hidden md:block">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-[#FFC107] to-[#28A745] rounded-2xl transform rotate-6 opacity-20"></div>
                <div className="relative bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20">
                  <div className="grid grid-cols-2 gap-4">
                    {stats.map((stat, index) => (
                      <div key={index} className="text-center p-6 bg-white/10 rounded-xl backdrop-blur-sm">
                        <div className="text-4xl font-bold mb-2">{stat.value}</div>
                        <div className="text-sm text-white/80">{stat.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
            <path d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 80C1200 80 1320 70 1380 65L1440 60V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="white"/>
          </svg>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#333333] mb-4">Nos Services</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Des solutions complètes pour accompagner votre transformation digitale
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <div 
                key={index}
                className="group p-8 bg-white rounded-2xl border-2 border-gray-100 hover:border-[#1E90FF] transition-all duration-300 hover:shadow-xl"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-[#1E90FF] to-[#1877F2] rounded-xl flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-[#333333] mb-3">{service.title}</h3>
                <p className="text-gray-600">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-[#333333] mb-6">
                Pourquoi nous choisir ?
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                Notre expertise et notre engagement font la différence pour votre succès digital.
              </p>
              <div className="space-y-4">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle className="w-6 h-6 text-[#28A745] flex-shrink-0 mt-1" />
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
              <button 
                onClick={() => document.querySelector('#apropos')?.scrollIntoView({ behavior: 'smooth' })}
                className="mt-8 bg-[#1E90FF] hover:bg-[#1877F2] text-white px-8 py-4 rounded-lg transition-colors duration-200 flex items-center gap-2"
              >
                En savoir plus
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-6">
                <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300">
                  <div className="text-3xl font-bold text-[#1E90FF] mb-2">150+</div>
                  <div className="text-gray-600">Projets réalisés</div>
                </div>
                <div className="bg-gradient-to-br from-[#1E90FF] to-[#1877F2] p-6 rounded-xl text-white shadow-md">
                  <div className="text-3xl font-bold mb-2">98%</div>
                  <div>Taux de satisfaction</div>
                </div>
              </div>
              <div className="space-y-6 mt-8">
                <div className="bg-gradient-to-br from-[#28A745] to-[#20833a] p-6 rounded-xl text-white shadow-md">
                  <div className="text-3xl font-bold mb-2">10+</div>
                  <div>Années d'expérience</div>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300">
                  <div className="text-3xl font-bold text-[#DC3545] mb-2">24/7</div>
                  <div className="text-gray-600">Support client</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-[#1E90FF] to-[#1877F2] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Prêt à transformer votre présence digitale ?
          </h2>
          <p className="text-xl mb-8 text-white/90 max-w-2xl mx-auto">
            Contactez-nous dès aujourd'hui pour un devis gratuit et personnalisé
          </p>
          <button 
            onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-[#28A745] hover:bg-[#218838] text-white px-10 py-4 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl inline-flex items-center gap-2"
          >
            Obtenir un devis gratuit
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </section>
    </div>
  );
}
