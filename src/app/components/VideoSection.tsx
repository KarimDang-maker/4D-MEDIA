import { motion } from 'motion/react';
import { Play, Volume2, Maximize } from 'lucide-react';

export function VideoSection() {
  return (
    <section className="relative py-20 bg-white overflow-hidden">
      {/* Animated Background */}
      <motion.div
        className="absolute inset-0 opacity-5"
        animate={{
          backgroundPosition: ['0% 0%', '100% 100%'],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          repeatType: 'reverse',
        }}
        style={{
          backgroundImage: 'radial-gradient(circle, #1E90FF 2px, transparent 2px)',
          backgroundSize: '50px 50px',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="inline-block mb-4"
            animate={{
              scale: [1, 1.05, 1],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <span className="bg-gradient-to-r from-[#1E90FF] to-[#1877F2] text-white px-6 py-2 rounded-full text-sm font-semibold">
              Découvrez notre histoire
            </span>
          </motion.div>
          <h2 className="text-4xl sm:text-5xl font-bold text-[#333333] mb-4">
            Notre Présentation en Vidéo
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Découvrez qui nous sommes, notre vision et comment nous transformons vos idées en réalité digitale
          </p>
        </motion.div>

        {/* Video Container with 3D Effect */}
        <motion.div
          className="relative max-w-5xl mx-auto"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          {/* 3D Shadow Layers */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-br from-[#1E90FF]/20 to-[#DC3545]/20 rounded-2xl"
            style={{
              transform: 'translateZ(-20px) rotateX(2deg)',
              filter: 'blur(20px)',
            }}
            animate={{
              scale: [1, 1.02, 1],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />

          {/* Main Video Card */}
          <motion.div 
            className="relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl overflow-hidden shadow-2xl"
            whileHover={{ 
              scale: 1.02,
              transition: { duration: 0.3 }
            }}
            style={{ 
              transformStyle: 'preserve-3d',
              perspective: '1000px'
            }}
          >
            {/* Video Aspect Ratio Container */}
            <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
              {/* Replace this iframe with your actual video URL */}
              <iframe
                className="absolute inset-0 w-full h-full"
                src="https://www.youtube.com/embed/dQw4w9WgXcQ?rel=0&modestbranding=1"
                title="Présentation de l'entreprise"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
              
              {/* Alternative: Video placeholder if no video URL yet */}
              {/* Uncomment this and remove iframe if you want a placeholder */}
              {/* <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-[#1E90FF] to-[#1877F2]">
                <motion.div
                  className="bg-white/20 backdrop-blur-sm p-8 rounded-full mb-6"
                  whileHover={{ scale: 1.1, rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <Play className="w-16 h-16 text-white" />
                </motion.div>
                <p className="text-white text-xl font-semibold">Vidéo de présentation</p>
                <p className="text-white/80 mt-2">Cliquez pour regarder</p>
              </div> */}
            </div>

            {/* Video Controls Overlay (decorative) */}
            <motion.div 
              className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
            >
              <div className="flex items-center justify-between text-white">
                <div className="flex items-center gap-4">
                  <motion.div 
                    className="flex items-center gap-2"
                    whileHover={{ scale: 1.1 }}
                  >
                    <Play className="w-5 h-5" />
                    <span className="text-sm">Lecture</span>
                  </motion.div>
                  <motion.div 
                    className="flex items-center gap-2"
                    whileHover={{ scale: 1.1 }}
                  >
                    <Volume2 className="w-5 h-5" />
                  </motion.div>
                </div>
                <motion.div
                  whileHover={{ scale: 1.1 }}
                >
                  <Maximize className="w-5 h-5" />
                </motion.div>
              </div>
            </motion.div>

            {/* Decorative Corner Elements */}
            <div className="absolute top-4 left-4 w-12 h-12 border-t-4 border-l-4 border-[#1E90FF] rounded-tl-lg" />
            <div className="absolute top-4 right-4 w-12 h-12 border-t-4 border-r-4 border-[#DC3545] rounded-tr-lg" />
            <div className="absolute bottom-4 left-4 w-12 h-12 border-b-4 border-l-4 border-[#28A745] rounded-bl-lg" />
            <div className="absolute bottom-4 right-4 w-12 h-12 border-b-4 border-r-4 border-[#1877F2] rounded-br-lg" />
          </motion.div>
        </motion.div>

        {/* Stats Below Video */}
        <motion.div 
          className="grid md:grid-cols-3 gap-8 mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          {[
            { number: "10+", label: "technologies maîtrisées" },
            { number: "100%", label: "solutions personnalisées" },
            { number: "10+", label: "experts qualifiés" }
          ].map((stat, index) => (
            <motion.div
              key={index}
              className="text-center bg-gradient-to-br from-gray-50 to-white p-8 rounded-xl shadow-lg"
              whileHover={{ 
                scale: 1.05,
                y: -5,
                transition: { duration: 0.3 }
              }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 + index * 0.1, duration: 0.5 }}
            >
              <motion.div 
                className="text-5xl font-bold bg-gradient-to-r from-[#1E90FF] to-[#1877F2] bg-clip-text text-transparent mb-2"
                animate={{
                  scale: [1, 1.1, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: index * 0.2,
                  ease: "easeInOut"
                }}
              >
                {stat.number}
              </motion.div>
              <div className="text-gray-600">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Floating Decorative Elements */}
      <motion.div
        className="absolute top-20 left-10 w-20 h-20 bg-[#1E90FF]/10 rounded-full blur-xl"
        animate={{
          y: [0, -20, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div
        className="absolute bottom-20 right-10 w-32 h-32 bg-[#DC3545]/10 rounded-full blur-xl"
        animate={{
          y: [0, 20, 0],
          scale: [1, 1.3, 1],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
    </section>
  );
}
