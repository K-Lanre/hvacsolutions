import { Helmet } from 'react-helmet-async'
import SectionHeading from '../components/SectionHeading'
import Button from '../components/Button'

const articles = [
  {
    title: 'Staying Cool With Impressive Air',
    excerpt: 'Helping You With Impressive Air... According to Samsung, regular servicing of an air conditioning unit is critical for optimal performance and efficiency.',
    date: 'March 15, 2026',
    image: '/images/news1.jpg',
    category: 'Maintenance'
  },
  {
    title: 'Do my HVAC Coils really need to be cleaned',
    excerpt: 'Do I need regular HVAC coil cleaning for my cooling system? This is one of the most common questions we get. Unclean coils can strain the entire HVAC unit.',
    date: 'March 02, 2026',
    image: '/images/news2.jpg',
    category: 'Advice'
  },
  {
    title: 'Time For Your AC Unit Checkup',
    excerpt: 'Spring is the perfect time for an AC unit checkup before the intense heat of summer kicks in. Here are 5 things we look at during an inspection.',
    date: 'February 18, 2026',
    image: '/images/news3.jpg',
    category: 'Seasonal'
  },
  {
    title: 'Identifying Common Thermostat Issues',
    excerpt: 'Is your home not reaching the target temperature? The problem might not be your AC unit, but rather a faulty or improperly calibrated thermostat.',
    date: 'January 29, 2026',
    image: '/images/news4.jpg',
    category: 'Troubleshooting'
  },
  {
    title: 'How Air Duct Cleaning Improves Health',
    excerpt: 'Poor indoor air quality can aggravate allergies and asthma. Learn how professional air duct cleaning removes dust, allergens, and airborne particulates.',
    date: 'January 14, 2026',
    image: '/images/news5.jpg',
    category: 'Health'
  },
  {
    title: 'Why Choose Impressive Air over Competitors?',
    excerpt: 'With over a decade of experience and an unyielding commitment to quality work, find out why Impressive Air is Lagos’s premier choice.',
    date: 'December 05, 2025',
    image: '/images/news6.jpg',
    category: 'Company News'
  }
]

export default function News() {
  return (
    <>
      <Helmet>
        <title>Latest News & Articles | Impressive Air</title>
        <meta name="description" content="Stay up to date with the latest HVAC news, maintenance tips, and special offers from Impressive Air." />
      </Helmet>

      {/* Page Header */}
      <section className="bg-secondary py-16 lg:py-24 text-center">
         <div className="container mx-auto px-4">
            <h1 className="text-4xl lg:text-5xl font-extrabold text-white mb-4">Latest News</h1>
            <p className="text-amber-100 max-w-2xl mx-auto text-lg">Expert advice, tips, and company updates right from our technicians.</p>
         </div>
      </section>

      {/* Articles Grid */}
      <section className="py-20 bg-accent min-h-screen">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <SectionHeading subtitle="Resources">Our Blog</SectionHeading>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mt-12">
            {articles.map((article, index) => (
              <article key={index} className="bg-white rounded overflow-hidden shadow-card border border-gray-100 flex flex-col transition-transform hover:-translate-y-1 hover:shadow-lg duration-300">
                <div className="relative h-56 overflow-hidden">
                   <img src={article.image} alt={article.title} className="w-full h-full object-cover transition-transform duration-700 hover:scale-105" />
                   <div className="absolute top-4 left-4 bg-primary text-white text-xs font-bold uppercase tracking-widest px-3 py-1 rounded shadow">
                     {article.category}
                   </div>
                </div>
                <div className="p-8 flex-1 flex flex-col">
                   <span className="text-gray-400 text-sm font-medium mb-3 block">{article.date}</span>
                   <h3 className="font-bold text-xl text-secondary mb-4 leading-snug">{article.title}</h3>
                   <p className="text-gray-600 mb-6 flex-1 leading-relaxed">{article.excerpt}</p>
                   <Button variant="outline" className="w-full text-xs hover:bg-secondary hover:text-white hover:border-secondary">Read Full Article</Button>
                </div>
              </article>
            ))}
          </div>

          <div className="text-center mt-16 pt-8 border-t border-gray-200">
             <Button variant="secondary" className="px-10">Load More Articles</Button>
          </div>
        </div>
      </section>
    </>
  )
}
