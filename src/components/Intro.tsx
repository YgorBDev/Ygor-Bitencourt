import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const words = [
  'Olá', 'Hello', 'Hola', 'Ciao', 'Salut', "Kon'nichiwa", 'Namaste', 'Ygor Bitencourt'
]

export default function Intro({ onComplete }: { onComplete: () => void }) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (index === words.length - 1) {
      const timeout = setTimeout(onComplete, 2000)
      return () => clearTimeout(timeout)
    }
    const timeout = setTimeout(() => {
      setIndex(i => i + 1)
    }, index === 0 ? 1000 : 150)
    return () => clearTimeout(timeout)
  }, [index])

  return (
    <motion.div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-bg-dark"
      exit={{ opacity: 0, scale: 1.1 }}
      transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
    >
      <AnimatePresence mode="wait">
        <motion.p
          key={words[index]}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
          className="text-4xl md:text-6xl font-bold tracking-tight text-white"
        >
          {words[index]}
          {index === words.length - 1 && (
            <motion.span 
              initial={{ width: 0 }}
              animate={{ width: '100%' }}
              className="block h-1 bg-brand-primary mt-2"
            />
          )}
        </motion.p>
      </AnimatePresence>
      
      <button 
        onClick={onComplete}
        className="absolute bottom-10 right-10 text-white/50 hover:text-white transition-colors text-sm"
      >
        Pular Intro
      </button>
    </motion.div>
  )
}
