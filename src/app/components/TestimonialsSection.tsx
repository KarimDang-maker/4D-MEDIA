import { Star, Quote } from 'lucide-react';
import { motion } from 'motion/react';

const testimonialsData = [
  {
    id: "testimonial-01",
    nom_complet: "Amadou Diallo",
    poste_fonction: "Directeur Marketing",
    entreprise: "AfriTech Solutions",
    secteur_activite: "Technologies & Services B2B",
    photo_url: "/images/testimonials/client1.jpg",
    note_etoiles: 5,
    citation: "L'équipe a su comprendre nos besoins spécifiques et livrer une plateforme qui dépasse nos attentes. Le suivi post-lancement est exemplaire et les retours de nos clients sont unanimes.",
    resultat_cle: "+47% de conversions en 3 mois"
  },
  {
    id: "testimonial-02",
    nom_complet: "Sophie Martineau",
    poste_fonction: "Fondatrice & CEO",
    entreprise: "Les Délices du Marché",
    secteur_activite: "E-commerce alimentaire",
    photo_url: "/images/testimonials/client2.jpg",
    note_etoiles: 5,
    citation: "Notre site e-commerce est maintenant trois fois plus rapide et les commandes ont explosé. L'investissement s'est rentabilisé en moins de deux mois grâce à l'augmentation des ventes en ligne.",
    resultat_cle: "×3 vitesse de chargement et +65% de CA"
  },
  {
    id: "testimonial-03",
    nom_complet: "Jean-Baptiste Kouassi",
    poste_fonction: "Responsable Digital",
    entreprise: "Cabinet Juridique Associés",
    secteur_activite: "Services juridiques",
    photo_url: "/images/testimonials/client3.jpg",
    note_etoiles: 5,
    citation: "La refonte de notre site a modernisé notre image et nous a permis de capter une clientèle plus jeune. Les formulaires de contact génèrent maintenant des leads qualifiés quotidiennement.",
    resultat_cle: "+120 leads qualifiés par mois"
  },
  {
    id: "testimonial-04",
    nom_complet: "Marie-Claire Dubois",
    poste_fonction: "Directrice Communication",
    entreprise: "Institut de Formation IFPRO",
    secteur_activite: "Éducation & Formation",
    photo_url: "/images/testimonials/client4.jpg",
    note_etoiles: 5,
    citation: "Leur accompagnement sur nos campagnes Facebook et Instagram a transformé notre stratégie d'acquisition. Nos inscriptions ont doublé et notre coût par lead a diminué de moitié.",
    resultat_cle: "Coût par lead réduit de 52%"
  },
  {
    id: "testimonial-05",
    nom_complet: "Omar Bensalem",
    poste_fonction: "Co-fondateur",
    entreprise: "SportConnect",
    secteur_activite: "Application mobile & Sport",
    photo_url: "/images/testimonials/client5.jpg",
    note_etoiles: 4,
    citation: "Le développement de notre application s'est fait dans les délais prévus avec une qualité irréprochable. L'équipe technique est réactive et a su proposer des solutions pertinentes à chaque étape.",
    resultat_cle: "Livraison en 12 semaines, budget respecté"
  },
  {
    id: "testimonial-06",
    nom_complet: "Nathalie Perrin",
    poste_fonction: "Gérante",
    entreprise: "Beauté & Bien-Être Paris",
    secteur_activite: "Salon de beauté & Spa",
    photo_url: "/images/testimonials/client6.jpg",
    note_etoiles: 5,
    citation: "Leur stratégie de contenu digital et la gestion de nos réseaux sociaux ont complètement changé notre visibilité. Nos rendez-vous en ligne ont triplé et notre communauté Instagram grandit chaque jour.",
    resultat_cle: "×3 réservations en ligne en 4 mois"
  }
];

export function TestimonialsSection() {
  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            className="inline-flex items-center gap-2 mb-4 px-4 py-2 bg-[#1E90FF]/10 rounded-full"
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <Star className="w-4 h-4 text-[#FFC107] fill-[#FFC107]" />
            <span className="text-sm font-medium text-[#1E90FF]">Témoignages clients</span>
          </motion.div>
          
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 text-[#333333]">
            Ils nous font confiance et en parlent
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Des résultats concrets qui témoignent de notre engagement envers votre réussite
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonialsData.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 relative overflow-hidden group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -8, scale: 1.02 }}
            >
              {/* Decorative gradient */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#1E90FF]/10 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              {/* Quote Icon */}
              <motion.div 
                className="absolute top-6 right-6 opacity-10"
                initial={{ rotate: 0 }}
                whileHover={{ rotate: 12, scale: 1.2 }}
              >
                <Quote className="w-16 h-16 text-[#1E90FF]" />
              </motion.div>

              {/* Stars */}
              <div className="flex gap-1 mb-4 relative z-10">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${
                      i < testimonial.note_etoiles
                        ? 'text-[#FFC107] fill-[#FFC107]'
                        : 'text-gray-300'
                    }`}
                  />
                ))}
              </div>

              {/* Citation */}
              <p className="text-gray-700 mb-6 leading-relaxed relative z-10 italic">
                "{testimonial.citation}"
              </p>

              {/* Result Badge */}
              <motion.div 
                className="mb-6 inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#28A745]/10 to-[#28A745]/5 rounded-lg border border-[#28A745]/20"
                whileHover={{ scale: 1.05 }}
              >
                <div className="w-2 h-2 bg-[#28A745] rounded-full animate-pulse" />
                <span className="text-sm font-semibold text-[#28A745]">
                  {testimonial.resultat_cle}
                </span>
              </motion.div>

              {/* Client Info */}
              <div className="flex items-center gap-4 pt-6 border-t border-gray-100 relative z-10">
                <motion.div 
                  className="w-14 h-14 bg-gradient-to-br from-[#1E90FF] to-[#1877F2] rounded-full flex items-center justify-center text-white font-bold text-lg shadow-md"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  {testimonial.nom_complet.split(' ').map(n => n[0]).join('')}
                </motion.div>
                <div>
                  <h4 className="font-bold text-[#333333]">{testimonial.nom_complet}</h4>
                  <p className="text-sm text-gray-600">{testimonial.poste_fonction}</p>
                  <p className="text-sm font-medium text-[#1E90FF]">{testimonial.entreprise}</p>
                  <p className="text-xs text-gray-500 mt-1">{testimonial.secteur_activite}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trust Indicators */}
        <motion.div 
          className="mt-16 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
        >
          <div className="inline-flex flex-wrap items-center justify-center gap-8 px-8 py-6 bg-white rounded-2xl shadow-md">
            <div className="flex items-center gap-2">
              <Star className="w-6 h-6 text-[#FFC107] fill-[#FFC107]" />
              <div className="text-left">
                <div className="text-2xl font-bold text-[#333333]">4.9/5</div>
                <div className="text-sm text-gray-600">Note moyenne</div>
              </div>
            </div>
            <div className="w-px h-12 bg-gray-200 hidden sm:block" />
            <div className="text-left">
              <div className="text-2xl font-bold text-[#333333]">150+</div>
              <div className="text-sm text-gray-600">Clients satisfaits</div>
            </div>
            <div className="w-px h-12 bg-gray-200 hidden sm:block" />
            <div className="text-left">
              <div className="text-2xl font-bold text-[#333333]">98%</div>
              <div className="text-sm text-gray-600">Taux de satisfaction</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
