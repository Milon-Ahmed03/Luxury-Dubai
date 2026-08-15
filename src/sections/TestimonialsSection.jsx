import { useState, useEffect, useCallback } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import { FaStar } from 'react-icons/fa'
import { testimonials } from '../data/data'

export default function TestimonialsSection() {
  const [active, setActive] = useState(0)
  const total = testimonials.length
  const next = useCallback(() => setActive(a => (a+1)%total), [total])
  const prev = useCallback(() => setActive(a => (a-1+total)%total), [total])
  useEffect(() => { const t = setInterval(next, 5000); return () => clearInterval(t) }, [next])
  const t = testimonials[active]

  return (
    <section className="py-24 md:py-32 px-4 md:px-8 lg:px-16 bg-[#FAF8F4]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.p initial={{ opacity:0, y:12 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} className="text-gold text-[11px] font-medium tracking-[0.3em] uppercase mb-4">Client Stories</motion.p>
          <motion.h2 initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ delay:0.1 }} className="font-display text-4xl md:text-5xl lg:text-6xl font-light text-gray-900">What Investors Say</motion.h2>
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={active} initial={{ opacity:0, x:40 }} animate={{ opacity:1, x:0 }} exit={{ opacity:0, x:-40 }} transition={{ duration:0.4 }} className="bg-white border border-gray-100 p-8 md:p-12">
            <div className="flex gap-1 mb-6">{Array.from({ length:t.rating }).map((_,i) => <FaStar key={i} className="text-gold" size={14} />)}</div>
            <blockquote className="font-display text-xl md:text-2xl font-light text-gray-700 leading-relaxed italic mb-8">"{t.review}"</blockquote>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-gold/30 flex-shrink-0">
                <img src={t.image} alt={t.name} className="w-full h-full object-cover" loading="lazy" />
              </div>
              <div>
                <p className="font-medium text-sm text-gray-900">{t.name}</p>
                <p className="text-xs text-gray-400 mt-0.5">{t.flag} {t.country}</p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
        <div className="flex items-center justify-between mt-8">
          <div className="flex gap-2">
            {testimonials.map((_,i) => (
              <button key={i} onClick={() => setActive(i)} className={`h-1.5 transition-all duration-300 ${i===active ? 'w-8 bg-gold' : 'w-1.5 bg-gray-300'}`} />
            ))}
          </div>
          <div className="flex gap-2">
            <button onClick={prev} className="w-10 h-10 border border-gray-200 flex items-center justify-center text-gray-400 hover:border-gold hover:text-gold transition-all"><FiChevronLeft size={18} /></button>
            <button onClick={next} className="w-10 h-10 border border-gray-200 flex items-center justify-center text-gray-400 hover:border-gold hover:text-gold transition-all"><FiChevronRight size={18} /></button>
          </div>
        </div>
      </div>
    </section>
  )
}
