import { FaWhatsapp } from 'react-icons/fa'

const PHONE = "905321234567"

function makeOrderLink(item) {
  const msg = `Merhaba! "${item.name}" (${item.price}) sipariş vermek istiyorum. Adresim: `
  return `https://wa.me/${PHONE}?text=${encodeURIComponent(msg)}`
}

export default function MenuCard({ item, className = '' }) {
  return (
    <div className={`menu-card relative bg-gradient-to-br ${item.color} border border-white/10 rounded-2xl overflow-hidden group hover:scale-105 transition-all duration-300 hover:border-brand-choco/50 ${className}`}>
      {item.badge && (
        <div className="absolute top-3 right-3 bg-brand-choco text-white text-xs font-bold px-3 py-1 rounded-full z-10">
          {item.badge}
        </div>
      )}
      <div className="flex items-center justify-center h-32 text-7xl select-none">
        {item.emoji}
      </div>
      <div className="p-5 bg-black/40">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-black text-brand-light">{item.name}</h3>
          <span className="text-brand-choco font-black text-xl">{item.price}</span>
        </div>
        <p className="text-gray-400 text-sm mb-4 leading-relaxed">{item.desc}</p>
        <a
          href={makeOrderLink(item)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 w-full bg-green-600 hover:bg-green-500 text-white py-3 rounded-xl font-bold transition-all duration-200 text-sm"
        >
          <FaWhatsapp size={16} />
          Bunu İstiyorum
        </a>
      </div>
    </div>
  )
}
