import React, { Suspense, useRef, useState, useEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, Float, PresentationControls, ContactShadows } from '@react-three/drei'
import { FaWhatsapp } from 'react-icons/fa'
import { motion, AnimatePresence } from 'framer-motion'

function Hero3DObject() {
  const meshRef = useRef()

  useFrame((state, delta) => {
    meshRef.current.rotation.y += delta * 0.1
    meshRef.current.rotation.x += delta * 0.05
  })

  return (
    <mesh ref={meshRef} castShadow receiveShadow>
      <icosahedronGeometry args={[1.8, 2]} />
      <meshStandardMaterial 
        color="#2d170f" 
        roughness={0.1} 
        metalness={0.6} 
        clearcoat={1} 
        clearcoatRoughness={0.1}
      />
    </mesh>
  )
}

// Premium Loading Animation (Phase 5)
const Loader = () => (
  <motion.div
    initial={{ y: 0 }}
    exit={{ y: "-100%" }}
    transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
    className="fixed inset-0 z-50 flex items-center justify-center bg-[#050505]"
  >
    <div className="flex flex-col items-center">
      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="text-4xl font-black tracking-tighter text-white mb-4"
      >
        HAFFLE<span className="text-brand-choco">WAFFLE</span>.
      </motion.div>
      <motion.div 
        className="w-48 h-1 bg-white/10 rounded-full overflow-hidden"
      >
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: "100%" }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
          className="h-full bg-brand-choco"
        />
      </motion.div>
    </div>
  </motion.div>
)

export default function App() {
  const [loading, setLoading] = useState(true)
  
  useEffect(() => {
    // 1.5 saniye sonra loader kapanır, şov başlar.
    const timer = setTimeout(() => setLoading(false), 1500)
    return () => clearTimeout(timer)
  }, [])

  const whatsappNumber = "905555555555"; 
  const waLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent("Merhaba, Haffle Waffle menüsünü görebilir miyim?")}`;

  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-brand-choco selection:text-white font-sans overflow-x-hidden">
      
      <AnimatePresence mode="wait">
        {loading && <Loader />}
      </AnimatePresence>

      <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none">
        <div className="w-[800px] h-[800px] bg-brand-choco/20 rounded-full blur-[120px] opacity-50"></div>
      </div>

      <motion.header 
        initial={{ y: -50, opacity: 0 }}
        animate={!loading ? { y: 0, opacity: 1 } : {}}
        transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
        className="relative z-20 flex justify-between items-center px-8 py-6 max-w-[1440px] mx-auto w-full"
      >
        <div className="text-2xl font-black tracking-tighter text-white">
          HAFFLE<span className="text-brand-choco">WAFFLE</span>.
        </div>
        <nav className="hidden md:flex gap-8 text-sm font-medium tracking-wide text-gray-400">
          <a href="#" className="hover:text-white transition-colors">Lezzetler</a>
          <a href="#" className="hover:text-white transition-colors">Hakkımızda</a>
          <a href="#" className="hover:text-white transition-colors">İletişim</a>
        </nav>
        <a 
          href={waLink} 
          target="_blank"
          rel="noopener noreferrer"
          className="bg-white/10 hover:bg-white/20 text-white px-6 py-2.5 rounded-full text-sm font-semibold backdrop-blur-md transition-all border border-white/5"
        >
          Sipariş Ver
        </a>
      </motion.header>

      <main className="relative z-10 flex flex-col items-center justify-center min-h-[85vh] text-center px-4">
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={!loading ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1.5, delay: 0.6, ease: "easeOut" }}
          className="absolute inset-0 z-0 h-full w-full pointer-events-auto"
        >
          <Canvas shadows camera={{ position: [0, 0, 8], fov: 45 }}>
            <Suspense fallback={null}>
              <ambientLight intensity={0.2} />
              <spotLight position={[5, 10, 5]} angle={0.2} penumbra={1} intensity={2} castShadow color="#ffdcb0" />
              <Environment preset="studio" />
              
              <PresentationControls 
                global 
                config={{ mass: 1, tension: 500 }} 
                rotation={[0, -0.2, 0]} 
                polar={[-0.1, 0.1]} 
                azimuth={[-0.2, 0.2]}
              >
                <Float speed={1.5} rotationIntensity={0.5} floatIntensity={1}>
                  <Hero3DObject />
                </Float>
              </PresentationControls>

              <ContactShadows position={[0, -2.5, 0]} opacity={0.6} scale={15} blur={2} far={4} color="#000000" />
            </Suspense>
          </Canvas>
        </motion.div>

        <div className="relative z-20 pointer-events-none mt-20">
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={!loading ? { y: 0, opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.8, ease: "easeOut" }}
            className="inline-block mb-6 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-md text-xs font-semibold tracking-widest text-brand-choco uppercase"
          >
            Elvankent'in Yeni Nesil Tatlısı
          </motion.div>
          
          <motion.h1 
            initial={{ y: 30, opacity: 0 }}
            animate={!loading ? { y: 0, opacity: 1 } : {}}
            transition={{ duration: 1, delay: 1, ease: [0.16, 1, 0.3, 1] }}
            className="text-6xl md:text-[7rem] font-black tracking-tighter leading-[0.9] mb-8 text-white drop-shadow-2xl"
          >
            Gerçek Waffle.<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-choco to-brand-red">
              Premium Lezzet.
            </span>
          </motion.h1>
          
          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={!loading ? { y: 0, opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 1.2, ease: "easeOut" }}
            className="max-w-xl mx-auto text-lg md:text-xl text-gray-400 font-medium mb-12 leading-relaxed"
          >
            Sıradan menüleri unutun. El yapımı Belçika çikolatası ve 3D teknolojisiyle harmanlanmış eşsiz bir gece kriz çözümü.
          </motion.p>

          <motion.a 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={!loading ? { scale: 1, opacity: 1 } : {}}
            transition={{ duration: 0.5, delay: 1.4, ease: "backOut" }}
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            className="pointer-events-auto inline-flex items-center gap-3 bg-white text-black px-8 py-4 rounded-full font-bold text-lg hover:scale-105 hover:shadow-[0_0_30px_rgba(255,255,255,0.3)] transition-all duration-300"
          >
            <FaWhatsapp size={24} className="text-green-600" />
            WhatsApp'tan Sipariş Ver
          </motion.a>
        </div>
      </main>
      
    </div>
  )
}
