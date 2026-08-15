import { motion } from 'framer-motion'
import { services } from '../data/data'

export default function WhyUsSection() {
  return (
    <section className="py-24 md:py-32 px-4 md:px-8 lg:px-16 bg-[#0A0A0A] relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage:'repeating-linear-gradient(45deg,#C9A227 0px,#C9A227 1px,transparent 1px,transparent 40px)' }} />
      <div className="relative max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.p initial={{ opacity:0, y:12 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} className="text-gold text-[11px] font-medium tracking-[0.3em] uppercase mb-4">Our Expertise</motion.p>
          <motion.h2 initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ delay:0.1 }} className="font-display text-4xl md:text-5xl lg:text-6xl font-light text-white mb-5">Why Choose LuxEstate</motion.h2>
          <motion.p initial={{ opacity:0, y:16 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ delay:0.2 }} className="text-white/55 text-base md:text-lg font-light max-w-2xl mx-auto">A dedicated team committed to making your Dubai investment seamless, secure, and rewarding.</motion.p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((svc, i) => (
            <motion.div key={svc.title} initial={{ opacity:0, y:24 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ duration:0.5, delay:i*0.1 }} className="group border border-white/10 hover:border-gold/50 p-8 flex items-start gap-5 transition-all duration-300">
              <div className="w-12 h-12 border border-gold/40 flex items-center justify-center text-xl flex-shrink-0 group-hover:bg-gold group-hover:border-gold transition-all duration-300">{svc.icon}</div>
              <div>
                <h3 className="font-display text-lg font-light text-white mb-2">{svc.title}</h3>
                <p className="text-sm text-white/50 leading-relaxed">{svc.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
