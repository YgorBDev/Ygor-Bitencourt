import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Rocket } from 'lucide-react'
import { cn } from '../lib/utils'

const links = [
  { name: 'Início', href: '#inicio' },
  { name: 'Projetos', href: '#projetos' },
  { name: 'Habilidades', href: '#habilidades' },
  { name: 'Experiência', href: '#experiencia' },
  { name: 'Contato', href: '#contato' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav 
      className={cn(
        "fixed top-0 left-0 w-full z-40 transition-all duration-300 px-6 py-4",
        scrolled ? "bg-bg-dark/80 backdrop-blur-md border-b border-white/10" : "bg-transparent"
      )}
    >
      <div className="container mx-auto flex justify-between items-center">
        <motion.a 
          href="#inicio"
          className="text-2xl font-black italic flex items-center gap-2 group"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <div className="w-10 h-10 rounded-xl bg-brand-primary flex items-center justify-center group-hover:bg-brand-secondary transition-colors group-hover:scale-110">
            <Rocket size={20} className="text-white fill-white/20" />
          </div>
          <span className="text-gradient">YB.</span>
        </motion.a>

        <div className="hidden md:flex items-center gap-8">
          {links.map((link, i) => (
            <motion.a
              key={i}
              href={link.href}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="text-sm font-bold uppercase tracking-widest text-white/70 hover:text-white transition-colors relative group"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-primary group-hover:w-full transition-all duration-300" />
            </motion.a>
          ))}
          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="px-6 py-2 rounded-full border border-brand-primary/50 text-brand-primary hover:bg-brand-primary hover:text-white transition-all text-sm font-bold uppercase tracking-widest"
          >
            Currículo
          </motion.button>
        </div>

        <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass mt-4 p-6 flex flex-col gap-6"
          >
            {links.map((link, i) => (
                <a 
                    key={i} 
                    href={link.href} 
                    onClick={() => setIsOpen(false)}
                    className="text-lg font-bold uppercase tracking-widest text-white/70 hover:text-white transition-colors"
                >
                    {link.name}
                </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
