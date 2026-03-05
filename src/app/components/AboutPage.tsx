import { Rocket, Heart, Target, Users, Award, Lightbulb, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

export function AboutPage() {
  const values = [
    {
      icon: <Lightbulb className="w-8 h-8" />,
      title: "Innovation",
      description: "Nous restons à la pointe des technologies pour offrir les meilleures solutions"
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Passion",
      description: "Notre équipe est passionnée par la création de projets qui font la différence"
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: "Excellence",
      description: "Nous visons l'excellence dans chaque projet que nous entreprenons"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Collaboration",
      description: "Nous travaillons en étroite collaboration avec nos clients pour garantir leur succès"
    }
  ];

  const team = [
    {
      name: "Marie Dubois",
      role: "CEO & Fondatrice",
      image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&h=400&fit=crop"
    },
    {
      name: "Thomas Martin",
      role: "Directeur Technique",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop"
    },
    {
      name: "Sophie Bernard",
      role: "Directrice Marketing",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop"
    },
    {
      name: "Lucas Petit",
      role: "Lead Developer",
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop"
    }
  ];

  return (
    <section id="apropos" className="py-20 bg-white">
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
            <span className="text-[#1E90FF]">À propos de nous</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-[#333333] mb-6">
            Qui sommes-nous ?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Une agence digitale passionnée, dédiée à propulser votre entreprise vers de nouveaux sommets
          </p>
        </motion.div>

        {/* Story */}
        <div className="grid md:grid-cols-2 gap-12 mb-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-3xl font-bold text-[#333333] mb-6">Notre Histoire</h3>
              <div className="space-y-4 text-gray-600">
                <p>
                  Fondée en 2025, notre entreprise est spécialisée dans la création de solutions digitales modernes 
                  pour accompagner les entreprises dans leur transformation numérique.
                </p>
                <p>
                  Nous concevons des sites web, des applications et des solutions technologiques performantes, 
                  adaptées aux besoins de chaque client. Notre objectif est simple : aider les entreprises à 
                  développer leur présence digitale et à améliorer leur performance grâce à des outils efficaces 
                  et innovants.
                </p>
                <p>
                  Chaque projet est pour nous une opportunité d’apporter de la valeur, d’innover et de contribuer 
                  à la croissance de nos partenaires.
                </p>
              </div>
          </motion.div>
          <motion.div 
            className="relative"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <motion.div 
              className="absolute inset-0 bg-gradient-to-br from-[#1E90FF] to-[#DC3545] rounded-2xl transform rotate-3 opacity-20"
              animate={{
                rotate: [3, 5, 3],
                scale: [1, 1.02, 1],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
            <motion.img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=600&fit=crop"
              alt="Notre équipe"
              className="relative rounded-2xl shadow-2xl w-full h-[400px] object-cover"
              whileHover={{ 
                scale: 1.02,
                rotateY: 5,
                transition: { duration: 0.3 }
              }}
              style={{ transformStyle: 'preserve-3d' }}
            />
          </motion.div>
        </div>

        {/* Mission & Vision */}
        <motion.div 
          className="bg-gradient-to-br from-[#1E90FF] to-[#1877F2] rounded-3xl p-12 text-white mb-20"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12">
              <div className="text-center md:text-left">
                <motion.div
                  animate={{
                    y: [0, -10, 0],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="inline-block"
                >
                  <Rocket className="w-12 h-12 mb-4" />
                </motion.div>
                <h3 className="text-2xl font-bold mb-4">Notre Mission</h3>
                <p className="text-white/90">
                  Accompagner les entreprises dans leur transformation digitale en créant des solutions 
                  innovantes qui génèrent des résultats mesurables et durables.
                </p>
              </div>
              <div className="text-center md:text-left">
                <motion.div
                  animate={{
                    scale: [1, 1.1, 1],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="inline-block"
                >
                  <Target className="w-12 h-12 mb-4" />
                </motion.div>
                <h3 className="text-2xl font-bold mb-4">Notre Vision</h3>
                <p className="text-white/90">
                  Devenir le partenaire digital de référence, reconnu pour son expertise, 
                  son innovation et la qualité exceptionnelle de ses solutions.
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Values */}
        <div className="mb-20">
          <motion.h3 
            className="text-3xl font-bold text-[#333333] text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Nos Valeurs
          </motion.h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div 
                key={index}
                className="text-center p-8 bg-gray-50 rounded-2xl hover:bg-white hover:shadow-xl transition-all duration-300"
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
                  className="w-16 h-16 bg-gradient-to-br from-[#1E90FF] to-[#1877F2] rounded-xl flex items-center justify-center text-white mx-auto mb-6"
                  whileHover={{ 
                    scale: 1.2,
                    rotate: 360,
                    transition: { duration: 0.6 }
                  }}
                >
                  {value.icon}
                </motion.div>
                <h4 className="text-xl font-bold text-[#333333] mb-3">{value.title}</h4>
                <p className="text-gray-600">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Team */}
        <div className="mb-16">
          <motion.h3 
            className="text-3xl font-bold text-[#333333] text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Notre Équipe
          </motion.h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <motion.div 
                key={index}
                className="group text-center"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ 
                  y: -15,
                  transition: { duration: 0.3 }
                }}
              >
                <div className="relative mb-6 overflow-hidden rounded-2xl">
                  <motion.img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-80 object-cover"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.5 }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1E90FF]/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <h4 className="text-xl font-bold text-[#333333] mb-2">{member.name}</h4>
                <p className="text-[#1E90FF]">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <motion.div 
          className="bg-gray-50 rounded-3xl p-12 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-3xl font-bold text-[#333333] mb-4">
            Prêt à collaborer avec nous ?
          </h3>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Découvrez comment nos services peuvent transformer votre présence digitale
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button 
              onClick={() => document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-[#1E90FF] hover:bg-[#1877F2] text-white px-8 py-4 rounded-lg transition-colors duration-200 inline-flex items-center justify-center gap-2"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Découvrir nos services
              <ArrowRight className="w-5 h-5" />
            </motion.button>
            <motion.button 
              onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-[#28A745] hover:bg-[#218838] text-white px-8 py-4 rounded-lg transition-colors duration-200 inline-flex items-center justify-center gap-2"
              whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(40, 167, 69, 0.4)' }}
              whileTap={{ scale: 0.95 }}
            >
              Demander un devis
              <ArrowRight className="w-5 h-5" />
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}