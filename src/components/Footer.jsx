import { Link } from 'react-router-dom'
import { FaInstagram, FaLinkedinIn, FaFacebookF, FaYoutube } from 'react-icons/fa'
import { FiTwitter } from 'react-icons/fi'

const LINKS = [
  { label:'Home', to:'/' },
  { label:'Properties', to:'/properties' },
  { label:'Why Dubai', to:'/why-dubai' },
  { label:'Testimonials', to:'/testimonials' },
  { label:'Contact', to:'/contact' },
]
const SOCIALS = [
  { Icon:FaInstagram, label:'Instagram' },
  { Icon:FaLinkedinIn, label:'LinkedIn' },
  { Icon:FaFacebookF, label:'Facebook' },
  { Icon:FiTwitter, label:'Twitter' },
  { Icon:FaYoutube, label:'YouTube' },
]

export default function Footer() {
  return (
    <footer className="bg-[#0A0A0A] text-white">
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16 pt-20 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2 mb-5">
              <div className="w-8 h-8 bg-gold flex items-center justify-center">
                <span className="text-white font-display text-lg">L</span>
              </div>
              <span className="font-display text-xl tracking-wider">Lux<span className="text-gold">Estate</span></span>
            </div>
            <p className="text-sm text-white/50 leading-relaxed max-w-xs">Luxury real estate expertise for the discerning global investor.</p>
            <div className="flex gap-3 mt-8">
              {SOCIALS.map(({ Icon, label }) => (
                <a key={label} href="#" aria-label={label} className="w-9 h-9 border border-white/20 flex items-center justify-center text-white/50 hover:border-gold hover:text-gold transition-all">
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>
          <div className="md:col-span-3">
            <p className="text-[11px] font-medium tracking-widest uppercase text-gold mb-6">Quick Links</p>
            <ul className="space-y-3">
              {LINKS.map(({ label, to }) => (
                <li key={to}><Link to={to} className="text-sm text-white/50 hover:text-gold transition-colors">{label}</Link></li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-4">
            <p className="text-[11px] font-medium tracking-widest uppercase text-gold mb-6">Legal</p>
            <ul className="space-y-3 mb-8">
              <li><a href="#" className="text-sm text-white/50 hover:text-gold transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-sm text-white/50 hover:text-gold transition-colors">Terms of Service</a></li>
            </ul>
            <p className="text-xs text-white/30 leading-relaxed">RERA Certified Agency — License No. 12345</p>
          </div>
        </div>
        <div className="flex items-center gap-3 mb-8">
          <div className="h-px flex-1 bg-gold/20" />
          <div className="w-1.5 h-1.5 bg-gold rotate-45" />
          <div className="h-px flex-1 bg-gold/20" />
        </div>
        <p className="text-center text-xs text-white/30">© 2025 LuxEstate Dubai. All rights reserved.</p>
      </div>
    </footer>
  )
}
