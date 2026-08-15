import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FiPlus, FiMinus } from 'react-icons/fi'
import { faqs } from '../data/data'

function FAQItem({ item, isOpen, onToggle }) {
  return (
    <div className="border-b border-gray-100">
      <button onClick={onToggle} aria-expanded={isOpen} className="w-full flex items-center justify-between text-left py-5 gap-4 group">
        <span className="text-sm font-medium text-gray-900 group-hover:text-gold transition-colors">{item.q}</span>
        <span className="w-7 h-7 border border-gray-200 flex items-center justify-center flex-shrink-0 text-gray-400 group-hover:border-gold group-hover:text-gold transition-all">
          {isOpen ? <FiMinus size={13} /> : <FiPlus size={13} />}
        </span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div initial={{ height:0, opacity:0 }} animate={{ height:'auto', opacity:1 }} exit={{ height:0, opacity:0 }} transition={{ duration:0.3 }} className="overflow-hidden">
            <p className="text-sm text-gray-500 leading-relaxed pb-5">{item.a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0)
  return (
    <section className="py-24 md:py-32 px-4 md:px-8 lg:px-16 bg-white">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <motion.p initial={{ opacity:0, y:12 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} className="text-gold text-[11px] font-medium tracking-[0.3em] uppercase mb-4">Common Questions</motion.p>
          <motion.h2 initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ delay:0.1 }} className="font-display text-4xl md:text-5xl font-light text-gray-900">Frequently Asked Questions</motion.h2>
        </div>
        <div>
          {faqs.map((item, i) => (
            <FAQItem key={i} item={item} isOpen={openIndex===i} onToggle={() => setOpenIndex(openIndex===i ? null : i)} />
          ))}
        </div>
      </div>
    </section>
  )
}
