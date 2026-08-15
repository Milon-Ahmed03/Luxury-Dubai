import { motion } from 'framer-motion'
import { IoBedOutline, IoWaterOutline } from 'react-icons/io5'
import { TbRuler } from 'react-icons/tb'
import { properties } from '../data/data'

function PropertyCard({ p, index }) {
  return (
    <motion.article initial={{ opacity:0, y:30 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ duration:0.5, delay:index*0.1 }} className="group bg-white border border-gray-100 hover:border-gold/30 shadow-sm hover:shadow-xl transition-all duration-500 overflow-hidden">
      <div className="relative overflow-hidden h-56">
        <img src={p.image} alt={p.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
        <span className="absolute top-4 left-4 bg-gold text-white text-[10px] font-medium tracking-widest uppercase px-3 py-1">{p.badge}</span>
      </div>
      <div className="p-6">
        <p className="text-gold text-[11px] font-medium tracking-widest uppercase mb-1">{p.location}</p>
        <h3 className="font-display text-xl font-light text-gray-900 mb-4 group-hover:text-gold transition-colors">{p.name}</h3>
        <div className="flex items-center gap-5 text-gray-400 text-sm border-t border-b border-gray-100 py-3 mb-4">
          <span className="flex items-center gap-1.5"><IoBedOutline size={15} /> {p.beds} Bed</span>
          <span className="flex items-center gap-1.5"><IoWaterOutline size={15} /> {p.baths} Bath</span>
          <span className="flex items-center gap-1.5"><TbRuler size={15} /> {p.area} sq.ft</span>
        </div>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[10px] text-gray-400 mb-0.5">Starting from</p>
            <p className="font-display text-lg text-gray-900 font-medium">{p.price}</p>
          </div>
          <button className="border border-gray-900 text-gray-900 text-[10px] font-medium tracking-widest uppercase py-2.5 px-5 hover:bg-gray-900 hover:text-white transition-all duration-300">View Details</button>
        </div>
      </div>
    </motion.article>
  )
}

export default function PropertiesSection() {
  return (
    <section className="py-24 md:py-32 px-4 md:px-8 lg:px-16 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.p initial={{ opacity:0, y:12 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} className="text-gold text-[11px] font-medium tracking-[0.3em] uppercase mb-4">Curated Collection</motion.p>
          <motion.h2 initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ delay:0.1 }} className="font-display text-4xl md:text-5xl lg:text-6xl font-light text-gray-900 mb-5">Featured Properties</motion.h2>
          <motion.p initial={{ opacity:0, y:16 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ delay:0.2 }} className="text-gray-500 text-base md:text-lg font-light max-w-2xl mx-auto">Handpicked luxury residences across Dubai's most prestigious addresses.</motion.p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {properties.map((p, i) => <PropertyCard key={p.id} p={p} index={i} />)}
        </div>
      </div>
    </section>
  )
}
