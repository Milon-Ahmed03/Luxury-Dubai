import { useState } from 'react'
import { FaWhatsapp } from 'react-icons/fa'

export default function WhatsAppButton() {
  const [hovered, setHovered] = useState(false)
  const handleClick = () => {
    window.open('https://wa.me/971500000000?text=' + encodeURIComponent('Hello! I am interested in Dubai properties.'), '_blank', 'noopener')
  }
  return (
    <div className="fixed bottom-8 right-6 z-50 flex flex-col items-end gap-2">
      {hovered && (
        <div className="bg-[#0A0A0A] text-white text-xs px-4 py-2 whitespace-nowrap">Chat with us</div>
      )}
      <button
        onClick={handleClick}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        aria-label="Chat on WhatsApp"
        className="w-14 h-14 bg-[#25D366] text-white flex items-center justify-center shadow-lg hover:scale-110 transition-transform duration-200"
      >
        <FaWhatsapp size={28} />
      </button>
    </div>
  )
}
