import { Rocket, Heart, Target, Users, Award, Lightbulb } from 'lucide-react';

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
        <div className="text-center mb-16">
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
        </div>

        {/* Story */}
        <div className="grid md:grid-cols-2 gap-12 mb-20 items-center">
          <div>
            <h3 className="text-3xl font-bold text-[#333333] mb-6">Notre Histoire</h3>
            <div className="space-y-4 text-gray-600">
              <p>
                Fondée en 2014, notre agence est née de la vision de créer des expériences digitales 
                exceptionnelles qui transforment réellement les entreprises. Avec plus de 10 ans d'expérience, 
                nous avons accompagné plus de 150 entreprises dans leur transformation digitale.
              </p>
              <p>
                Notre expertise couvre un large éventail de services, du développement web et mobile à la 
                stratégie marketing digital, en passant par l'optimisation SEO et la gestion des réseaux sociaux. 
                Chaque projet est une opportunité d'innover et de dépasser les attentes.
              </p>
              <p>
                Aujourd'hui, nous sommes fiers d'être reconnus comme l'un des partenaires digitaux les plus 
                fiables du marché, avec un taux de satisfaction client de 98% et de nombreux prix à notre actif.
              </p>
            </div>
          </div>
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-[#1E90FF] to-[#DC3545] rounded-2xl transform rotate-3 opacity-20"></div>
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=600&fit=crop"
              alt="Notre équipe"
              className="relative rounded-2xl shadow-2xl w-full h-[400px] object-cover"
            />
          </div>
        </div>

        {/* Mission */}
        <div className="bg-gradient-to-br from-[#1E90FF] to-[#1877F2] rounded-3xl p-12 text-white mb-20">
          <div className="max-w-4xl mx-auto text-center">
            <Rocket className="w-16 h-16 mx-auto mb-6" />
            <h3 className="text-3xl font-bold mb-6">Notre Mission</h3>
            <p className="text-xl text-white/90 mb-8">
              Accompagner les entreprises dans leur transformation digitale en créant des solutions 
              innovantes qui génèrent des résultats mesurables et durables. Notre objectif est de 
              devenir votre partenaire de confiance pour tous vos besoins digitaux.
            </p>
            <div className="grid md:grid-cols-3 gap-8 mt-12">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                <div className="text-4xl font-bold mb-2">150+</div>
                <div className="text-white/90">Clients satisfaits</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                <div className="text-4xl font-bold mb-2">300+</div>
                <div className="text-white/90">Projets livrés</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                <div className="text-4xl font-bold mb-2">15+</div>
                <div className="text-white/90">Experts passionnés</div>
              </div>
            </div>
          </div>
        </div>

        {/* Values */}
        <div className="mb-20">
          <h3 className="text-3xl font-bold text-[#333333] text-center mb-12">Nos Valeurs</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div 
                key={index}
                className="text-center p-8 bg-gray-50 rounded-2xl hover:bg-white hover:shadow-xl transition-all duration-300"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-[#1E90FF] to-[#1877F2] rounded-xl flex items-center justify-center text-white mx-auto mb-6">
                  {value.icon}
                </div>
                <h4 className="text-xl font-bold text-[#333333] mb-3">{value.title}</h4>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Team */}
        <div>
          <h3 className="text-3xl font-bold text-[#333333] text-center mb-12">Notre Équipe</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div 
                key={index}
                className="group text-center"
              >
                <div className="relative mb-6 overflow-hidden rounded-2xl">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-80 object-cover transform group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1E90FF]/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <h4 className="text-xl font-bold text-[#333333] mb-2">{member.name}</h4>
                <p className="text-[#1E90FF]">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
