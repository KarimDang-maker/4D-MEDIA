import { Target, TrendingUp, Zap, Users, CheckCircle, ArrowRight, X, BarChart } from 'lucide-react';
import { motion } from 'motion/react';

interface SocialAdsServicePageProps {
  onClose: () => void;
}

export function SocialAdsServicePage({ onClose }: SocialAdsServicePageProps) {
  const problems = [
    "Dépenser en publicité sans résultats",
    "Ne pas savoir pourquoi ça ne marche pas",
    "Ciblage approximatif",
    "Messages peu convaincants",
    "Pas de suivi des performances"
  ];

  const solutions = [
    {
      title: "Ciblage précis",
      description: "Nous identifions votre audience idéale"
    },
    {
      title: "Messages clairs",
      description: "Créations qui convertissent"
    },
    {
      title: "Tunnels de vente",
      description: "Parcours optimisés pour la conversion"
    },
    {
      title: "Optimisation continue",
      description: "Amélioration basée sur les données"
    }
  ];

  const services = [
    "Création de campagnes",
    "Installation Pixel",
    "Ciblage avancé",
    "Retargeting",
    "Analyse ROI",
    "Optimisation quotidienne"
  ];

  const packs = [
    {
      name: "Start",
      price: "100 000 FCFA",
      description: "Pour tester la publicité",
      features: [
        "1 campagne Facebook/Instagram",
        "Création visuels (3)",
        "Ciblage de base",
        "Installation Pixel",
        "Rapport hebdomadaire",
        "Durée : 1 mois"
      ],
      color: "from-[#1E90FF] to-[#1877F2]"
    },
    {
      name: "Growth",
      price: "250 000 FCFA",
      description: "Pour développer votre visibilité",
      features: [
        "3 campagnes simultanées",
        "Création visuels (10)",
        "Ciblage avancé",
        "Retargeting",
        "A/B Testing",
        "Rapport bi-hebdomadaire",
        "Optimisation continue",
        "Durée : 1 mois"
      ],
      color: "from-[#28A745] to-[#20833a]",
      popular: true
    },
    {
      name: "Performance",
      price: "400 000 FCFA",
      description: "Pour maximiser les conversions",
      features: [
        "5+ campagnes",
        "Création visuels illimitée",
        "Ciblage expert",
        "Retargeting multi-niveau",
        "A/B Testing avancé",
        "Tunnels de vente",
        "Landing pages",
        "Rapport quotidien",
        "Support prioritaire",
        "Durée : 1 mois"
      ],
      color: "from-[#FFC107] to-[#ff9800]"
    },
    {
      name: "Scale",
      price: "700 000 FCFA",
      description: "Pour scaler votre business",
      features: [
        "Campagnes illimitées",
        "Équipe dédiée",
        "Stratégie personnalisée",
        "Création contenu premium",
        "Automation marketing",
        "Funnel complet",
        "CRM & intégrations",
        "Analytics avancés",
        "Reporting quotidien",
        "Appels stratégiques",
        "Durée : 1 mois"
      ],
      color: "from-[#DC3545] to-[#c82333]"
    }
  ];

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 overflow-y-auto">
      <motion.div
        className="min-h-screen py-20 px-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <div className="max-w-6xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden">
          {/* Close Button */}
          <div className="sticky top-0 bg-white border-b border-gray-200 px-8 py-4 flex justify-between items-center z-10">
            <h1 className="text-2xl font-bold text-[#333333]">Facebook & Instagram Ads</h1>
            <motion.button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
            >
              <X className="w-6 h-6 text-gray-600" />
            </motion.button>
          </div>

          <div className="p-8 sm:p-12">
            {/* Hero */}
            <motion.div
              className="text-center mb-16"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#1877F2]/10 rounded-full mb-6">
                <Target className="w-5 h-5 text-[#1877F2]" />
                <span className="text-[#1877F2] font-semibold">Publicité sur les réseaux sociaux</span>
              </div>
              <h2 className="text-4xl sm:text-5xl font-bold text-[#333333] mb-6">
                🔵 Transformez votre budget pub en clients
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Des campagnes publicitaires qui génèrent des résultats mesurables
              </p>
            </motion.div>

            {/* Le Problème */}
            <motion.div
              className="mb-16"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              <h3 className="text-3xl font-bold text-[#333333] mb-6 text-center">Le problème</h3>
              <p className="text-xl text-gray-600 mb-8 text-center">
                Beaucoup d'entreprises dépensent en publicité…<br />
                <span className="text-[#DC3545] font-bold">Mais ne savent pas pourquoi ça ne marche pas.</span>
              </p>
              <div className="grid md:grid-cols-3 gap-6">
                {problems.map((problem, index) => (
                  <motion.div
                    key={index}
                    className="bg-red-50 border-2 border-red-200 rounded-xl p-6 text-center"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3 + index * 0.1, duration: 0.4 }}
                  >
                    <p className="text-[#DC3545] font-semibold">{problem}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* La Solution */}
            <motion.div
              className="mb-16 bg-gradient-to-br from-[#1877F2]/10 to-[#28A745]/10 rounded-3xl p-8 sm:p-12"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              <h3 className="text-3xl font-bold text-[#333333] mb-6 text-center">La solution 4D Media</h3>
              <p className="text-xl text-gray-600 mb-8 text-center">
                Nous construisons des machines d'acquisition :
              </p>
              <div className="grid md:grid-cols-2 gap-6">
                {solutions.map((solution, index) => (
                  <motion.div
                    key={index}
                    className="bg-white rounded-xl p-6 shadow-md"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + index * 0.1, duration: 0.4 }}
                    whileHover={{ scale: 1.05, x: 10 }}
                  >
                    <div className="flex items-start gap-3">
                      <CheckCircle className="w-6 h-6 text-[#28A745] flex-shrink-0 mt-1" />
                      <div>
                        <h4 className="font-bold text-[#333333] mb-1">{solution.title}</h4>
                        <p className="text-gray-600 text-sm">{solution.description}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Ce que nous faisons */}
            <motion.div
              className="mb-16"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
            >
              <h3 className="text-3xl font-bold text-[#333333] mb-8 text-center">Ce que nous faisons</h3>
              <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
                {services.map((service, index) => (
                  <motion.div
                    key={index}
                    className="bg-gradient-to-br from-[#1877F2] to-[#1E90FF] text-white rounded-xl p-6 text-center shadow-lg"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.7 + index * 0.1, duration: 0.4 }}
                    whileHover={{ scale: 1.05, y: -5, rotate: 2 }}
                  >
                    <p className="font-bold text-lg">{service}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Nos Packs */}
            <motion.div
              className="mb-16"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
            >
              <h3 className="text-3xl font-bold text-[#333333] mb-4 text-center">Nos packs</h3>
              <p className="text-gray-600 text-center mb-4">Choisissez le pack adapté à votre budget</p>
              <p className="text-sm text-gray-500 text-center mb-12 italic">
                (Budget publicitaire non inclus)
              </p>
              <div className="grid md:grid-cols-2 gap-8">
                {packs.map((pack, index) => (
                  <motion.div
                    key={index}
                    className={`relative bg-white rounded-2xl p-8 border-2 ${
                      pack.popular ? 'border-[#28A745] shadow-2xl' : 'border-gray-200 shadow-lg'
                    }`}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.9 + index * 0.1, duration: 0.5 }}
                    whileHover={{ y: -10, scale: 1.02 }}
                  >
                    {pack.popular && (
                      <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#28A745] text-white px-6 py-2 rounded-full font-bold shadow-lg">
                        Recommandé
                      </div>
                    )}
                    <div className={`w-16 h-16 bg-gradient-to-br ${pack.color} rounded-xl flex items-center justify-center mb-6 mx-auto`}>
                      <Target className="w-8 h-8 text-white" />
                    </div>
                    <h4 className="text-2xl font-bold text-[#333333] text-center mb-2">{pack.name}</h4>
                    <p className="text-gray-600 text-center mb-4">{pack.description}</p>
                    <div className="text-center mb-6">
                      <div className="text-3xl font-bold text-[#1877F2]">{pack.price}</div>
                      <p className="text-sm text-gray-500 mt-1">par mois</p>
                    </div>
                    <ul className="space-y-3 mb-8">
                      {pack.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <CheckCircle className="w-5 h-5 text-[#28A745] flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <motion.button
                      onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                      className={`w-full bg-gradient-to-r ${pack.color} text-white px-6 py-3 rounded-lg font-semibold flex items-center justify-center gap-2`}
                      whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(24, 119, 242, 0.3)' }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Choisir ce pack
                      <ArrowRight className="w-5 h-5" />
                    </motion.button>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Note Budget */}
            <motion.div
              className="mb-16 bg-orange-50 border-2 border-[#FFC107] rounded-2xl p-8"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.2, duration: 0.6 }}
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#FFC107] rounded-full flex items-center justify-center flex-shrink-0">
                  <BarChart className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-[#333333] mb-2">Important : Budget publicitaire</h4>
                  <p className="text-gray-700">
                    Les tarifs ci-dessus correspondent à nos frais de gestion. Le budget publicitaire que vous investissez sur Facebook/Instagram est <strong>séparé et en plus</strong>. Nous vous recommandons un budget pub minimum de 150 000 FCFA/mois pour voir des résultats significatifs.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* CTA Final */}
            <motion.div
              className="text-center bg-gradient-to-br from-[#1877F2] to-[#1E90FF] rounded-3xl p-12 text-white"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.4, duration: 0.6 }}
            >
              <h3 className="text-3xl font-bold mb-8">
                Prêt à transformer votre publicité en machine à clients ?
              </h3>
              <motion.button
                onClick={() => {
                  onClose();
                  document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="bg-[#28A745] hover:bg-[#218838] text-white px-10 py-4 rounded-lg font-bold text-lg inline-flex items-center gap-3 shadow-xl"
                whileHover={{ scale: 1.05, boxShadow: '0 25px 50px rgba(40, 167, 69, 0.5)' }}
                whileTap={{ scale: 0.95 }}
              >
                Lancer ma campagne
                <ArrowRight className="w-6 h-6" />
              </motion.button>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
