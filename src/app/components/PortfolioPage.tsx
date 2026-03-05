import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ExternalLink, Eye, Calendar, Tag, ArrowRight } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  image: string;
  technologies: string[];
  date: string;
  client: string;
  liveUrl: string;
}

export function PortfolioPage() {
  const [filter, setFilter] = useState('all');

  const projects: Project[] = [
    {
      id: 1,
      title: "Site E-commerce Premium",
      category: "E-commerce",
      description: "Plateforme de vente en ligne complète avec système de paiement intégré",
      image: "https://images.unsplash.com/photo-1658297063569-162817482fb6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlY29tbWVyY2UlMjB3ZWJzaXRlfGVufDF8fHx8MTc2NzcyODQ3MHww&ixlib=rb-4.1.0&q=80&w=1080",
      technologies: ["React", "Node.js", "Stripe", "MongoDB"],
      date: "Décembre 2025",
      client: "Fashion Store Inc.",
      liveUrl: "https://example-ecommerce.com"
    },
    {
      id: 2,
      title: "Application Mobile Fitness",
      category: "Mobile",
      description: "Application de coaching sportif avec suivi personnalisé",
      image: "https://images.unsplash.com/photo-1605108222700-0d605d9ebafe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBpbnRlcmZhY2V8ZW58MXx8fHwxNzY3NjcxMjUxfDA&ixlib=rb-4.1.0&q=80&w=1080",
      technologies: ["React Native", "Firebase", "GraphQL"],
      date: "Novembre 2025",
      client: "FitLife Pro",
      liveUrl: "https://example-fitness-app.com"
    },
    {
      id: 3,
      title: "Dashboard Analytique",
      category: "Web App",
      description: "Tableau de bord de gestion avec visualisation de données avancée",
      image: "https://images.unsplash.com/photo-1608222351212-18fe0ec7b13b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGRhc2hib2FyZHxlbnwxfHx8fDE3Njc2OTgwMjl8MA&ixlib=rb-4.1.0&q=80&w=1080",
      technologies: ["Vue.js", "D3.js", "Python", "PostgreSQL"],
      date: "Octobre 2025",
      client: "DataTech Solutions",
      liveUrl: "https://example-dashboard.com"
    },
    {
      id: 4,
      title: "Site Restaurant Gastronomique",
      category: "Site Vitrine",
      description: "Site web élégant avec réservation en ligne intégrée",
      image: "https://images.unsplash.com/photo-1544025162-d76694265947?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXN0YXVyYW50JTIwd2Vic2l0ZXxlbnwxfHx8fDE3Njc3Njg0Mzl8MA&ixlib=rb-4.1.0&q=80&w=1080",
      technologies: ["Next.js", "Tailwind CSS", "Supabase"],
      date: "Septembre 2025",
      client: "Le Gourmet",
      liveUrl: "https://example-restaurant.com"
    },
    {
      id: 5,
      title: "Plateforme Immobilière",
      category: "Web App",
      description: "Portail immobilier avec recherche avancée et visite virtuelle",
      image: "https://images.unsplash.com/photo-1687075430355-ed8df51c1670?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWFsJTIwZXN0YXRlJTIwd2Vic2l0ZXxlbnwxfHx8fDE3Njc3Njg0Mzl8MA&ixlib=rb-4.1.0&q=80&w=1080",
      technologies: ["React", "TypeScript", "AWS", "Three.js"],
      date: "Août 2025",
      client: "ImmoPlus",
      liveUrl: "https://example-realestate.com"
    },
    {
      id: 6,
      title: "Portail Corporate",
      category: "Site Vitrine",
      description: "Site corporate moderne avec espace client sécurisé",
      image: "https://images.unsplash.com/photo-1677469684112-5dfb3aa4d3df?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB3ZWJzaXRlJTIwZGVzaWdufGVufDF8fHx8MTc2NzY4MTU0OHww&ixlib=rb-4.1.0&q=80&w=1080",
      technologies: ["Next.js", "Prisma", "NextAuth.js"],
      date: "Juillet 2025",
      client: "Global Corp",
      liveUrl: "https://example-corporate.com"
    }
  ];

  const categories = ['all', 'E-commerce', 'Mobile', 'Web App', 'Site Vitrine'];

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(p => p.category === filter);

  return (
    <div id="realisations" className="pt-16 bg-gray-50">
      {/* Header Section with 3D Animation */}
      <section className="relative py-20 bg-gradient-to-br from-[#1E90FF] via-[#1877F2] to-[#DC3545] text-white overflow-hidden">
        <motion.div 
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.1) 0%, transparent 50%)',
          }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl sm:text-6xl font-bold mb-6">
              Nos Réalisations
            </h1>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              Découvrez nos projets les plus réussis et visitez les sites en direct
            </p>
          </motion.div>
        </div>

        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
            <path d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 80C1200 80 1320 70 1380 65L1440 60V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="rgb(249, 250, 251)"/>
          </svg>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="flex flex-wrap justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            {categories.map((category) => (
              <motion.button
                key={category}
                onClick={() => setFilter(category)}
                className={`px-6 py-3 rounded-lg transition-all duration-300 ${
                  filter === category
                    ? 'bg-[#1E90FF] text-white shadow-lg'
                    : 'bg-white text-gray-700 hover:bg-gray-100'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {category === 'all' ? 'Tous les projets' : category}
              </motion.button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Projects Grid with 3D Cards */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatePresence mode="wait">
            <motion.div 
              key={filter}
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              {filteredProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  whileHover={{ 
                    y: -10,
                    rotateX: 5,
                    rotateY: 5,
                    transition: { duration: 0.3 }
                  }}
                  style={{ 
                    transformStyle: 'preserve-3d',
                    perspective: '1000px'
                  }}
                  className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
                >
                  <div className="relative h-64 overflow-hidden">
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.4 }}
                      className="w-full h-full"
                    >
                      <ImageWithFallback
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover"
                      />
                    </motion.div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <motion.a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-white/20 backdrop-blur-sm p-4 rounded-full hover:bg-white/30 transition-colors"
                        whileHover={{ scale: 1.2 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <Eye className="w-8 h-8 text-white" />
                      </motion.a>
                    </div>
                    <div className="absolute top-4 right-4">
                      <span className="bg-[#1E90FF] text-white px-3 py-1 rounded-full text-sm">
                        {project.category}
                      </span>
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="text-2xl font-bold text-[#333333] mb-2 group-hover:text-[#1E90FF] transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-gray-600 mb-4">
                      {project.description}
                    </p>
                    
                    <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
                      <Calendar className="w-4 h-4" />
                      <span>{project.date}</span>
                      <span className="mx-2">•</span>
                      <Tag className="w-4 h-4" />
                      <span>{project.client}</span>
                    </div>

                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.technologies.slice(0, 3).map((tech, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 3 && (
                        <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs">
                          +{project.technologies.length - 3}
                        </span>
                      )}
                    </div>

                    <motion.a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ x: 5 }}
                      className="inline-flex items-center gap-2 text-[#1E90FF] font-semibold group/btn"
                    >
                      Voir le site en ligne
                      <ExternalLink className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                    </motion.a>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* CTA Section with 3D Effect */}
      <section className="py-20 bg-white relative overflow-hidden">
        <motion.div
          className="absolute inset-0 opacity-10"
          animate={{
            backgroundPosition: ['0% 0%', '100% 100%'],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            repeatType: 'reverse',
          }}
          style={{
            backgroundImage: 'linear-gradient(45deg, #1E90FF 25%, transparent 25%, transparent 75%, #1E90FF 75%, #1E90FF), linear-gradient(45deg, #1E90FF 25%, transparent 25%, transparent 75%, #1E90FF 75%, #1E90FF)',
            backgroundSize: '60px 60px',
            backgroundPosition: '0 0, 30px 30px',
          }}
        />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl font-bold text-[#333333] mb-6">
              Votre projet sera le prochain ?
            </h2>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Rejoignez nos clients satisfaits et donnez vie à vos idées avec notre expertise. Demandez un devis gratuit et personnalisé dès aujourd'hui.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(40, 167, 69, 0.4)' }}
                whileTap={{ scale: 0.95 }}
                className="bg-[#28A745] hover:bg-[#218838] text-white px-10 py-4 rounded-lg inline-flex items-center justify-center gap-2 shadow-lg"
              >
                Obtenir un devis gratuit
                <ArrowRight className="w-5 h-5" />
              </motion.button>
              <motion.button
                onClick={() => document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' })}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white border-2 border-[#1E90FF] text-[#1E90FF] hover:bg-[#1E90FF] hover:text-white px-10 py-4 rounded-lg inline-flex items-center justify-center gap-2 transition-all duration-200"
              >
                Découvrir nos services
                <ArrowRight className="w-5 h-5" />
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}