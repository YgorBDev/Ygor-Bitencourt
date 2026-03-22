import { motion } from 'framer-motion'
import { Mail, MessageSquare, Instagram, Linkedin, Github } from 'lucide-react'

const socialLinks = [
  { icon: <Linkedin size={24} />, name: 'LinkedIn', url: '#', color: '#0077B5' },
  { icon: <Github size={24} />, name: 'GitHub', url: '#', color: '#181717' },
  { icon: <Instagram size={24} />, name: 'Instagram', url: '#', color: '#E4405F' },
  { icon: <MessageSquare size={24} />, name: 'WhatsApp', url: '#', color: '#25D366' },
  { icon: <Mail size={24} />, name: 'Email', url: '#', color: '#D44638' }
]

export default function Contact() {
  return (
    <section id="contato" className="py-24 bg-bg-dark relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 italic">Conecte-se <span className="text-gradient">Comigo</span></h2>
          <p className="text-white/60 max-w-lg mx-auto">
            Estou sempre aberto a novas oportunidades e parcerias inovadoras. Vamos conversar?
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 max-w-5xl mx-auto">
          {socialLinks.map((link, i) => (
            <motion.a
              key={i}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
              viewport={{ once: true }}
              className="glass p-6 flex flex-col items-center gap-4 group transition-all"
            >
              <div 
                className="w-12 h-12 rounded-full flex items-center justify-center transition-all bg-white/5 border border-white/10 group-hover:scale-110 group-hover:border-white/20"
                style={{ color: link.color }}
              >
                {link.icon}
              </div>
              <span className="text-sm font-bold tracking-wider">{link.name}</span>
            </motion.a>
          ))}
        </div>

        <div className="mt-24 text-center">
            <div className="inline-flex glass p-1 gap-2 rounded-full overflow-hidden border border-white/5 bg-white/5 backdrop-blur-3xl group">
                <input 
                    type="email" 
                    placeholder="Seu email..." 
                    className="bg-transparent px-6 py-3 text-sm focus:outline-none w-64 md:w-80"
                />
                <button className="px-6 py-3 rounded-full bg-brand-primary font-bold text-sm hover:bg-brand-secondary transition-all">
                    Enviar
                </button>
            </div>
        </div>
      </div>
    </section>
  )
}
