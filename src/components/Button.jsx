export default function Button({ children, variant = 'primary', className = '', as: Component = 'button', ...props }) {
  const base = 'inline-flex items-center justify-center px-6 py-3 border text-sm font-bold uppercase tracking-wide rounded transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2'
  const variants = {
    primary: 'border-transparent text-white bg-primary hover:bg-primaryHover focus:ring-primary shadow-md hover:shadow-lg',
    secondary: 'border-transparent text-white bg-secondary hover:bg-secondaryHover focus:ring-secondary shadow-md hover:shadow-lg',
    outline: 'border-primary text-primary bg-transparent hover:bg-primary hover:text-white focus:ring-primary',
  }
  return (
    <Component className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </Component>
  )
}
