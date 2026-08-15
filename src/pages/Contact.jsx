import { motion } from 'framer-motion'
import ContactSection from '../sections/ContactSection'
import LeadForm from '../sections/LeadForm'
import FAQSection from '../sections/FAQSection'

export default function Contact() {
  return (
    <>
      <div className="relative h-64 md:h-80 flex items-end overflow-hidden">
        <img src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80" alt="Contact us" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 lg:px-16 pb-12 w-full">
          <motion.p initial={{ opacity:0, y:12 }} animate={{ opacity:1, y:0 }} className="text-gold text-[11px] tracking-[0.3em] uppercase mb-3">Get in Touch</motion.p>
          <motion.h1 initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.1 }} className="font-display text-4xl md:text-5xl font-light text-white">Contact Us</motion.h1>
        </div>
      </div>
      <ContactSection />
      <section className="py-24 px-4 md:px-8 lg:px-16 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div>
              <p className="text-gold text-[11px] tracking-[0.3em] uppercase mb-4">Book a Meeting</p>
              <h2 className="font-display text-4xl md:text-5xl font-light text-gray-900 mb-4">Request a Private<br />Consultation</h2>
              <p className="text-gray-500 font-light leading-relaxed">Our RERA-certified experts are available 7 days a week. Fill in the form and we will confirm your appointment within 2 hours.</p>
            </div>
            <LeadForm />
          </div>
        </div>
      </section>
      <FAQSection />
    </>
  )
}
