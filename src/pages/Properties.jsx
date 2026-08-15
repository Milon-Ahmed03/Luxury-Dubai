import { motion } from 'framer-motion'
import PropertiesSection from '../sections/PropertiesSection'
import LeadForm from '../sections/LeadForm'

export default function Properties() {
  return (
    <>
      <div className="relative h-64 md:h-80 flex items-end overflow-hidden">
        <img src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1200&q=80" alt="Dubai properties" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 lg:px-16 pb-12 w-full">
          <motion.p initial={{ opacity:0, y:12 }} animate={{ opacity:1, y:0 }} className="text-gold text-[11px] tracking-[0.3em] uppercase mb-3">Curated Collection</motion.p>
          <motion.h1 initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.1 }} className="font-display text-4xl md:text-5xl font-light text-white">All Properties</motion.h1>
        </div>
      </div>
      <PropertiesSection />
      <section className="py-24 px-4 md:px-8 lg:px-16 bg-[#FAF8F4]">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-gold text-[11px] tracking-[0.3em] uppercase mb-4">Interested?</p>
            <h2 className="font-display text-4xl font-light text-gray-900 mb-4">Enquire About a Property</h2>
            <p className="text-gray-500 font-light">Fill in the form and our team will get back to you within 24 hours.</p>
          </div>
          <LeadForm />
        </div>
      </section>
    </>
  )
}
