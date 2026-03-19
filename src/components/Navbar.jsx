import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  Bars3Icon,
  XMarkIcon,
  ClockIcon,
  PhoneIcon,
} from "@heroicons/react/24/outline";

const navigation = [
  { name: "Home", to: "/" },
  { name: "About Us", to: "/about" },
  { name: "Services", to: "/services" },
  { name: "Contact", to: "/contact" },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="bg-surface relative z-50 shadow-sm">
      {/* Top Bar */}
      <div className="container mx-auto px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <span className="text-3xl font-extrabold text-secondary tracking-tighter italic">
              Impressive <span className="text-primary">Air</span>
            </span>
          </Link>

          {/* Contact Info (Desktop) */}
          <div className="hidden lg:flex items-center space-x-8">
            <div className="flex items-center space-x-3">
              <ClockIcon className="h-8 w-8 text-secondary" />
              <div className="text-sm">
                <p className="text-gray-500 font-medium">Mon-Sat 9AM - 5PM</p>
                <p className="font-bold text-secondary">9AM - 5PM</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <PhoneIcon className="h-8 w-8 text-secondary" />
              <div className="text-sm">
                <p className="text-gray-500 font-medium">
                  Available For Services
                </p>
                <p className="font-bold text-secondary">+234 812 345 6789</p>
              </div>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <button
              type="button"
              className="inline-flex items-center justify-center p-2 rounded-md text-secondary hover:bg-gray-100"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <span className="sr-only">Open main menu</span>
              {mobileMenuOpen ? (
                <XMarkIcon className="block h-6 w-6" aria-hidden="true" />
              ) : (
                <Bars3Icon className="block h-6 w-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      <div className="bg-secondary hidden lg:block">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14">
            {/* Links */}
            <nav className="flex space-x-8">
              {navigation.map((item) => (
                <NavLink
                  key={item.name}
                  to={item.to}
                  className={({ isActive }) =>
                    `text-sm font-medium transition-colors hover:text-white ${
                      isActive
                        ? "text-white border-b-2 border-primary"
                        : "text-gray-300"
                    }`
                  }
                >
                  {item.name}
                </NavLink>
              ))}
            </nav>

            {/* License & CTA */}
            <div className="flex items-center space-x-6">
              <Link
                to="/contact"
                className="inline-flex items-center px-6 py-2 border border-transparent text-sm font-bold uppercase rounded-md text-white bg-primary hover:bg-primaryHover transition-colors shadow-sm"
              >
                Request Appointment
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-secondary border-t border-secondaryHover">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 text-center">
            {navigation.map((item) => (
              <NavLink
                key={item.name}
                to={item.to}
                className={({ isActive }) =>
                  `px-4 py-3 rounded-md text-base font-medium ${
                    isActive
                      ? "bg-secondaryHover text-white"
                      : "text-amber-100 hover:bg-secondaryHover hover:text-white"
                  }`
                }
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.name}
              </NavLink>
            ))}
            <div className="pt-4 border-t border-secondaryHover mt-2">
              <p className="text-white text-sm mb-3">RC NUMBER: 1234567</p>
              <Link
                to="/contact"
                className="block w-full text-center px-4 py-3 border border-transparent text-base font-bold uppercase rounded-md text-white bg-primary hover:bg-primaryHover"
                onClick={() => setMobileMenuOpen(false)}
              >
                Request Appointment
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
