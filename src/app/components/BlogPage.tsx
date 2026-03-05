import { useState } from 'react';
import { Calendar, Clock, ArrowRight, Search, TrendingUp } from 'lucide-react';

export function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState('Tous');
  const [searchTerm, setSearchTerm] = useState('');

  const categories = [
    'Tous',
    'Développement Web',
    'Marketing Digital',
    'SEO',
    'Design',
    'Réseaux Sociaux'
  ];

  const articles = [
    {
      id: 1,
      title: "10 tendances du web design pour 2024",
      excerpt: "Découvrez les tendances qui vont marquer le design web cette année : minimalisme, dark mode, animations fluides...",
      category: "Design",
      date: "15 Décembre 2024",
      readTime: "5 min",
      image: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=800&h=500&fit=crop",
      author: "Sophie Bernard",
      featured: true
    },
    {
      id: 2,
      title: "Comment optimiser votre SEO en 2024",
      excerpt: "Les meilleures pratiques pour améliorer votre référencement naturel et atteindre les premières positions sur Google.",
      category: "SEO",
      date: "12 Décembre 2024",
      readTime: "7 min",
      image: "https://images.unsplash.com/photo-1562577309-2592ab84b1bc?w=800&h=500&fit=crop",
      author: "Thomas Martin",
      featured: true
    },
    {
      id: 3,
      title: "React vs Vue.js : Quel framework choisir ?",
      excerpt: "Comparaison approfondie des deux frameworks JavaScript les plus populaires pour vous aider à faire le bon choix.",
      category: "Développement Web",
      date: "10 Décembre 2024",
      readTime: "10 min",
      image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=500&fit=crop",
      author: "Lucas Petit",
      featured: false
    },
    {
      id: 4,
      title: "Stratégies social media pour 2024",
      excerpt: "Les stratégies gagnantes pour développer votre présence sur les réseaux sociaux et engager votre audience.",
      category: "Réseaux Sociaux",
      date: "8 Décembre 2024",
      readTime: "6 min",
      image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&h=500&fit=crop",
      author: "Sophie Bernard",
      featured: false
    },
    {
      id: 5,
      title: "L'importance du mobile-first en 2024",
      excerpt: "Pourquoi votre site web doit absolument être optimisé pour mobile et comment y parvenir efficacement.",
      category: "Développement Web",
      date: "5 Décembre 2024",
      readTime: "5 min",
      image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=500&fit=crop",
      author: "Lucas Petit",
      featured: false
    },
    {
      id: 6,
      title: "Email marketing : Les clés du succès",
      excerpt: "Comment créer des campagnes d'email marketing performantes qui génèrent des conversions.",
      category: "Marketing Digital",
      date: "2 Décembre 2024",
      readTime: "8 min",
      image: "https://images.unsplash.com/photo-1596526131083-e8c633c948d2?w=800&h=500&fit=crop",
      author: "Marie Dubois",
      featured: false
    },
    {
      id: 7,
      title: "UX Design : Créer des expériences mémorables",
      excerpt: "Les principes fondamentaux du design UX pour créer des interfaces intuitives et agréables.",
      category: "Design",
      date: "28 Novembre 2024",
      readTime: "7 min",
      image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=500&fit=crop",
      author: "Sophie Bernard",
      featured: false
    },
    {
      id: 8,
      title: "Google Ads : Maximiser votre ROI",
      excerpt: "Techniques avancées pour optimiser vos campagnes Google Ads et améliorer votre retour sur investissement.",
      category: "Marketing Digital",
      date: "25 Novembre 2024",
      readTime: "9 min",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=500&fit=crop",
      author: "Thomas Martin",
      featured: false
    },
    {
      id: 9,
      title: "Les erreurs SEO à éviter absolument",
      excerpt: "Découvrez les erreurs courantes qui pénalisent votre référencement et comment les corriger rapidement.",
      category: "SEO",
      date: "22 Novembre 2024",
      readTime: "6 min",
      image: "https://images.unsplash.com/photo-1571721795195-a2ca2d3370a9?w=800&h=500&fit=crop",
      author: "Thomas Martin",
      featured: false
    }
  ];

  const filteredArticles = articles.filter(article => {
    const matchesCategory = selectedCategory === 'Tous' || article.category === selectedCategory;
    const matchesSearch = article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         article.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const featuredArticles = articles.filter(article => article.featured);

  return (
    <section id="blog" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#1E90FF]/10 rounded-full mb-4">
            <TrendingUp className="w-5 h-5 text-[#1E90FF]" />
            <span className="text-[#1E90FF]">Blog & Actualités</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-[#333333] mb-6">
            Nos Derniers Articles
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Conseils, tutoriels et actualités du monde digital
          </p>
        </div>

        {/* Search & Filters */}
        <div className="mb-12">
          <div className="flex flex-col md:flex-row gap-4 mb-8">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Rechercher un article..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-lg border-2 border-gray-200 focus:border-[#1E90FF] outline-none transition-colors duration-200"
              />
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full transition-all duration-200 ${
                  selectedCategory === category
                    ? 'bg-[#1E90FF] text-white shadow-lg'
                    : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Featured Articles */}
        {selectedCategory === 'Tous' && searchTerm === '' && (
          <div className="mb-16">
            <h3 className="text-2xl font-bold text-[#333333] mb-8">Articles à la une</h3>
            <div className="grid md:grid-cols-2 gap-8">
              {featuredArticles.map((article) => (
                <div
                  key={article.id}
                  className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer"
                >
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="px-4 py-2 bg-[#1E90FF] text-white rounded-full text-sm">
                        {article.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-8">
                    <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        {article.date}
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4" />
                        {article.readTime}
                      </div>
                    </div>
                    <h3 className="text-2xl font-bold text-[#333333] mb-3 group-hover:text-[#1E90FF] transition-colors duration-200">
                      {article.title}
                    </h3>
                    <p className="text-gray-600 mb-4">{article.excerpt}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-500">Par {article.author}</span>
                      <button className="text-[#1E90FF] flex items-center gap-2 group-hover:gap-3 transition-all duration-200">
                        Lire plus
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* All Articles */}
        <div>
          {selectedCategory !== 'Tous' || searchTerm !== '' ? (
            <h3 className="text-2xl font-bold text-[#333333] mb-8">
              {filteredArticles.length} article{filteredArticles.length > 1 ? 's' : ''} trouvé{filteredArticles.length > 1 ? 's' : ''}
            </h3>
          ) : (
            <h3 className="text-2xl font-bold text-[#333333] mb-8">Tous les articles</h3>
          )}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredArticles.map((article) => (
              <div
                key={article.id}
                className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 cursor-pointer"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-[#1E90FF] text-white rounded-full text-sm">
                      {article.category}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {article.date}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {article.readTime}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-[#333333] mb-2 group-hover:text-[#1E90FF] transition-colors duration-200">
                    {article.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4">{article.excerpt}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">{article.author}</span>
                    <button className="text-[#1E90FF] flex items-center gap-1 text-sm group-hover:gap-2 transition-all duration-200">
                      Lire
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {filteredArticles.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">Aucun article ne correspond à votre recherche.</p>
            </div>
          )}
        </div>

        {/* Services CTA */}
        <div className="mt-16 bg-white rounded-3xl p-12 text-center shadow-lg">
          <h3 className="text-3xl font-bold text-[#333333] mb-4">
            Besoin d'accompagnement pour votre projet digital ?
          </h3>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Notre équipe d'experts est là pour vous conseiller et vous accompagner dans tous vos besoins digitaux
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-[#1E90FF] hover:bg-[#1877F2] text-white px-8 py-3 rounded-lg transition-colors duration-200 inline-flex items-center justify-center gap-2"
            >
              Voir nos services
              <ArrowRight className="w-5 h-5" />
            </button>
            <button 
              onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-[#28A745] hover:bg-[#218838] text-white px-8 py-3 rounded-lg transition-colors duration-200"
            >
              Demander un devis gratuit
            </button>
          </div>
        </div>

        {/* Newsletter CTA */}
        <div className="mt-8 bg-gradient-to-br from-[#1E90FF] to-[#1877F2] rounded-3xl p-12 text-white text-center">
          <h3 className="text-3xl font-bold mb-4">
            Restez informé de nos dernières actualités
          </h3>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Inscrivez-vous à notre newsletter pour recevoir nos articles et conseils directement dans votre boîte mail
          </p>
          <div className="max-w-md mx-auto flex gap-4">
            <input
              type="email"
              placeholder="Votre adresse email"
              className="flex-1 px-6 py-3 rounded-lg text-gray-900 outline-none"
            />
            <button className="bg-[#28A745] hover:bg-[#218838] text-white px-8 py-3 rounded-lg transition-colors duration-200 whitespace-nowrap">
              S'inscrire
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
