import { Helmet } from 'react-helmet-async'
import SectionHeading from '../components/SectionHeading'

const team = [
  {
    name: 'Mike Thompson',
    role: 'Owner & Lead Technician',
    bio: 'With over 20 years of experience, Mike ensures every job meets the highest standards.',
    image: '/images/team1.jpg',
  },
  {
    name: 'Linda Garcia',
    role: 'Service Manager',
    bio: 'Linda coordinates our team and makes sure every customer is happy.',
    image: '/images/team2.jpg',
  },
  {
    name: 'David Chen',
    role: 'Senior HVAC Tech',
    bio: 'Certified in all major brands, David loves solving complex heating and cooling puzzles.',
    image: '/images/team3.jpg',
  },
]

export default function About() {
  return (
    <>
      <Helmet>
        <title>About Impressive Air</title>
        <meta name="description" content="Learn about Impressive Air's history, our team of certified technicians, and our commitment to quality service." />
      </Helmet>

      {/* Page Header */}
      <section className="bg-secondary py-16 lg:py-24 text-center">
         <div className="container mx-auto px-4">
            <h1 className="text-4xl lg:text-5xl font-extrabold text-white mb-4">About Us</h1>
            <p className="text-amber-100 max-w-2xl mx-auto text-lg">Your trusted partner in comfort, keeping Lagos cool and happy.</p>
         </div>
      </section>

      {/* Story */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <SectionHeading subtitle="Our Story">Driven By Excellence</SectionHeading>
            <div className="prose prose-lg text-gray-600 mx-auto mt-8">
               <p className="mb-6">
                 Impressive Air AC was established with an unyielding pledge of providing impeccable service to all of our clients. We believe one size doesn't fit all which is why we offer tailored services well-suited for every customer's needs.
               </p>
               <p className="mb-6">
                 This is the paramount reason why we have managed to be among the pioneers of a/c maintenance and repair companies in Lagos for years. And since we have become one of the top choices of customers, we are more determined to keep our customers' expectations intact and strive to provide unsurpassed service.
               </p>
               <p>
                 Every technician on our team is licensed, insured, and undergoes continuous education to stay current with the latest technology and best practices. We're here to help you make informed decisions about your home's comfort, whether it's a simple repair or a complete system replacement.
               </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-accent">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading subtitle="Meet the Team">The Faces Behind Your Comfort</SectionHeading>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            {team.map((member, index) => (
              <div key={index} className="bg-white rounded overflow-hidden shadow-card border border-gray-100 text-center">
                <img src={member.image} alt={member.name} className="w-full h-80 object-cover object-top" />
                <div className="p-8">
                  <h3 className="text-xl font-bold text-secondary mb-1">{member.name}</h3>
                  <p className="text-primary font-bold text-sm tracking-widest uppercase mb-4">{member.role}</p>
                  <p className="text-gray-600 text-sm leading-relaxed">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-primary text-center">
          <div className="container px-4 text-white">
              <h2 className="text-3xl font-extrabold mb-6">Ready to work with the best?</h2>
              <a href="/contact" className="inline-flex items-center justify-center px-8 py-4 bg-white text-secondary font-bold uppercase rounded hover:bg-gray-100 transition-colors shadow">Join Our Family of Happy Customers</a>
          </div>
      </section>
    </>
  )
}
