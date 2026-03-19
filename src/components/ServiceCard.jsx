import { motion } from 'framer-motion'
import { useState } from 'react'

export default function ServiceCard({ icon, title, description, details }) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <motion.div
      className="bg-white border border-gray-100 rounded text-center px-6 py-8 shadow-[0_2px_15px_rgba(0,0,0,0.05)] hover:shadow-[0_10px_30px_rgba(0,0,0,0.1)] transition-shadow duration-300 cursor-pointer"
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      whileHover={{ y: -5 }}
    >
      <div className="inline-flex items-center justify-center w-20 h-20 mb-6 text-primary">
        {icon}
      </div>
      <h3 className="text-lg font-bold text-secondary mb-4 min-h-[50px] flex items-center justify-center leading-tight">{title}</h3>
      <p className="text-sm text-textMuted leading-relaxed">
        {description}
      </p>
      {/* The detailed section can expand on hover, or be static. The image screenshot shows static text, we'll keep details static if it maps to description, but for compatibility we'll show details. */}
      {details && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: isHovered ? 1 : 0, height: isHovered ? 'auto' : 0 }}
          transition={{ duration: 0.3 }}
          className="mt-4 text-xs text-textMuted"
        >
          {details}
        </motion.div>
      )}
    </motion.div>
  )
}
