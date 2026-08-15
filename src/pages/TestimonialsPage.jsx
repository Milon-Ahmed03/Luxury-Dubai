import { motion } from 'framer-motion'
import TestimonialsSection from '../sections/TestimonialsSection'
import LeadForm from '../sections/LeadForm'

export default function TestimonialsPage() {
  return (
    <>
      <div className="relative h-64 md:h-80 flex items-end overflow-hidden">
        <img src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&q=80" alt="Testimonials" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 lg:px-16 pb-12 w-full">
          <motion.p initial={{ opacity:0, y:12 }} animate={{ opacity:1, y:0 }} className="text-gold text-[11px] tracking-[0.3em] uppercase mb-3">Client Stories</motion.p>
          <motion.h1 initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.1 }} className="font-display text-4xl md:text-5xl font-light text-white">What Investors Say</motion.h1>
        </div>
      </div>
      <TestimonialsSection />
      <section className="py-24 px-4 md:px-8 lg:px-16 bg-white">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-gold text-[11px] tracking-[0.3em] uppercase mb-4">Join Them</p>
          <h2 className="font-display text-4xl font-light text-gray-900 mb-4">Start Your Dubai Journey</h2>
          <p className="text-gray-500 font-light mb-12">Thousands of investors have trusted us. Now it is your turn.</p>
          <LeadForm />
        </div>
      </section>
    </>
  )
}
