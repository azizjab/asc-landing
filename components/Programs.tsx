'use client'

import React, { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { FileText, Mic, Zap, ArrowRight } from 'lucide-react'

interface Program {
  icon: React.ReactNode
  title: string
  description: string
  features: string[]
  color: string
}

const programs: Program[] = [
  {
    icon: <FileText className="w-12 h-12" />,
    title: 'Préparation Écrit',
    description: 'Maîtrisez la dissertation et le commentaire de texte avec des techniques éprouvées.',
    features: [
      'Méthodologie complète',
      'Exercices pratiques',
      'Corrections détaillées',
      'Simulations d\'épreuves',
    ],
    color: 'from-primary to-primary-dark',
  },
  {
    icon: <Mic className="w-12 h-12" />,
    title: 'Coaching Oral',
    description: 'Préparez-vous à l\'oral avec confiance grâce à des simulations et un accompagnement personnalisé.',
    features: [
      'Simulations d\'oral',
      'Gestion du stress',
      'Techniques d\'expression',
      'Feedback personnalisé',
    ],
    color: 'from-secondary to-secondary-light',
  },
  {
    icon: <Zap className="w-12 h-12" />,
    title: 'Stages Intensifs',
    description: 'Accélérez votre préparation avec nos stages intensifs pendant les vacances scolaires.',
    features: [
      'Programme condensé',
      'Révision complète',
      'Boost de confiance',
      'Préparation finale',
    ],
    color: 'from-primary-dark to-primary',
  },
]

export default function Programs() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="programs" ref={ref} className="py-24 bg-gradient-to-b from-white to-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold text-background-dark mb-4">
            Nos <span className="text-primary">Programmes</span>
          </h2>
          <p className="text-xl text-background-dark/70 max-w-2xl mx-auto">
            Des formations complètes adaptées à vos besoins
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {programs.map((program, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              whileHover={{ scale: 1.05, y: -10 }}
              className="glass rounded-2xl p-8 shadow-soft hover:shadow-2xl transition-all group cursor-pointer relative overflow-hidden"
            >
              {/* Gradient overlay on hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${program.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
              
              <div className="relative z-10">
                <motion.div
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                  className="text-primary mb-6 inline-block"
                >
                  {program.icon}
                </motion.div>

                <h3 className="text-2xl font-display font-bold text-background-dark mb-3">
                  {program.title}
                </h3>
                <p className="text-background-dark/70 font-body mb-6 leading-relaxed">
                  {program.description}
                </p>

                <ul className="space-y-3 mb-6">
                  {program.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-background-dark/80 font-body">
                      <span className="text-secondary mt-1">✓</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <motion.a
                  href="#contact"
                  whileHover={{ x: 5 }}
                  className="inline-flex items-center gap-2 text-primary font-semibold group-hover:text-primary-dark transition-colors"
                >
                  En savoir plus
                  <ArrowRight className="w-4 h-4" />
                </motion.a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

