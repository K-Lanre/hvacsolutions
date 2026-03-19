export default function Testimonial({ name, role, quote, image }) {
  return (
    <div className="bg-surface p-6 rounded-lg shadow-md">
      <div className="flex items-center space-x-1 text-accent mb-4">
        {[...Array(5)].map((_, i) => (
          <svg key={i} className="h-5 w-5 fill-current" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
      </div>
      <p className="text-gray-600 italic">"{quote}"</p>
      <div className="mt-4 flex items-center">
        {image && (
          <img src={image} alt={name} className="h-10 w-10 rounded-full object-cover mr-3" />
        )}
        <div>
          <p className="font-semibold text-text">{name}</p>
          <p className="text-sm text-gray-500">{role}</p>
        </div>
      </div>
    </div>
  )
}
