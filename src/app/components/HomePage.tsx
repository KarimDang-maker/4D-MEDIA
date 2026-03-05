import { ArrowRight, Award, Sparkles, Zap, Shield, Target } from 'lucide-react';
import { motion } from 'motion/react';
import { VideoSection } from './VideoSection';
import { TestimonialsSection } from './TestimonialsSection';

export function HomePage() {
  const stats = [
    { value: "10+", label: "technologies maîtrisées" },
    { value: "100%", label: "solutions personnalisées" },
    { value: "10+", label: "experts qualifiés" },
    { value: "24/7", label: "Support technique réactif" }
  ];

  const whyChooseUs = [
    {
      icon: <Sparkles className="w-6 h-6" />,
      title: "Innovation constante",
      description: "Technologies de pointe pour des solutions modernes"
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Résultats mesurables",
      description: "Approche data-driven orientée performance"
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Expertise",
      description: "10+ Professionnels certifiés à votre service"
    },
    {
      icon: <Target className="w-6 h-6" />,
      title: "Accompagnement sur mesure",
      description: "Support dédié et solutions personnalisées"
    }
  ];

  return (
    <div id="accueil" className="pt-16">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#1E90FF] via-[#1877F2] to-[#DC3545] text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/10" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.div 
                className="inline-block mb-4 px-4 py-2 bg-white/20 rounded-full backdrop-blur-sm"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <span className="flex items-center gap-2">
                  <Award className="w-4 h-4" />
                  Agence digitale certifiée
                </span>
              </motion.div>
              <motion.h1 
                className="text-5xl sm:text-6xl font-bold mb-6 leading-tight"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.8 }}
              >
                Propulsez votre entreprise vers le succès digital
              </motion.h1>
              <motion.p 
                className="text-xl mb-8 text-white/90"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.8 }}
              >
                Nous créons des solutions digitales innovantes qui transforment votre vision en réalité et génèrent des résultats mesurables.
              </motion.p>
              <motion.div 
                className="flex flex-col sm:flex-row gap-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.8 }}
              >
                <motion.button 
                  onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className="bg-[#28A745] hover:bg-[#218838] text-white px-8 py-4 rounded-lg transition-all duration-200 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl"
                  whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(40, 167, 69, 0.4)' }}
                  whileTap={{ scale: 0.95 }}
                >
                  Démarrer un projet
                  <ArrowRight className="w-5 h-5" />
                </motion.button>
                <motion.button 
                  onClick={() => document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' })}
                  className="bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white px-8 py-4 rounded-lg transition-all duration-200"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Découvrir nos services
                </motion.button>
              </motion.div>
            </motion.div>
            <motion.div 
              className="hidden md:block"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="relative">
                <motion.div 
                  className="absolute inset-0 bg-gradient-to-br from-[#FFC107] to-[#28A745] rounded-2xl transform rotate-6 opacity-20"
                  animate={{
                    rotate: [6, 8, 6],
                    scale: [1, 1.05, 1],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
                <motion.div 
                  className="relative bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20"
                  whileHover={{
                    rotateY: 5,
                    rotateX: 5,
                    transition: { duration: 0.3 }
                  }}
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  <div className="grid grid-cols-2 gap-4">
                    {stats.map((stat, index) => (
                      <motion.div 
                        key={index} 
                        className="text-center p-6 bg-white/10 rounded-xl backdrop-blur-sm"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.8 + index * 0.1, duration: 0.5 }}
                        whileHover={{ 
                          scale: 1.1,
                          rotateZ: 5,
                          transition: { duration: 0.2 }
                        }}
                      >
                        <div className="text-4xl font-bold mb-2">{stat.value}</div>
                        <div className="text-sm text-white/80">{stat.label}</div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
            <path d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 80C1200 80 1320 70 1380 65L1440 60V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="white"/>
          </svg>
        </div>
      </section>

      {/* Video Presentation Section */}
      <VideoSection />

      {/* Testimonials Section */}
      {/* <TestimonialsSection /> */}

      {/* Why Choose Us - Compact Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl font-bold text-[#333333] mb-4">
              Pourquoi nous faire confiance ?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Une expertise reconnue au service de votre réussite digitale
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {whyChooseUs.map((item, index) => (
              <motion.div 
                key={index}
                className="bg-gray-50 p-6 rounded-xl hover:bg-white hover:shadow-lg transition-all duration-300"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ 
                  y: -5,
                  transition: { duration: 0.2 }
                }}
              >
                <div className="w-12 h-12 bg-gradient-to-br from-[#1E90FF] to-[#1877F2] rounded-lg flex items-center justify-center text-white mb-4">
                  {item.icon}
                </div>
                <h3 className="text-lg font-bold text-[#333333] mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.description}</p>
              </motion.div>
            ))}
          </div>

          <motion.div 
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <motion.button 
              onClick={() => document.querySelector('#apropos')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-white border-2 border-[#1E90FF] text-[#1E90FF] hover:bg-[#1E90FF] hover:text-white px-8 py-3 rounded-lg transition-all duration-200 inline-flex items-center gap-2"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Découvrir notre histoire
              <ArrowRight className="w-5 h-5" />
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-[#1E90FF] to-[#1877F2] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h2 
            className="text-4xl font-bold mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Prêt à transformer votre présence digitale ?
          </motion.h2>
          <motion.p 
            className="text-xl mb-8 text-white/90 max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            Contactez-nous dès aujourd'hui pour un devis gratuit et personnalisé
          </motion.p>
          <motion.button 
            onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-[#28A745] hover:bg-[#218838] text-white px-10 py-4 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl inline-flex items-center gap-2"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.6 }}
            whileHover={{ scale: 1.05, boxShadow: '0 25px 50px rgba(40, 167, 69, 0.5)' }}
            whileTap={{ scale: 0.95 }}
          >
            Obtenir un devis gratuit
            <ArrowRight className="w-5 h-5" />
          </motion.button>
        </div>
      </section>
    </div>
  );
}