import { motion } from 'framer-motion'
import { CheckCircle2, Layout, Server, Database, Smartphone, Palette } from 'lucide-react'

const skillCategories = [
  {
    title: 'Frontend',
    icon: <Layout className="text-brand-primary" />,
    skills: [
      { name: 'React / Next.js', level: 90 },
      { name: 'TypeScript', level: 85 },
      { name: 'Tailwind CSS', level: 95 },
      { name: 'Framer Motion', level: 80 }
    ]
  },
  {
    title: 'Backend',
    icon: <Server className="text-brand-secondary" />,
    skills: [
      { name: 'Node.js / Express', level: 75 },
      { name: 'Python / Flask', level: 80 },
      { name: 'C# / .NET', level: 70 },
      { name: 'PostgreSQL / MongoDB', level: 85 }
    ]
  },
  {
    title: 'DevOps & AI',
    icon: <Database className="text-brand-accent" />,
    skills: [
      { name: 'Docker / CI/CD', level: 65 },
      { name: 'Google Cloud / AWS', level: 70 },
      { name: 'OpenAI API / LangChain', level: 80 },
      { name: 'Automated Scraping', level: 90 }
    ]
  }
]

export default function Skills() {
  return (
    <section id="habilidades" className="py-24 bg-bg-dark relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-primary/10 rounded-full blur-[120px] -z-10" />
      
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Habilidades & <span className="text-gradient">Competências</span></h2>
          <p className="text-white/60 max-w-2xl mx-auto">
            Constantemente evoluindo e adotando as tecnologias mais modernas para entregar os melhores resultados.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="glass p-8 flex flex-col gap-8"
            >
              <div className="flex items-center gap-4 text-2xl font-bold">
                {category.icon}
                {category.title}
              </div>

              <div className="space-y-6">
                {category.skills.map((skill, j) => (
                  <div key={j}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium text-white/80">{skill.name}</span>
                      <span className="text-xs font-bold text-brand-primary">{skill.level}%</span>
                    </div>
                    <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        transition={{ duration: 1, delay: 0.5 + (j * 0.1) }}
                        viewport={{ once: true }}
                        className="h-full bg-linear-to-r from-brand-primary to-brand-secondary"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
