import { Helmet } from 'react-helmet-async'
import SectionHeading from '../components/SectionHeading'
import ServiceCard from '../components/ServiceCard'
import { FaWrench, FaSnowflake, FaFire, FaWind, FaThermometerHalf, FaShieldAlt } from 'react-icons/fa'

const allServices = [
  {
    icon: <FaWrench size={40} />,
    title: 'AC Repair & Maintenance',
    description: 'Expert diagnosis and repair for all air conditioning systems.',
    details: 'We handle everything from minor tune-ups to major component replacements. 24/7 emergency service available.',
  },
  {
    icon: <FaSnowflake size={40} />,
    title: 'New Installation',
    description: 'Energy-efficient systems installed by certified professionals.',
    details: 'We help you choose the right size and model, then install it correctly for maximum efficiency and longevity.',
  },
  {
    icon: <FaFire size={40} />,
    title: 'Heating Services',
    description: 'Furnaces, heat pumps, boilers – we keep you warm.',
    details: 'Annual maintenance, repair, and replacement. Safety inspections included.',
  },
  {
    icon: <FaWind size={40} />,
    title: 'Duct Cleaning & Sealing',
    description: 'Improve indoor air quality and system efficiency.',
    details: 'Remove dust, mold, and debris. Seal leaks to prevent energy loss.',
  },
  {
    icon: <FaThermometerHalf size={40} />,
    title: 'Thermostat Installation',
    description: 'Smart thermostats for better control and savings.',
    details: 'We install and set up programmable and Wi-Fi thermostats. Compatible with all major brands.',
  },
  {
    icon: <FaShieldAlt size={40} />,
    title: 'Indoor Air Quality',
    description: 'Air purifiers, humidifiers, and ventilators.',
    details: 'Breathe easier with our IAQ solutions. Reduce allergens and maintain optimal humidity.',
  },
]

export default function Services() {
  return (
    <>
      <Helmet>
        <title>Our HVAC Services | Impressive Air</title>
        <meta name="description" content="Explore our full range of HVAC services including AC repair, heating, installation, duct cleaning, and indoor air quality solutions." />
      </Helmet>

      {/* Page Header */}
      <section className="bg-secondary py-16 lg:py-24 text-center">
         <div className="container mx-auto px-4">
            <h1 className="text-4xl lg:text-5xl font-extrabold text-white mb-4">Our Services</h1>
            <p className="text-amber-100 max-w-2xl mx-auto text-lg">Comprehensive HVAC solutions tailored for your home and business.</p>
         </div>
      </section>

      <section className="py-20 bg-accent">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading subtitle="Expert Solutions">All HVAC Services</SectionHeading>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {allServices.map((service, index) => (
              <ServiceCard key={index} {...service} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-white text-center">
         <div className="container mx-auto px-4 max-w-3xl border-t border-gray-100 pt-16">
            <h2 className="text-3xl font-bold text-secondary mb-6">Need a custom solution?</h2>
            <p className="text-gray-600 mb-8">Contact our experts today and we will provide you with a free estimate based on your specific requirements.</p>
            <a href="/contact" className="inline-flex items-center justify-center px-8 py-4 border text-sm font-bold uppercase rounded text-white bg-primary hover:bg-primaryHover transition-colors shadow-md hover:shadow-lg">
                Get a Free Estimate
            </a>
         </div>
      </section>
    </>
  )
}
