import { useState } from 'react'
import { menuItems, categories } from '../data/menu'
import MenuCard from './MenuCard'

export default function Menu() {
  const [active, setActive] = useState("all")

  const filtered = active === "all"
    ? menuItems
    : menuItems.filter(i => i.category === active)

  return (
    <section id="menu" className="py-24 px-4 max-w-6xl mx-auto">
      <div className="menu-heading text-center mb-14">
        <p className="text-brand-choco font-semibold tracking-widest uppercase text-sm mb-3">Menümüz</p>
        <h2 className="text-4xl md:text-5xl font-black text-brand-light mb-4">
          Ne Çekti Canın?
        </h2>
        <p className="text-gray-400 max-w-xl mx-auto">
          İstediğini seç, WhatsApp'tan yaz. 30 dakikada kapında. Kapıda nakit veya POS.
        </p>
      </div>

      {/* Category Filter */}
      <div className="flex justify-center gap-3 mb-10">
        {categories.map(cat => (
          <button
            key={cat.id}
            onClick={() => setActive(cat.id)}
            className={`px-6 py-2 rounded-full font-bold text-sm transition-all duration-200 ${
              active === cat.id
                ? 'bg-brand-choco text-white shadow-[0_0_15px_rgba(210,105,30,0.4)]'
                : 'bg-white/5 text-gray-400 hover:bg-white/10 border border-white/10'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="menu-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map(item => (
          <MenuCard key={item.id} item={item} className="menu-card" />
        ))}
      </div>
    </section>
  )
}
