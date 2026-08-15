import { motion } from 'framer-motion'
import { whyDubaiCards } from '../data/data'

export default function WhyDubaiSection() {
  return (
    <section className="py-24 md:py-32 px-4 md:px-8 lg:px-16 bg-[#FAF8F4]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.p initial={{ opacity:0, y:12 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} className="text-gold text-[11px] font-medium tracking-[0.3em] uppercase mb-4">Investment Advantage</motion.p>
          <motion.h2 initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ delay:0.1 }} className="font-display text-4xl md:text-5xl lg:text-6xl font-light text-gray-900 mb-5">Why Invest in Dubai</motion.h2>
          <motion.p initial={{ opacity:0, y:16 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ delay:0.2 }} className="text-gray-500 text-base md:text-lg font-light leading-relaxed max-w-2xl mx-auto">
            Dubai offers unmatched investment conditions — a stable economy, world-class infrastructure, and a lifestyle like no other.
          </motion.p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {whyDubaiCards.map((card, i) => (
            <motion.div key={card.title} initial={{ opacity:0, y:30 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ duration:0.5, delay:i*0.12 }} whileHover={{ y:-6 }} className="bg-white border border-gray-100 hover:border-gold/40 p-8 transition-all duration-500 shadow-sm hover:shadow-xl group">
              <div className="w-14 h-14 bg-gold/10 flex items-center justify-center mb-6 text-2xl group-hover:bg-gold transition-colors duration-300">{card.icon}</div>
              <div className="w-8 h-0.5 bg-gold mb-5" />
              <h3 className="font-display text-xl font-light text-gray-900 mb-3">{card.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{card.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
