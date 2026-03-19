import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const testimonials = [
  {
    title: "A/C Reasonably Priced That Well!",
    quote: "Our regular maintenance of our older A/C unit has proven itself to be worth every dime. Always professional and keeping our air conditioner working perfect. Thanks again.",
    name: "Sean R.",
  },
  {
    title: "Fast & Reliable Emergency Service",
    quote: "They arrived within an hour of my call on a Sunday. The technician was knowledgeable and had our system up and running in no time. Highly recommended!",
    name: "Amanda T.",
  },
  {
    title: "Honest and Transparent Pricing",
    quote: "I was worried about being upcharged, but Impressive Air was completely honest about what needed fixing. Great service and very professional team.",
    name: "Michael B.",
  }
]

export default function TestimonialCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="relative mt-8 min-h-[250px] flex flex-col items-center justify-center">
      <span className="text-7xl text-gray-200 absolute -top-8 -left-4 md:left-4 z-0 font-serif">"</span>
      
      <div className="relative z-10 w-full overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.5 }}
            className="w-full"
          >
            <p className="font-bold text-gray-800 text-sm mb-4 border-b border-gray-200 inline-block pb-1">
              {testimonials[currentIndex].title}
            </p>
            <h3 className="text-xl md:text-2xl text-gray-600 italic font-light leading-relaxed mb-8">
               {testimonials[currentIndex].quote}
            </h3>
            <p className="font-bold text-secondary text-sm">{testimonials[currentIndex].name}</p>
            <div className="flex justify-center text-yellow-400 mt-2 text-lg">
                ★★★★★
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex justify-center space-x-2 mt-8">
        {testimonials.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentIndex(i)}
            className={`w-2.5 h-2.5 rounded-full transition-colors ${
              i === currentIndex ? 'bg-primary' : 'bg-gray-300 hover:bg-gray-400'
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  )
}
