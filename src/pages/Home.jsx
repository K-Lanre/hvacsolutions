import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Link } from "react-router-dom";
import SectionHeading from "../components/SectionHeading";
import ServiceCard from "../components/ServiceCard";
import Button from "../components/Button";
import TestimonialCarousel from "../components/TestimonialCarousel";
import { FaSnowflake, FaWrench, FaFan } from "react-icons/fa";
import { MdSettingsSuggest } from "react-icons/md";

const services = [
  {
    icon: <FaFan size={40} />,
    title: "Air Conditioning Sales & Installation",
    description:
      "We at Impressive Air offer hassle-free air conditioner sales and installation services throughout Lagos.",
  },
  {
    icon: <FaWrench size={40} />,
    title: "A/C Repair, Service & Maintenance",
    description:
      "We provide an unparalleled air conditioning repair services and regular maintenance plans that keeps your unit running solid.",
  },
  {
    icon: <FaSnowflake size={40} />,
    title: "Commercial Refrigeration",
    description:
      "To help businesses that need walk-in coolers running all the time, we offer installation and repairing services.",
  },
  {
    icon: <MdSettingsSuggest size={40} />,
    title: "Home / Office Air Duct Cleaning",
    description:
      "At Impressive Air, we use cutting edge mini-brush technology to clean air ducts and keep your home fresh.",
  },
];

const FadeInWhenVisible = ({ children, delay = 0 }) => {
  const [ref, inView] = useInView({ triggerOnce: true, rootMargin: "-50px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay }}
    >
      {children}
    </motion.div>
  );
};

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-secondary overflow-hidden py-32 lg:py-48">
        <div className="absolute inset-0">
          <img
            src="/hvac.jfif"
            alt="Commercial AC Units"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-secondary/80 mix-blend-multiply"></div>
        </div>

        <div className="container relative mx-auto px-4 sm:px-6 lg:px-8 z-10">
          <div className="max-w-4xl text-white">
            <h2 className="text-sm md:text-base font-bold uppercase tracking-wider mb-4 border-l-4 border-primary pl-3">
              Professional Air Conditioning Services At Competitive Prices
            </h2>
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-extrabold tracking-tight mb-6 leading-tight">
              SALES • INSTALLATION • SERVICE
            </h1>
            <p className="text-lg md:text-xl text-amber-100 max-w-2xl mb-10 leading-relaxed font-light">
              Impressive Air services Lagos, Nigeria for air conditioning
              installs, repairs, service and maintenance. We are available now
              for assistance.
            </p>
            <Button as={Link} to="/contact" variant="primary">
              Book Appointment
            </Button>
          </div>
        </div>
      </section>

      {/* Floating Info Boxes */}
      <section className="relative z-20 -mt-16 mb-16 px-4">
        <div className="container mx-auto max-w-5xl">
          <div className="bg-white rounded shadow-card overflow-hidden grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-gray-100">
            <div className="p-8 flex items-center space-x-4 hover:bg-gray-50 transition-colors cursor-default">
              <div className="text-secondary opacity-80">
                <svg
                  className="w-12 h-12"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.5"
                    d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                  ></path>
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.5"
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                  ></path>
                </svg>
              </div>
              <h3 className="font-bold text-sm tracking-widest text-secondary uppercase">
                Over 18+ Years
                <br />
                Experience
              </h3>
            </div>
            <div className="p-8 flex items-center space-x-4 hover:bg-gray-50 transition-colors cursor-default">
              <div className="text-secondary opacity-80">
                <svg
                  className="w-12 h-12"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.5"
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  ></path>
                </svg>
              </div>
              <h3 className="font-bold text-sm tracking-widest text-secondary uppercase">
                24 Hours
                <br />
                Emergency Service
              </h3>
            </div>
            <div className="p-8 flex items-center space-x-4 hover:bg-gray-50 transition-colors cursor-default">
              <div className="text-secondary opacity-80">
                <svg
                  className="w-12 h-12"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.5"
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.95 11.95 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                  ></path>
                </svg>
              </div>
              <h3 className="font-bold text-sm tracking-widest text-secondary uppercase">
                Quality & Skilled
                <br />
                Work
              </h3>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Services */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading subtitle="Impressive Air">
            Featured Services
          </SectionHeading>
          <div className="text-center max-w-3xl mx-auto mb-12 text-gray-600">
            <p>
              We offer a range of residential and commercial services for A/C
              installation, A/C Maintenance and A/C repairing of air
              conditioners, walk-in coolers and air ducts. Our main field lies
              in the following:
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <FadeInWhenVisible key={index} delay={index * 0.1}>
                <ServiceCard {...service} />
              </FadeInWhenVisible>
            ))}
          </div>
          <div className="text-center mt-12">
            <Button as={Link} to="/services" variant="primary">
              View All Services
            </Button>
          </div>
        </div>
      </section>

      {/* Logos Strip */}
      <section className="bg-secondary py-10 border-t-4 border-primary">
        <div className="container mx-auto px-4 overflow-hidden flex justify-center items-center space-x-12 flex-wrap opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
          <span className="text-white font-bold text-2xl tracking-widest mb-4">
            LENNOX
          </span>
          <span className="text-white font-bold text-2xl tracking-widest mb-4">
            Goodman
          </span>
          <span className="text-white font-bold text-2xl tracking-widest mb-4">
            Carrier
          </span>
          <span className="text-white font-bold text-2xl tracking-widest mb-4">
            BOSCH
          </span>
          <span className="text-white font-bold text-2xl tracking-widest mb-4">
            TRANE
          </span>
          <span className="text-white font-bold text-2xl tracking-widest mb-4">
            RUUD
          </span>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-accent overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2">
              <SectionHeading subtitle="About Us" centered={false}>
                Unparalleled Workmanship at the Best Prices
              </SectionHeading>
              <div className="text-gray-600 space-y-6 mb-8 text-base leading-relaxed">
                <p>
                  Impressive Air AC was established with an unyielding pledge of
                  providing impeccable service to all of our clients. We believe
                  one size doesn't fit all which is why we offer tailored
                  services well-suited for every customer's needs.
                </p>
                <p>
                  This is the paramount reason why we have managed to be among
                  the pioneers of a/c maintenance and repair companies in Lagos
                  for years. And since we have become one of the top choices of
                  customers, we are more determined to keep our customers'
                  expectations intact and strive to provide unsurpassed service.
                </p>
              </div>
              <Button as={Link} to="/about" variant="primary">
                About Us
              </Button>
            </div>
            <div className="lg:w-1/2 relative">
              <FadeInWhenVisible>
                <div className="relative">
                  {/* Circle background decorative */}
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-white rounded-full opacity-60 z-0"></div>
                  <img
                    src="/technician.jfif"
                    alt="Smiling Technician"
                    className="relative z-10 rounded-full w-[400px] h-[400px] object-cover mx-auto border-8 border-white shadow-2xl"
                    style={{ objectPosition: "top" }}
                  />
                </div>
              </FadeInWhenVisible>
            </div>
          </div>
        </div>
      </section>

      {/* Curved CTA Section */}
      <section className="relative py-24 bg-secondary text-center text-white overflow-hidden">
        <div className="wave-divider transform rotate-180 -scale-x-100">
          <svg
            data-name="Layer 1"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 1200 120"
            preserveAspectRatio="none"
          >
            <path
              d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V0C73.43,26.47,159.94,40.15,221.39,56.44Z"
              className="shape-fill"
              fill="#f4f7f6"
            ></path>
          </svg>
        </div>
        <div className="wave-divider-top">
          <svg
            data-name="Layer 1"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 1200 120"
            preserveAspectRatio="none"
          >
            <path
              d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V0C73.43,26.47,159.94,40.15,221.39,56.44Z"
              className="shape-fill"
              fill="#ffffff"
            ></path>
          </svg>
        </div>

        <div className="absolute inset-0 z-0">
          <img
            src="/images/cta-bg.jpg"
            alt="Technician working"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-secondary/90"></div>
        </div>

        <div className="container relative mx-auto px-4 z-10">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4">
            Save <span className="text-primary tracking-wide">15%</span> on your
            first repair or installation
          </h2>
          <p className="text-lg text-amber-100 mb-8 border-b border-amber-400/30 inline-block pb-2">
            Contact Impressive Air Today at <strong>+234 812 345 6789</strong>{" "}
            or Request an Appointment!
          </p>
          <br />
          <Button as={Link} to="/contact" variant="primary">
            Request Appointment &raquo;
          </Button>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <SectionHeading subtitle="Testimonials">
            What our Clients Say About Us
          </SectionHeading>
          <TestimonialCarousel />
        </div>
      </section>

      {/* Latest News */}
      <section className="py-16 bg-accent">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading subtitle="Articles">Latest News</SectionHeading>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="bg-white rounded overflow-hidden shadow-card border border-gray-100">
              <img
                src="/air.jfif"
                alt="News 1"
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="font-bold text-lg text-secondary mb-3 leading-snug">
                  Staying Cool With Impressive Air
                </h3>
                <p className="text-sm text-gray-500 mb-4 line-clamp-3">
                  Helping You With Impressive Air... According to Samsung,
                  regular servicing of an air conditioning unit...
                </p>
                <Link
                  to="/news"
                  className="text-primary text-xs font-bold uppercase tracking-wider hover:underline"
                >
                  Read More →
                </Link>
              </div>
            </div>
            {/* Card 2 */}
            <div className="bg-white rounded overflow-hidden shadow-card border border-gray-100">
              <img
                src="/coil.jfif"
                alt="News 2"
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="font-bold text-lg text-secondary mb-3 leading-snug">
                  Do my HVAC Coils really need to be cleaned
                </h3>
                <p className="text-sm text-gray-500 mb-4 line-clamp-3">
                  Do I need regular HVAC coil cleaning for my cooling system?
                  This is one of...
                </p>
                <Link
                  to="/news"
                  className="text-primary text-xs font-bold uppercase tracking-wider hover:underline"
                >
                  Read More →
                </Link>
              </div>
            </div>
            {/* Card 3 */}
            <div className="bg-white rounded overflow-hidden shadow-card border border-gray-100">
              <img
                src="/unit.jfif"
                alt="News 3"
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="font-bold text-lg text-secondary mb-3 leading-snug">
                  Time For Your AC Unit Checkup
                </h3>
                <p className="text-sm text-gray-500 mb-4 line-clamp-3">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi
                  sagittis, sem quis lacinia faucibus, orci...
                </p>
                <Link
                  to="/news"
                  className="text-primary text-xs font-bold uppercase tracking-wider hover:underline"
                >
                  Read More →
                </Link>
              </div>
            </div>
          </div>
          <div className="text-center mt-10">
            <Button as={Link} to="/news" variant="primary">
              View All Posts
            </Button>
          </div>
        </div>
      </section>

      {/* Subscribe Section */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-center max-w-4xl gap-8">
          <div className="flex items-center space-x-6">
            <div className="text-gray-300">
              <svg
                className="w-16 h-16"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"></path>
                <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"></path>
              </svg>
            </div>
            <div>
              <h3 className="font-bold text-primary text-xl uppercase tracking-wide">
                Subscribe
              </h3>
              <p className="text-secondary font-bold text-lg">
                For The Latest Coupons
              </p>
            </div>
          </div>
          <div className="flex-1 w-full max-w-md flex">
            <input
              type="email"
              placeholder="Email Address"
              className="flex-1 border border-gray-200 rounded-l px-4 py-3 focus:outline-none focus:border-primary"
            />
            <button className="bg-primary hover:bg-primaryHover text-white px-6 font-bold uppercase rounded-r transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
