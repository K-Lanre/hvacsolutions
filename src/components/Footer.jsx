import { Link } from 'react-router-dom'
import { FaFacebookF, FaTwitter, FaGoogle, FaInstagram } from 'react-icons/fa'
import { MdPhone, MdEmail, MdLocationOn } from 'react-icons/md'

export default function Footer() {
  return (
    <footer className="bg-secondary relative mt-20 text-white">
      {/* Wave shape divider */}
      <div className="wave-divider">
        <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V0C73.43,26.47,159.94,40.15,221.39,56.44Z" className="shape-fill"></path>
        </svg>
      </div>

      <div className="container mx-auto px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Logo and About */}
          <div>
            <Link to="/" className="flex items-center space-x-2 mb-6">
              <span className="text-3xl font-extrabold text-white tracking-tighter italic">Impressive <span className="text-primary">Air</span></span>
            </Link>
            <p className="text-sm text-amber-100 leading-relaxed mb-6">
              Impressive Air services Lagos, Nigeria for air conditioning installs, repairs, service and maintenance. Contact us today for questions concerning your service or schedule an appointment online for a technician to visit your home or business.
            </p>
            <Link
              to="/contact"
              className="inline-block px-6 py-2 border border-transparent text-sm font-bold uppercase rounded bg-primary hover:bg-primaryHover text-white transition-colors"
            >
              Request Appointment
            </Link>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="text-lg font-bold uppercase mb-6 border-b border-amber-700 pb-2 inline-block">Company</h3>
            <ul className="space-y-3">
              {['About Us', 'Our Services', 'Contact', 'Latest News'].map((item) => (
                <li key={item}>
                  <Link
                    to={item === 'About Us' ? '/about' : item === 'Our Services' ? '/services' : item === 'Contact' ? '/contact' : item === 'Latest News' ? '/news' : '#'}
                    className="text-sm text-amber-100 hover:text-white flex items-center before:content-['>'] before:mr-2 before:text-primary"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div>
            <h3 className="text-lg font-bold uppercase mb-6 border-b border-amber-700 pb-2 inline-block">Services</h3>
            <ul className="space-y-3">
              {['AC Sales & Installation', 'AC Repair & Service', 'Commercial Refrigeration', 'AC Regular Maintenance', 'Air Duct Cleaning'].map((item) => (
                <li key={item}>
                  <Link
                    to="/services"
                    className="text-sm text-amber-100 hover:text-white flex items-center before:content-['>'] before:mr-2 before:text-primary"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold uppercase mb-6 border-b border-amber-700 pb-2 inline-block">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start text-sm text-amber-100">
                <MdPhone className="h-5 w-5 mr-3 text-primary mt-0.5" />
                <a href="tel:+2348123456789" className="hover:text-white">+234 812 345 6789</a>
              </li>
              <li className="flex items-start text-sm text-amber-100">
                <MdEmail className="h-5 w-5 mr-3 text-primary mt-0.5" />
                <a href="mailto:info@impressiveair.com" className="hover:text-white">info@impressiveair.com</a>
              </li>
              <li className="flex items-start text-sm text-amber-100">
                <MdLocationOn className="h-5 w-5 mr-3 text-primary mt-0.5" />
                <span>123 Allen Avenue, Ikeja, Lagos</span>
              </li>
            </ul>
            <div className="mt-8 flex space-x-3">
              <a href="#" className="w-8 h-8 rounded-full bg-primary flex items-center justify-center hover:bg-white hover:text-primary transition-colors">
                <FaFacebookF size={14} />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-primary flex items-center justify-center hover:bg-white hover:text-primary transition-colors">
                <FaTwitter size={14} />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-primary flex items-center justify-center hover:bg-white hover:text-primary transition-colors">
                <FaGoogle size={14} />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-primary flex items-center justify-center hover:bg-white hover:text-primary transition-colors">
                <FaInstagram size={14} />
              </a>
            </div>
          </div>
        </div>
      </div>
      
      {/* Copyright Bar */}
      <div className="border-t border-secondaryHover bg-secondaryHover/50">
        <div className="container mx-auto px-4 py-4 text-xs text-amber-200">
          <p>© {new Date().getFullYear()} All rights reserved. Design by Impressive</p>
        </div>
      </div>
    </footer>
  )
}
