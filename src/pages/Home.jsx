import { motion } from 'framer-motion'
import HeroSection from '../sections/HeroSection'
import WhyDubaiSection from '../sections/WhyDubaiSection'
import PropertiesSection from '../sections/PropertiesSection'
import WhyUsSection from '../sections/WhyUsSection'
import TestimonialsSection from '../sections/TestimonialsSection'
import ProcessSection from '../sections/ProcessSection'
import FAQSection from '../sections/FAQSection'
import LeadForm from '../sections/LeadForm'

export default function Home() {
  return (
    <>
      <HeroSection />
      <WhyDubaiSection />
      <PropertiesSection />
      <WhyUsSection />
      <TestimonialsSection />
      <section className="py-24 md:py-32 px-4 md:px-8 lg:px-16 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div>
              <motion.p initial={{ opacity:0, y:12 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} className="text-gold text-[11px] font-medium tracking-[0.3em] uppercase mb-4">Get in Touch</motion.p>
              <motion.h2 initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ delay:0.1 }} className="font-display text-4xl md:text-5xl font-light text-gray-900 mb-4">Request a Private<br />Consultation</motion.h2>
              <p className="text-gray-500 font-light leading-relaxed mb-8">Share your details and our experts will reach out within 24 hours.</p>
              <div className="relative overflow-hidden">
                <img src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80" alt="Dubai Marina" className="w-full h-72 object-cover" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <div className="absolute bottom-6 left-6 text-white">
                  <p className="font-display text-2xl font-light">Your dream property awaits</p>
                  <p className="text-gold text-[11px] tracking-widest uppercase mt-1">in Dubai</p>
                </div>
              </div>
            </div>
            <LeadForm />
          </div>
        </div>
      </section>
      <ProcessSection />
      <FAQSection />
    </>
  )
}
