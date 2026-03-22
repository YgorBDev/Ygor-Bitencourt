import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { ExternalLink, Github, Terminal, Zap } from 'lucide-react'
import { cn } from '../lib/utils'

const projects = [
  {
    title: 'Y-Connect Pro',
    description: 'Sistema de automação para serviços de entrega com rastreamento em tempo real.',
    tech: ['Next.js', 'Tailwind CSS', 'PostgreSQL', 'Python'],
    github: '#',
    demo: '#',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=600&h=400',
    type: 'Full-Stack'
  },
  {
    title: 'Nexus AI Studio',
    description: 'Interface avançada para gerenciamento de modelos de IA e treinamento de datasets.',
    tech: ['React', 'TypeScript', 'Node.js', 'PyTorch'],
    github: '#',
    demo: '#',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=600&h=400',
    type: 'AI / Machine Learning'
  },
  {
    title: 'SecureFlow Dashboard',
    description: 'Monitoramento de segurança cibernética com alertas inteligentes e relatórios.',
    tech: ['C#', '.NET', 'React', 'RabbitMQ'],
    github: '#',
    demo: '#',
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=600&h=400',
    type: 'Segurança'
  }
]

export default function Projects() {
  const containerRef = useRef<HTMLDivElement>(null)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const cards = containerRef.current?.getElementsByClassName('glow-card') as HTMLCollectionOf<HTMLElement>
    if (!cards) return

    for (const card of cards) {
      const rect = card.getBoundingClientRect(),
        x = e.clientX - rect.left,
        y = e.clientY - rect.top

      card.style.setProperty('--x', `${x}px`)
      card.style.setProperty('--y', `${y}px`)
    }
  }

  return (
    <section id="projetos" className="py-24 bg-bg-dark z-10" onMouseMove={handleMouseMove} ref={containerRef}>
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Projetos <span className="text-gradient">Destaque</span>
            </h2>
            <p className="text-white/60">
              Explore os desafios técnicos que superei e as soluções que construí unindo design e funcionalidade.
            </p>
          </div>
          <motion.div 
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-2 text-brand-primary font-medium hover:text-brand-secondary transition-colors"
          >
            Ver repositórios no GitHub <Github size={20} />
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="glow-card glass overflow-hidden group"
            >
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 opacity-70"
                />
                <div className="absolute inset-0 bg-linear-to-t from-bg-dark to-transparent opacity-60" />
                <div className="absolute top-4 left-4 px-3 py-1 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-xs font-medium">
                  {project.type}
                </div>
              </div>
              
              <div className="p-6 relative z-10">
                <h3 className="text-xl font-bold mb-3">{project.title}</h3>
                <p className="text-white/60 text-sm mb-6 line-clamp-2">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tech.map((t, j) => (
                    <span key={j} className="text-[10px] uppercase tracking-wider font-bold text-brand-primary bg-brand-primary/10 px-2 py-0.5 rounded">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-4">
                  <a href={project.github} className="flex items-center gap-2 text-sm font-medium hover:text-brand-primary transition-colors">
                    <Github size={16} /> Code
                  </a>
                  <a href={project.demo} className="flex items-center gap-2 text-sm font-medium hover:text-brand-primary transition-colors">
                    <ExternalLink size={16} /> Live
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
