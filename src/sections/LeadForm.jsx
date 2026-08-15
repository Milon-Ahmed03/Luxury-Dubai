import { useState } from 'react'
import { FiCheck, FiLoader } from 'react-icons/fi'

const TYPES = ['Studio Apartment','1-Bedroom Apartment','2-Bedroom Apartment','3+ Bedroom Apartment','Penthouse','Villa','Townhouse']
const BUDGETS = ['Under $300,000','$300,000 - $600,000','$600,000 - $1,000,000','$1,000,000 - $3,000,000','$3,000,000+']

function validate(f) {
  const e = {}
  if (!f.fullName.trim()) e.fullName = 'Required'
  if (!f.email.trim()) e.email = 'Required'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) e.email = 'Enter a valid email'
  if (!f.phone.trim()) e.phone = 'Required'
  if (!f.country.trim()) e.country = 'Required'
  return e
}

export default function LeadForm() {
  const [fields, setFields] = useState({ fullName:'', email:'', phone:'', country:'', propertyInterest:'', budget:'', message:'' })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')

  const handleChange = e => {
    setFields(prev => ({ ...prev, [e.target.name]: e.target.value }))
    if (errors[e.target.name]) setErrors(prev => ({ ...prev, [e.target.name]:'' }))
  }

  const handleSubmit = async e => {
    e.preventDefault()
    const errs = validate(fields)
    if (Object.keys(errs).length > 0) { setErrors(errs); return }
    setStatus('loading')
    setTimeout(() => {
      console.group('📋 LuxEstate — New Lead')
      console.table({ ...fields, submittedAt: new Date().toISOString() })
      console.groupEnd()
      setStatus('success')
    }, 1200)
  }

  const cls = name => `w-full border-b bg-transparent text-sm text-gray-700 placeholder-gray-400/60 py-3 outline-none transition-colors focus:border-gold ${errors[name] ? 'border-red-400' : 'border-gray-200'}`

  if (status === 'success') return (
    <div className="flex flex-col items-center text-center py-16">
      <div className="w-16 h-16 bg-gold/10 flex items-center justify-center mb-6"><FiCheck size={28} className="text-gold" /></div>
      <h3 className="font-display text-2xl font-light text-gray-900 mb-3">Thank you! We will be in touch shortly.</h3>
      <p className="text-gray-500 text-sm">Our team will contact you within 24 hours.</p>
      <button onClick={() => { setStatus('idle'); setFields({ fullName:'', email:'', phone:'', country:'', propertyInterest:'', budget:'', message:'' }) }} className="mt-8 border border-gray-900 text-gray-900 text-[11px] font-medium tracking-widest uppercase px-8 py-3 hover:bg-gray-900 hover:text-white transition-all">Submit Another</button>
    </div>
  )

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="sm:col-span-2">
          <label className="block text-[10px] font-medium tracking-widest uppercase text-gray-400 mb-2">Full Name *</label>
          <input name="fullName" value={fields.fullName} onChange={handleChange} className={cls('fullName')} placeholder="John Smith" autoComplete="name" />
          {errors.fullName && <p className="text-red-400 text-xs mt-1">{errors.fullName}</p>}
        </div>
        <div>
          <label className="block text-[10px] font-medium tracking-widest uppercase text-gray-400 mb-2">Email *</label>
          <input type="email" name="email" value={fields.email} onChange={handleChange} className={cls('email')} placeholder="john@email.com" autoComplete="email" />
          {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
        </div>
        <div>
          <label className="block text-[10px] font-medium tracking-widest uppercase text-gray-400 mb-2">Phone *</label>
          <input type="tel" name="phone" value={fields.phone} onChange={handleChange} className={cls('phone')} placeholder="+44 7700 000000" autoComplete="tel" />
          {errors.phone && <p className="text-red-400 text-xs mt-1">{errors.phone}</p>}
        </div>
        <div>
          <label className="block text-[10px] font-medium tracking-widest uppercase text-gray-400 mb-2">Country *</label>
          <input name="country" value={fields.country} onChange={handleChange} className={cls('country')} placeholder="United Kingdom" autoComplete="country-name" />
          {errors.country && <p className="text-red-400 text-xs mt-1">{errors.country}</p>}
        </div>
        <div>
          <label className="block text-[10px] font-medium tracking-widest uppercase text-gray-400 mb-2">Property Interest</label>
          <select name="propertyInterest" value={fields.propertyInterest} onChange={handleChange} className="w-full border-b border-gray-200 bg-transparent text-sm text-gray-700 py-3 outline-none focus:border-gold cursor-pointer">
            <option value="">Select type</option>
            {TYPES.map(o => <option key={o} value={o}>{o}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-[10px] font-medium tracking-widest uppercase text-gray-400 mb-2">Budget (USD)</label>
          <select name="budget" value={fields.budget} onChange={handleChange} className="w-full border-b border-gray-200 bg-transparent text-sm text-gray-700 py-3 outline-none focus:border-gold cursor-pointer">
            <option value="">Select budget</option>
            {BUDGETS.map(o => <option key={o} value={o}>{o}</option>)}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label className="block text-[10px] font-medium tracking-widest uppercase text-gray-400 mb-2">Message</label>
          <textarea name="message" value={fields.message} onChange={handleChange} rows={4} placeholder="Tell us about your ideal property or investment goals..." className="w-full border-b border-gray-200 bg-transparent text-sm text-gray-700 placeholder-gray-400/60 py-3 outline-none focus:border-gold resize-none transition-colors" />
        </div>
      </div>
      <div className="flex flex-wrap gap-3 mt-8">
        <button type="submit" disabled={status==='loading'} className="inline-flex items-center gap-2 bg-gold text-white text-[11px] font-medium tracking-widest uppercase px-8 py-4 hover:bg-gold-dark transition-colors disabled:opacity-60 disabled:cursor-not-allowed">
          {status==='loading' ? <><FiLoader size={14} className="animate-spin" /> Sending...</> : 'Request Callback'}
        </button>
        <button type="button" className="inline-flex items-center gap-2 border border-gray-900 text-gray-900 text-[11px] font-medium tracking-widest uppercase px-8 py-4 hover:bg-gray-900 hover:text-white transition-all">Get Brochure</button>
      </div>
    </form>
  )
}
