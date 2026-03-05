import { Code, Globe, Target, Users, Zap, TrendingUp, Award, CheckCircle, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

interface ServicesPageProps {
  onServiceClick?: (serviceId: string) => void;
}

export function ServicesPage({ onServiceClick }: ServicesPageProps) {
  const mainServices = [
    {
      id: 'platform',
      icon: <Code className="w-12 h-12" />,
      title: "Développement Web",
      description: "Sites web sur mesure et plateformes digitales",
      features: [
        "Sites vitrine et e-commerce",
        "Applications web progressives (PWA)",
        "Plateformes SaaS et CRM",
        "API et intégrations personnalisées"
      ],
      color: "from-[#1E90FF] to-[#1877F2]",
      hasDetailPage: true
    },
    {
      id: 'mobile',
      icon: <Zap className="w-12 h-12" />,
      title: "Développement Mobile",
      description: "Applications mobiles iOS et Android",
      features: [
        "Applications natives iOS et Android",
        "Applications cross-platform (React Native)",
        "Interface utilisateur intuitive",
        "Intégration API et services cloud"
      ],
      color: "from-[#9C27B0] to-[#7B1FA2]",
      hasDetailPage: false
    },
    {
      id: 'social-ads',
      icon: <Globe className="w-12 h-12" />,
      title: "Marketing Digital",
      description: "Stratégies marketing pour booster votre visibilité",
      features: [
        "Stratégie de contenu",
        "Campagnes publicitaires (Google Ads, Facebook Ads)",
        "Email marketing et automation",
        "Growth hacking"
      ],
      color: "from-[#28A745] to-[#20833a]",
      hasDetailPage: true
    },
    {
      id: 'content',
      icon: <Target className="w-12 h-12" />,
      title: "Création de Contenus Digitaux",
      description: "Contenus engageants pour vos plateformes",
      features: [
        "Création de visuels et graphiques",
        "Rédaction de contenus optimisés",
        "Vidéos et animations",
        "Gestion de calendrier éditorial"
      ],
      color: "from-[#FFC107] to-[#ff9800]",
      hasDetailPage: false
    },
    {
      id: 'social-media',
      icon: <Users className="w-12 h-12" />,
      title: "Réseaux Sociaux",
      description: "Gestion et animation de vos comptes sociaux",
      features: [
        "Stratégie social media",
        "Création de contenu engageant",
        "Community management",
        "Publicité sur les réseaux sociaux"
      ],
      color: "from-[#DC3545] to-[#c82333]",
      hasDetailPage: false
    },
    {
      id: 'ui-ux',
      icon: <TrendingUp className="w-12 h-12" />,
      title: "UI/UX Design",
      description: "Design d'interfaces utilisateur exceptionnelles",
      features: [
        "Wireframing et prototypage",
        "Design d'interface utilisateur",
        "Tests utilisateurs",
        "Design system et charte graphique"
      ],
      color: "from-[#00BCD4] to-[#0097A7]",
      hasDetailPage: false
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
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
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
        </motion.div>

        {/* Main Services */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {mainServices.map((service, index) => (
            <motion.div 
              key={index}
              className="bg-white rounded-2xl p-8 hover:shadow-2xl transition-all duration-300 group relative flex flex-col"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ 
                y: -10,
                rotateY: 5,
                rotateX: 5,
                transition: { duration: 0.3 }
              }}
              style={{ transformStyle: 'preserve-3d' }}
            >
              <motion.div 
                className={`w-20 h-20 bg-gradient-to-br ${service.color} rounded-xl flex items-center justify-center text-white mb-6`}
                whileHover={{ 
                  scale: 1.2,
                  rotate: 360,
                  transition: { duration: 0.6 }
                }}
              >
                {service.icon}
              </motion.div>
              <h3 className="text-2xl font-bold text-[#333333] mb-3">{service.title}</h3>
              <p className="text-gray-600 mb-6">{service.description}</p>
              <ul className="space-y-3 mb-6 flex-grow">
                {service.features.map((feature, idx) => (
                  <motion.li 
                    key={idx} 
                    className="flex items-start gap-2"
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: (index * 0.1) + (idx * 0.05), duration: 0.3 }}
                  >
                    <CheckCircle className="w-5 h-5 text-[#28A745] flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{feature}</span>
                  </motion.li>
                ))}
              </ul>
              {service.hasDetailPage && (
                <motion.button 
                  onClick={() => onServiceClick?.(service.id)}
                  className="w-full mt-auto bg-white border-2 border-[#1E90FF] text-[#1E90FF] hover:bg-[#1E90FF] hover:text-white px-4 py-2 rounded-lg transition-all duration-200 flex items-center justify-center gap-2"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  En savoir plus
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
              )}
            </motion.div>
          ))}
        </div>

        {/* Process Section */}
        <motion.div 
          className="bg-white rounded-3xl p-12 shadow-xl"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-3xl font-bold text-[#333333] text-center mb-12">
            Notre Processus
          </h3>
          <div className="grid md:grid-cols-4 gap-8">
            {process.map((item, index) => (
              <motion.div 
                key={index} 
                className="relative"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, duration: 0.5 }}
              >
                {index < process.length - 1 && (
                  <div className="hidden md:block absolute top-12 left-[60%] w-full h-0.5 bg-gradient-to-r from-[#1E90FF] to-transparent"></div>
                )}
                <div className="text-center">
                  <div className="relative inline-block mb-4">
                    <motion.div 
                      className="w-24 h-24 bg-gradient-to-br from-[#1E90FF] to-[#1877F2] rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-lg"
                      whileHover={{ 
                        scale: 1.1,
                        rotate: 360,
                        transition: { duration: 0.6 }
                      }}
                    >
                      {item.step}
                    </motion.div>
                  </div>
                  <h4 className="text-xl font-bold text-[#333333] mb-3">{item.title}</h4>
                  <p className="text-gray-600">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div 
          className="mt-16 bg-gradient-to-br from-[#1E90FF] to-[#1877F2] rounded-3xl p-12 text-white text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-3xl font-bold mb-4">
            Prêt à transformer votre entreprise ?
          </h3>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Contactez-nous dès maintenant pour discuter de votre projet et obtenir un devis gratuit et personnalisé
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button 
              onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-[#28A745] hover:bg-[#218838] text-white px-10 py-4 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl inline-flex items-center justify-center gap-2"
              whileHover={{ scale: 1.05, boxShadow: '0 25px 50px rgba(40, 167, 69, 0.5)' }}
              whileTap={{ scale: 0.95 }}
            >
              Obtenir un devis gratuit
              <ArrowRight className="w-5 h-5" />
            </motion.button>
            <motion.button 
              onClick={() => document.querySelector('#realisations')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white px-10 py-4 rounded-lg transition-all duration-200 inline-flex items-center justify-center gap-2"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Voir nos réalisations
              <ArrowRight className="w-5 h-5" />
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}