'use client'

import React, { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { MapPin, UserCheck, BookOpen, Target, Clock, Award } from 'lucide-react'

interface Feature {
  icon: React.ReactNode
  title: string
  description: string
  colSpan?: string
  rowSpan?: string
}

const features: Feature[] = [
  {
    icon: <MapPin className="w-10 h-10" />,
    title: 'Cadre Prestigieux',
    description: 'Situé au cœur du Lac 3, un environnement calme et propice à l\'apprentissage.',
    colSpan: 'md:col-span-2',
  },
  {
    icon: <UserCheck className="w-10 h-10" />,
    title: 'Suivi Personnalisé',
    description: 'Chaque élève bénéficie d\'un accompagnement sur mesure avec des groupes réduits de 12 élèves maximum.',
    colSpan: 'md:col-span-1',
  },
  {
    icon: <BookOpen className="w-10 h-10" />,
    title: 'Méthodologie Éprouvée',
    description: 'Techniques et stratégies validées par 15+ années d\'expérience pour maîtriser la dissertation et le commentaire.',
    colSpan: 'md:col-span-1',
  },
  {
    icon: <Target className="w-10 h-10" />,
    title: 'Préparation Complète',
    description: 'Couvre tous les aspects : écrit (dissertation, commentaire) et oral avec des simulations d\'épreuves.',
    colSpan: 'md:col-span-2',
  },
  {
    icon: <Clock className="w-10 h-10" />,
    title: 'Flexibilité',
    description: 'Horaires adaptés et stages intensifs pendant les vacances pour une préparation optimale.',
    colSpan: 'md:col-span-1',
  },
  {
    icon: <Award className="w-10 h-10" />,
    title: 'Excellence Garantie',
    description: '100% de taux de réussite grâce à notre expertise et notre engagement envers chaque élève.',
    colSpan: 'md:col-span-1',
  },
]

export default function WhyASC() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="why" ref={ref} className="py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold text-background-dark mb-4">
            Pourquoi Choisir <span className="text-primary">ASC</span> ?
          </h2>
          <p className="text-xl text-background-dark/70 max-w-2xl mx-auto">
            Un centre d'excellence qui allie tradition pédagogique et innovation
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto auto-rows-fr">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.02, y: -5 }}
              className={`${feature.colSpan} ${index === 0 || index === 3 ? 'md:row-span-2' : ''} glass rounded-2xl p-8 shadow-soft hover:shadow-xl transition-all group cursor-pointer`}
            >
              <motion.div
                whileHover={{ rotate: 360, scale: 1.1 }}
                transition={{ duration: 0.5 }}
                className="text-primary mb-4 inline-block"
              >
                {feature.icon}
              </motion.div>
              <h3 className="text-2xl font-display font-bold text-background-dark mb-3">
                {feature.title}
              </h3>
              <p className="text-background-dark/70 font-body leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

