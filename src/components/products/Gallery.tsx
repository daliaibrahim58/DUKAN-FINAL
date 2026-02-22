// Gallery.tsx
'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { useState } from 'react'
import { ZoomIn, ChevronLeft, ChevronRight } from 'lucide-react'

export function Gallery({ images }: { images: string[] }) {
  const [selected, setSelected] = useState(0)

  const nextImage = () => {
    setSelected((prev) => (prev === images.length - 1 ? 0 : prev + 1))
  }

  const prevImage = () => {
    setSelected((prev) => (prev === 0 ? images.length - 1 : prev - 1))
  }

  return (
    <motion.div 
      className="ml-24 w-[40%] space-y-4"
      initial={{ opacity: 0, y: 10 }} 
      animate={{ opacity: 1, y: 0 }} 
      transition={{ duration: 0.4 }}
    >
      <div className="relative w-[90%] h-[400px] rounded-xl overflow-hidden border-2 border-blue-100 shadow-lg">
        <Image
          src={images[selected]}
          alt="Product Image"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-blue-950/10 to-transparent" />
        <button 
          onClick={prevImage}
          className="absolute left-2 top-1/2 -translate-y-1/2 bg-blue-900/80 text-white p-1 rounded-full hover:bg-blue-900 transition-all"
        >
          <ChevronLeft size={24} />
        </button>
        <button 
          onClick={nextImage}
          className="absolute right-2 top-1/2 -translate-y-1/2 bg-blue-900/80 text-white p-1 rounded-full hover:bg-blue-900 transition-all"
        >
          <ChevronRight size={24} />
        </button>
        <div className="absolute bottom-2 right-2 bg-blue-900 text-white px-2 py-1 rounded-md text-xs flex items-center gap-1">
          <ZoomIn size={14} />
          <span>Zoom</span>
        </div>
      </div>
      <div className="flex gap-3">
        {images.map((src, idx) => (
          <motion.div 
            key={idx}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`relative w-16 h-16 rounded-lg overflow-hidden border-2 cursor-pointer transition-all ${
              selected === idx ? 'border-blue-900 scale-105' : 'border-gray-200 hover:border-blue-400'
            }`}
            onClick={() => setSelected(idx)}
          >
            <Image src={src} alt="Thumb" fill className="object-cover" />
            {selected === idx && (
              <div className="absolute inset-0 bg-blue-900/30" />
            )}
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}