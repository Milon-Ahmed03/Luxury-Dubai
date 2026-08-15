import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { HiOutlineMenuAlt3, HiX } from 'react-icons/hi'

const LINKS = [
  { label:'Home', to:'/' },
  { label:'Properties', to:'/properties' },
  { label:'Why Dubai', to:'/why-dubai' },
  { label:'Testimonials', to:'/testimonials' },
  { label:'Contact', to:'/contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  useEffect(() => setOpen(false), [location])

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-sm' : 'bg-transparent'}`}>
      <nav className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gold flex items-center justify-center">
            <span className="text-white font-display text-lg">L</span>
          </div>
          <span className={`font-display text-xl tracking-wider transition-colors ${scrolled ? 'text-gray-900' : 'text-white'}`}>
            Lux<span className="text-gold">Estate</span>
          </span>
        </Link>

        <ul className="hidden lg:flex items-center gap-8">
          {LINKS.map(({ label, to }) => (
            <li key={to}>
              <Link to={to} className={`text-sm tracking-wide transition-colors hover:text-gold ${location.pathname === to ? 'text-gold' : scrolled ? 'text-gray-700' : 'text-white/90'}`}>
                {label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <Link to="/contact" className="hidden lg:inline-flex bg-gold text-white text-[11px] font-medium tracking-widest uppercase px-6 py-3 hover:bg-gold-dark transition-colors">
            Book Consultation
          </Link>
          <button onClick={() => setOpen(!open)} className={`lg:hidden ${scrolled ? 'text-gray-900' : 'text-white'}`}>
            {open ? <HiX size={24} /> : <HiOutlineMenuAlt3 size={24} />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="lg:hidden bg-white border-t border-gray-100">
          <div className="px-6 py-6 flex flex-col gap-4">
            {LINKS.map(({ label, to }) => (
              <Link key={to} to={to} className={`text-sm font-medium py-1 hover:text-gold transition-colors ${location.pathname === to ? 'text-gold' : 'text-gray-700'}`}>
                {label}
              </Link>
            ))}
            <Link to="/contact" className="mt-2 bg-gold text-white text-[11px] font-medium tracking-widest uppercase px-6 py-3 text-center hover:bg-gold-dark transition-colors">
              Book Consultation
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
