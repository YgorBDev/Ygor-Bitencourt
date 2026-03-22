import { useState, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Contact from './components/Contact'
import Intro from './components/Intro'

function App() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Prevent scrolling during intro
    if (loading) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'auto'
    }
  }, [loading])

  return (
    <div className="relative overflow-x-hidden min-h-screen">
      <AnimatePresence mode="wait">
        {loading ? (
          <Intro onComplete={() => setLoading(false)} key="intro" />
        ) : (
          <motion.main 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
            key="main"
            className="z-10 relative"
          >
            <Navbar />
            <Hero />
            <AboutSection />
            <Projects />
            <Skills />
            <Experience />
            <Contact />
            
            <footer className="py-12 border-t border-white/5 text-center text-white/30 text-sm italic font-medium">
              &copy; {new Date().getFullYear()} Ygor Bitencourt. Todos os direitos reservados.
            </footer>
          </motion.main>
        )}
      </AnimatePresence>
    </div>
  )
}

function AboutSection() {
    return (
        <section id="sobre" className="py-24 bg-bg-dark relative">
            <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="relative"
                >
                    <div className="absolute -inset-4 bg-brand-primary/20 blur-2xl rounded-3xl -z-10" />
                    <div className="glass p-8 rotate-3 transition-transform hover:rotate-0 duration-500">
                        <img 
                            src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=600" 
                            className="rounded-xl grayscale hover:grayscale-0 transition-all duration-700 w-full h-[400px] object-cover"
                            alt="Sobre o Ygor" 
                        />
                    </div>
                </motion.div>
                
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-4xl font-bold mb-8 italic">Sobre <span className="text-gradient">Mim</span></h2>
                    <div className="space-y-6 text-white/70 text-lg leading-relaxed font-medium">
                        <p>
                            Sou apaixonado por tecnologia desde o primeiro contato com o código. Hoje, como desenvolvedor Full-Stack, foco em criar sistemas que não apenas funcionam, mas que proporcionam experiências extraordinárias.
                        </p>
                        <p>
                            Minha abordagem combina o rigor da engenharia de software com a criatividade do design moderno. Atualmente, estou focado em expandir as fronteiras da Web com soluções de IA e interfaces dinâmicas.
                        </p>
                        <ul className="grid grid-cols-2 gap-4 text-sm font-bold uppercase tracking-widest text-brand-primary">
                            <li className="flex items-center gap-2">• Automação</li>
                            <li className="flex items-center gap-2">• UX Design</li>
                            <li className="flex items-center gap-2">• IA Generativa</li>
                            <li className="flex items-center gap-2">• Full-Stack</li>
                        </ul>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}

export default App
