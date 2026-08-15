import { Link } from 'react-router-dom'
import { FaWhatsapp } from 'react-icons/fa'
import { FiArrowRight } from 'react-icons/fi'
import { motion } from 'framer-motion'
import { stats } from '../data/data'

export default function HeroSection() {
  const openWA = () => window.open('https://wa.me/971500000000?text=' + encodeURIComponent('Hello! I am interested in Dubai properties.'), '_blank', 'noopener')

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <img src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1920&q=85" alt="Dubai luxury skyline" className="w-full h-full object-cover" loading="eager" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/30" />
      </div>
      <motion.div initial={{ scaleY:0 }} animate={{ scaleY:1 }} transition={{ duration:1.2, delay:0.3 }} className="absolute left-0 top-0 bottom-0 w-1 bg-gold origin-top" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 lg:px-16 pt-32 pb-20 w-full">
        <div className="max-w-3xl">
          <motion.p initial={{ opacity:0, x:-20 }} animate={{ opacity:1, x:0 }} transition={{ duration:0.6, delay:0.4 }} className="text-gold text-[11px] font-medium tracking-[0.3em] uppercase mb-6">
            Exclusive Dubai Properties
          </motion.p>
          <motion.h1 initial={{ opacity:0, y:30 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.8, delay:0.55 }} className="font-display text-5xl md:text-6xl lg:text-7xl xl:text-[5.5rem] font-light text-white leading-[1.05] mb-8">
            Own Luxury Property<br />in Dubai
          </motion.h1>
          <motion.p initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.7, delay:0.7 }} className="text-white/75 text-base md:text-lg font-light leading-relaxed max-w-xl mb-12">
            Exclusive investment opportunities with high ROI, tax-free benefits, flexible payment plans, and expert guidance.
          </motion.p>
          <motion.div initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.6, delay:0.85 }} className="flex flex-wrap gap-4">
            <Link to="/contact" className="inline-flex items-center gap-2 bg-gold text-white text-[11px] font-medium tracking-widest uppercase px-8 py-4 hover:bg-gold-dark transition-colors group">
              Book Free Consultation <FiArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <button onClick={openWA} className="inline-flex items-center gap-2 border border-white text-white text-[11px] font-medium tracking-widest uppercase px-8 py-4 hover:bg-white hover:text-black transition-all">
              <FaWhatsapp size={16} /> Chat on WhatsApp
            </button>
          </motion.div>
        </div>

        <motion.div initial={{ opacity:0, y:30 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.7, delay:1.05 }} className="mt-24 grid grid-cols-2 md:grid-cols-4 border border-white/15">
          {stats.map(({ value, label }, i) => (
            <div key={i} className="bg-black/50 backdrop-blur-sm px-6 py-6 border-r border-white/10 last:border-r-0 text-center md:text-left">
              <p className="font-display text-2xl md:text-3xl text-gold font-light">{value}</p>
              <p className="text-[11px] text-white/55 tracking-wide mt-1">{label}</p>
            </div>
          ))}
        </motion.div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-[10px] text-white/40 tracking-widest uppercase">Scroll</span>
        <motion.div animate={{ y:[0,8,0] }} transition={{ repeat:Infinity, duration:1.5 }} className="w-px h-10 bg-gradient-to-b from-gold/60 to-transparent" />
      </div>
    </section>
  )
}
