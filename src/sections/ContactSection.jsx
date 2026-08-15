import { motion } from 'framer-motion'
import { FiPhone, FiMail, FiMapPin } from 'react-icons/fi'

const INFO = [
  { Icon:FiPhone, label:'Phone', value:'+971 50 000 0000', href:'tel:+971500000000' },
  { Icon:FiMail, label:'Email', value:'hello@luxestate-dubai.com', href:'mailto:hello@luxestate-dubai.com' },
  { Icon:FiMapPin, label:'Address', value:'Dubai Marina, Tower One, Level 28, Dubai, UAE', href:'https://maps.google.com' },
]

export default function ContactSection() {
  return (
    <section className="py-24 md:py-32 px-4 md:px-8 lg:px-16 bg-[#FAF8F4]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.p initial={{ opacity:0, y:12 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} className="text-gold text-[11px] font-medium tracking-[0.3em] uppercase mb-4">Reach Us</motion.p>
          <motion.h2 initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ delay:0.1 }} className="font-display text-4xl md:text-5xl lg:text-6xl font-light text-gray-900">Let us Connect</motion.h2>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div className="space-y-6">
            {INFO.map(({ Icon, label, value, href }, i) => (
              <motion.a key={label} href={href} target={label==='Address'?'_blank':undefined} rel={label==='Address'?'noopener noreferrer':undefined} initial={{ opacity:0, x:-20 }} whileInView={{ opacity:1, x:0 }} viewport={{ once:true }} transition={{ delay:i*0.1 }} className="flex items-start gap-5 group">
                <div className="w-12 h-12 border border-gold/30 flex items-center justify-center flex-shrink-0 group-hover:bg-gold group-hover:border-gold transition-all duration-300">
                  <Icon size={18} className="text-gold group-hover:text-white transition-colors duration-300" />
                </div>
                <div className="pt-2">
                  <p className="text-[10px] font-medium tracking-widest uppercase text-gray-400 mb-1">{label}</p>
                  <p className="text-sm text-gray-700 group-hover:text-gold transition-colors duration-300">{value}</p>
                </div>
              </motion.a>
            ))}
          </div>
          <motion.div initial={{ opacity:0, x:20 }} whileInView={{ opacity:1, x:0 }} viewport={{ once:true }} transition={{ delay:0.2 }} className="relative h-72 lg:h-96 border border-gray-200 overflow-hidden">
            <iframe title="LuxEstate Dubai Office" src="https://www.openstreetmap.org/export/embed.html?bbox=55.13,25.06,55.17,25.09&layer=mapnik" className="w-full h-full border-0" loading="lazy" />
            <div className="absolute bottom-4 left-4 bg-gold flex items-center gap-2 px-4 py-2">
              <FiMapPin size={13} className="text-white" />
              <span className="text-white text-xs font-medium">Dubai Marina</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
