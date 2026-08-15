import { motion } from 'framer-motion'
import WhyDubaiSection from '../sections/WhyDubaiSection'
import WhyUsSection from '../sections/WhyUsSection'
import ProcessSection from '../sections/ProcessSection'

export default function WhyDubai() {
  return (
    <>
      <div className="relative h-64 md:h-80 flex items-end overflow-hidden">
        <img src="https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=1200&q=80" alt="Why Dubai" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 lg:px-16 pb-12 w-full">
          <motion.p initial={{ opacity:0, y:12 }} animate={{ opacity:1, y:0 }} className="text-gold text-[11px] tracking-[0.3em] uppercase mb-3">Investment Advantage</motion.p>
          <motion.h1 initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.1 }} className="font-display text-4xl md:text-5xl font-light text-white">Why Invest in Dubai</motion.h1>
        </div>
      </div>
      <WhyDubaiSection />
      <WhyUsSection />
      <ProcessSection />
    </>
  )
}
