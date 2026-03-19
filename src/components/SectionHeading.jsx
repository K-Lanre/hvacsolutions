export default function SectionHeading({ children, subtitle, centered = true }) {
  return (
    <div className={`mb-12 ${centered ? 'text-center' : ''}`}>
      {subtitle && <p className="text-primary font-bold text-sm tracking-wider uppercase mb-2">{subtitle}</p>}
      <h2 className="text-3xl md:text-3xl lg:text-4xl font-extrabold text-secondary tracking-tight">
        {children}
      </h2>
    </div>
  )
}
