import { FaWhatsapp, FaInstagram, FaMapMarkerAlt } from 'react-icons/fa'

const PHONE = "905321234567"
const WA_LINK = `https://wa.me/${PHONE}?text=${encodeURIComponent("Merhaba! Sipariş vermek istiyorum. Menünüzü görebilir miyim?")}`

export default function Footer() {
  return (
    <footer className="border-t border-white/5 mt-8 py-16 px-4">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
        <div>
          <div className="text-2xl font-black mb-3">
            <span className="text-brand-light">HAFFLE</span>{" "}
            <span className="text-brand-choco">WAFFLE</span>
          </div>
          <p className="text-gray-500 text-sm leading-relaxed">
            Elvankent'in en lezzetli waffle ve kumpiri. Her gece 15:00 – 00:00 arasında hizmetinizdeyiz.
          </p>
        </div>

        <div>
          <h4 className="text-brand-light font-bold mb-4">Konum</h4>
          <div className="flex items-start gap-2 text-gray-400 text-sm">
            <FaMapMarkerAlt className="text-brand-choco mt-1 shrink-0" />
            <span>Elvankent, Etimesgut / Ankara<br />Ücretsiz teslimat: Elvankent ve Atakent</span>
          </div>
        </div>

        <div>
          <h4 className="text-brand-light font-bold mb-4">Sipariş & İletişim</h4>
          <div className="flex flex-col gap-3">
            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-green-400 hover:text-green-300 transition text-sm font-semibold"
            >
              <FaWhatsapp size={18} />
              WhatsApp ile Sipariş Ver
            </a>
            <a
              href="https://instagram.com/hafflewaffle"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-pink-400 hover:text-pink-300 transition text-sm font-semibold"
            >
              <FaInstagram size={18} />
              @hafflewaffle
            </a>
          </div>
        </div>
      </div>

      <div className="text-center text-gray-700 text-xs mt-12">
        © 2025 Haffle Waffle · Tüm hakları saklıdır.
      </div>
    </footer>
  )
}
