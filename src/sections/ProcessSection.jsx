import { motion } from 'framer-motion'
import { processSteps } from '../data/data'

export default function ProcessSection() {
  return (
    <section className="py-24 md:py-32 px-4 md:px-8 lg:px-16 bg-[#F5F3EE]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.p initial={{ opacity:0, y:12 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} className="text-gold text-[11px] font-medium tracking-[0.3em] uppercase mb-4">How It Works</motion.p>
          <motion.h2 initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ delay:0.1 }} className="font-display text-4xl md:text-5xl lg:text-6xl font-light text-gray-900 mb-5">Your Investment Journey</motion.h2>
          <motion.p initial={{ opacity:0, y:16 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ delay:0.2 }} className="text-gray-500 font-light max-w-xl mx-auto">From first contact to key handover — we guide every step.</motion.p>
        </div>
        <div className="relative">
          <div className="hidden lg:block absolute top-[27px] left-[10%] right-[10%] h-px bg-gold/20" />
          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-4">
            {processSteps.map((step, i) => (
              <motion.li key={step.num} initial={{ opacity:0, y:24 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ duration:0.5, delay:i*0.12 }} className="flex flex-col items-center text-center">
                <div className="relative z-10 w-14 h-14 border-2 border-gold bg-white flex items-center justify-center mb-6">
                  <span className="font-display text-xl text-gold font-light">{step.num}</span>
                </div>
                <h3 className="font-display text-lg font-light text-gray-900 mb-2">{step.title}</h3>
                <p className="text-xs text-gray-500 leading-relaxed max-w-[160px]">{step.desc}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
