import { Helmet } from 'react-helmet-async'
import SectionHeading from '../components/SectionHeading'
import ContactForm from '../components/ContactForm'
import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaClock } from 'react-icons/fa'

export default function Contact() {
  return (
    <>
      <Helmet>
        <title>Contact Impressive Air</title>
        <meta name="description" content="Get in touch with Impressive Air for a fast response. Call, email, or visit our office." />
      </Helmet>

      {/* Page Header */}
      <section className="bg-secondary py-16 lg:py-24 text-center">
         <div className="container mx-auto px-4">
            <h1 className="text-4xl lg:text-5xl font-extrabold text-white mb-4">Contact Us</h1>
            <p className="text-amber-100 max-w-2xl mx-auto text-lg">We are available 24/7 for emergency services. Reach out today.</p>
         </div>
      </section>

      <section className="py-20 bg-accent">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded shadow-card overflow-hidden">
             <div className="grid grid-cols-1 lg:grid-cols-2">
               
               {/* Contact Form Side */}
               <div className="p-10 lg:p-16">
                 <h2 className="text-3xl font-bold text-secondary mb-2">Send us a message</h2>
                 <p className="text-gray-500 mb-8">Fill out the form below and our team will get back to you within 24 hours.</p>
                 <ContactForm />
               </div>

               {/* Info Side */}
               <div className="bg-amber-50/50 p-10 lg:p-16 border-l border-amber-100">
                 <h2 className="text-3xl font-bold text-secondary mb-2">Contact Details</h2>
                 <p className="text-gray-500 mb-10">Whether you need emergency repairs or a routine check-up, our team is ready to assist.</p>
                 
                 <div className="space-y-8">
                   <div className="flex items-start">
                     <div className="w-12 h-12 bg-white rounded-full shadow flex items-center justify-center text-primary shrink-0">
                        <FaMapMarkerAlt className="h-5 w-5" />
                     </div>
                     <div className="ml-6">
                       <p className="text-sm font-bold uppercase tracking-wider text-secondary mb-1">Our Location</p>
                       <p className="text-gray-600">123 Allen Avenue, Ikeja, Lagos</p>
                     </div>
                   </div>

                   <div className="flex items-start">
                     <div className="w-12 h-12 bg-white rounded-full shadow flex items-center justify-center text-primary shrink-0">
                        <FaPhone className="h-5 w-5" />
                     </div>
                     <div className="ml-6">
                       <p className="text-sm font-bold uppercase tracking-wider text-secondary mb-1">Call Us</p>
                       <p className="text-gray-600"><a href="tel:+2348123456789" className="hover:text-primary">+234 812 345 6789</a></p>
                       <p className="text-xs text-gray-400 mt-1">24/7 emergency service available</p>
                     </div>
                   </div>

                   <div className="flex items-start">
                     <div className="w-12 h-12 bg-white rounded-full shadow flex items-center justify-center text-primary shrink-0">
                        <FaEnvelope className="h-5 w-5" />
                     </div>
                     <div className="ml-6">
                       <p className="text-sm font-bold uppercase tracking-wider text-secondary mb-1">Email Us</p>
                       <p className="text-gray-600"><a href="mailto:info@impressiveair.com" className="hover:text-primary">info@impressiveair.com</a></p>
                     </div>
                   </div>

                   <div className="flex items-start">
                     <div className="w-12 h-12 bg-white rounded-full shadow flex items-center justify-center text-primary shrink-0">
                        <FaClock className="h-5 w-5" />
                     </div>
                     <div className="ml-6">
                       <p className="text-sm font-bold uppercase tracking-wider text-secondary mb-1">Working Hours</p>
                       <p className="text-gray-600">Mon-Sat: 9AM - 5PM<br />Sunday: Closed (Emergency only)</p>
                     </div>
                   </div>
                 </div>

               </div>
               
             </div>
          </div>
        </div>
      </section>
    </>
  )
}
