import { motion } from 'framer-motion'
import { Briefcase, GraduationCap } from 'lucide-react'

const education = [
  {
    title: 'Bacharelado em Ciência da Computação',
    institution: 'Universidade Federal de Tecnologia (UFT)',
    period: '2023 - 2027',
    description: 'Foco em algoritmos, inteligência artificial e engenharia de software.'
  },
  {
    title: 'Técnico em Informática',
    institution: 'Instituto Federal (IF)',
    period: '2019 - 2022',
    description: 'Base sólida em programação e redes.'
  }
]

const experience = [
  {
    title: 'Desenvolvedor Full-Stack Pleno',
    company: 'BitConnect Solutions',
    period: '2024 - Presente',
    description: 'Liderando o desenvolvimento de interfaces reativas e microsserviços escaláveis.'
  },
  {
    title: 'AI Engineer / Freelancer',
    company: 'Projetos Globais',
    period: '2022 - 2024',
    description: 'Especializado na integração de LLMs e automação de processos via APIs de IA.'
  }
]

export default function Experience() {
  return (
    <section id="experiencia" className="py-24 bg-bg-dark relative">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row gap-12">
          {/* Education Section */}
          <div className="flex-1">
            <div className="flex items-center gap-4 mb-12">
              <GraduationCap className="text-brand-primary" size={32} />
              <h2 className="text-3xl font-bold italic">Formação <span className="text-gradient">Acadêmica</span></h2>
            </div>
            
            <div className="space-y-12 pl-6 border-l border-white/10 relative">
              {education.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="relative group"
                >
                  <div className="absolute -left-10 top-2 w-8 h-8 rounded-full bg-bg-dark border border-brand-primary flex items-center justify-center group-hover:bg-brand-primary transition-colors">
                    <div className="w-2 h-2 rounded-full bg-brand-primary group-hover:bg-white" />
                  </div>
                  <div className="text-sm font-bold text-brand-primary mb-2">{item.period}</div>
                  <h3 className="text-xl font-bold mb-1">{item.title}</h3>
                  <div className="text-white/80 font-medium mb-3 italic">{item.institution}</div>
                  <p className="text-white/60 text-sm leading-relaxed">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Professional Experience Section */}
          <div className="flex-1">
            <div className="flex items-center gap-4 mb-12">
              <Briefcase className="text-brand-secondary" size={32} />
              <h2 className="text-3xl font-bold italic">Experiência <span className="text-gradient">Profissional</span></h2>
            </div>

            <div className="space-y-12 pl-6 border-l border-white/10 relative">
              {experience.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="relative group"
                >
                  <div className="absolute -left-10 top-2 w-8 h-8 rounded-full bg-bg-dark border border-brand-secondary flex items-center justify-center group-hover:bg-brand-secondary transition-colors">
                    <div className="w-2 h-2 rounded-full bg-brand-secondary group-hover:bg-white" />
                  </div>
                  <div className="text-sm font-bold text-brand-secondary mb-2">{item.period}</div>
                  <h3 className="text-xl font-bold mb-1">{item.title}</h3>
                  <div className="text-white/80 font-medium mb-3 italic">{item.company}</div>
                  <p className="text-white/60 text-sm leading-relaxed">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
