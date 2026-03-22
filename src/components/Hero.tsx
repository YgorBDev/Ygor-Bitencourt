import { motion } from 'framer-motion'
import { Code2, Cpu, Globe, Layers, Rocket, Smartphone } from 'lucide-react'
import avatar from '../assets/avatar.png'

const orbitIcons = [
  { Icon: Code2, delay: 0, color: '#7000ff' },
  { Icon: Cpu, delay: 4, color: '#d100d1' },
  { Icon: Globe, delay: 8, color: '#ff0055' },
  { Icon: Layers, delay: 12, color: '#7000ff' },
  { Icon: Rocket, delay: 16, color: '#d100d1' },
]

export default function Hero() {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Particles Placeholder */}
      <div className="absolute inset-0 z-0 opacity-20">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full"
            initial={{ 
              x: Math.random() * 100 + '%', 
              y: Math.random() * 100 + '%',
              opacity: Math.random()
            }}
            animate={{ 
              y: ['0%', '100%'],
              opacity: [0, 1, 0]
             }}
            transition={{ 
              duration: 5 + Math.random() * 10, 
              repeat: Infinity,
              ease: "linear"
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center z-10">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-block px-4 py-1.5 rounded-full border border-brand-primary/30 bg-brand-primary/10 text-brand-primary text-sm font-medium mb-6"
          >
            Disponível para novos projetos
          </motion.div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Transformando ideias em <span className="text-gradient">soluções reais</span>
          </h1>
          <p className="text-lg text-white/60 mb-8 max-w-lg">
            Olá, eu sou o <strong>Ygor Bitencourt</strong>. <br />
            Desenvolvedor Full-Stack focado em criar experiências digitais seguras, rápidas e visualmente impactantes.
          </p>
          
          <div className="flex flex-wrap gap-4">
            <button className="px-8 py-3 rounded-full bg-brand-primary hover:bg-brand-primary/80 transition-all font-medium flex items-center gap-2 group">
              Ver Projetos
              <Rocket size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </button>
            <button className="px-8 py-3 rounded-full border border-white/10 hover:bg-white/5 transition-all font-medium">
              Entrar em contato
            </button>
          </div>
        </motion.div>

        <div className="relative flex justify-center items-center h-[500px]">
          {/* Central Image with Glow */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="relative z-10 w-64 h-64 md:w-80 md:h-80 rounded-full border-4 border-brand-primary/20 p-2 bg-bg-dark"
          >
            <div className="absolute inset-0 rounded-full bg-brand-primary blur-[80px] opacity-20 animate-pulse" />
            <img 
              src={avatar} 
              alt="Ygor Bitencourt" 
              className="w-full h-full object-cover rounded-full"
            />
          </motion.div>

          {/* Orbiting Icons */}
          {orbitIcons.map((item, i) => (
            <motion.div
              key={i}
              className="absolute z-20"
              initial={{ rotate: i * (360 / orbitIcons.length) }}
              animate={{ rotate: i * (360 / orbitIcons.length) + 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              style={{ width: '100%', height: '100%' }}
            >
              <div 
                className="absolute left-1/2 -translate-x-1/2 -top-6 p-3 glass text-white shadow-lg shadow-brand-primary/20"
                style={{ top: '10%' }}
              >
                <item.Icon size={24} color={item.color} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
