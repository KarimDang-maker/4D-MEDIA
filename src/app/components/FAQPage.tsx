import { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

export function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "Quels types de projets réalisez-vous ?",
      answer: "Nous réalisons tous types de projets digitaux : sites web (vitrine, e-commerce, corporate), applications mobiles iOS et Android, applications web, campagnes marketing digital, stratégies SEO, gestion de réseaux sociaux, et bien plus encore. Chaque projet est adapté à vos besoins spécifiques."
    },
    {
      question: "Quel est le délai moyen pour réaliser un site web ?",
      answer: "Le délai varie selon la complexité du projet. Un site vitrine simple peut être livré en 3-4 semaines, tandis qu'un site e-commerce ou une application web complexe peut prendre 2-4 mois. Nous établissons un planning détaillé dès le début du projet pour respecter vos échéances."
    },
    {
      question: "Proposez-vous des solutions de maintenance ?",
      answer: "Oui, nous proposons des contrats de maintenance adaptés à vos besoins : mises à jour de sécurité, ajout de fonctionnalités, support technique, sauvegardes régulières, monitoring de performance. Nous restons votre partenaire après le lancement du projet."
    },
    {
      question: "Comment se déroule la collaboration ?",
      answer: "Notre processus commence par une phase de découverte pour comprendre vos besoins. Nous élaborons ensuite une stratégie et un devis détaillés. Une fois validés, nous passons à la création avec des points réguliers pour vous tenir informé. Vous êtes impliqué à chaque étape importante."
    },
    {
      question: "Quels sont vos tarifs ?",
      answer: "Nos tarifs varient selon la complexité et l'envergure du projet. Nous proposons des devis personnalisés après avoir analysé vos besoins. Contactez-nous pour un devis gratuit et sans engagement. Nous avons des solutions adaptées à tous les budgets."
    },
    {
      question: "Travaillez-vous avec des clients internationaux ?",
      answer: "Oui, nous travaillons avec des clients partout dans le monde. Notre équipe est habituée à collaborer à distance grâce à des outils modernes de communication et de gestion de projet. Nous sommes flexibles sur les fuseaux horaires."
    },
    {
      question: "Proposez-vous des formations ?",
      answer: "Oui, nous proposons des formations pour vous permettre de gérer votre site web ou vos outils digitaux en autonomie. Ces formations sont incluses dans nos projets et adaptées à votre niveau technique."
    },
    {
      question: "Comment garantissez-vous la qualité de vos projets ?",
      answer: "Nous suivons des méthodologies éprouvées, effectuons des tests rigoureux à chaque étape, et vous impliquons dans le processus de validation. Notre taux de satisfaction client de 98% témoigne de notre engagement qualité."
    },
    {
      question: "Puis-je voir des exemples de vos réalisations ?",
      answer: "Bien sûr ! Nous avons un portfolio de plus de 150 projets réalisés. Contactez-nous et nous vous présenterons des cas clients similaires à votre secteur d'activité."
    },
    {
      question: "Que se passe-t-il après le lancement du projet ?",
      answer: "Après le lancement, nous restons disponibles pour le support technique. Nous proposons également des services d'optimisation continue, de marketing digital, et de maintenance pour faire évoluer votre projet selon vos besoins."
    }
  ];

  const categories = [
    { name: "Tous", count: faqs.length },
    { name: "Projets", count: 4 },
    { name: "Tarifs", count: 2 },
    { name: "Support", count: 4 }
  ];

  return (
    <section id="faq" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#1E90FF]/10 rounded-full mb-4">
            <HelpCircle className="w-5 h-5 text-[#1E90FF]" />
            <span className="text-[#1E90FF]">Questions fréquentes</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-[#333333] mb-6">
            Foire Aux Questions
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Trouvez rapidement les réponses aux questions les plus fréquentes
          </p>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category, index) => (
            <button
              key={index}
              className={`px-6 py-2 rounded-full transition-all duration-200 ${
                index === 0
                  ? 'bg-[#1E90FF] text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {category.name} ({category.count})
            </button>
          ))}
        </div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white border-2 border-gray-100 rounded-xl overflow-hidden hover:border-[#1E90FF] transition-all duration-200"
            >
              <button
                className="w-full px-8 py-6 text-left flex items-center justify-between gap-4"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className="font-bold text-[#333333] pr-8">{faq.question}</span>
                <ChevronDown
                  className={`w-6 h-6 text-[#1E90FF] flex-shrink-0 transition-transform duration-300 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? 'max-h-96' : 'max-h-0'
                }`}
              >
                <div className="px-8 pb-6 text-gray-600 leading-relaxed">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 bg-gradient-to-br from-[#1E90FF] to-[#1877F2] rounded-3xl p-12 text-white text-center">
          <h3 className="text-3xl font-bold mb-4">
            Vous n'avez pas trouvé votre réponse ?
          </h3>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Notre équipe est là pour répondre à toutes vos questions. Contactez-nous dès maintenant !
          </p>
          <button 
            onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-[#28A745] hover:bg-[#218838] text-white px-10 py-4 rounded-lg transition-colors duration-200 shadow-lg hover:shadow-xl"
          >
            Nous contacter
          </button>
        </div>
      </div>
    </section>
  );
}
