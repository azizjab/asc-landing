'use client'

import React, { useRef, useState, useEffect } from 'react'
import { motion, useInView } from 'framer-motion'
import { Award, Users, BookOpen, TrendingUp } from 'lucide-react'

interface StatItem {
  icon: React.ReactNode
  value: string
  label: string
  suffix?: string
}

const stats: StatItem[] = [
  { icon: <Award className="w-8 h-8" />, value: '100', suffix: '%', label: 'Taux de Réussite' },
  { icon: <Users className="w-8 h-8" />, value: '12', label: 'Élèves par Groupe' },
  { icon: <BookOpen className="w-8 h-8" />, value: '15', suffix: '+', label: 'Années d\'Expérience' },
  { icon: <TrendingUp className="w-8 h-8" />, value: '500', suffix: '+', label: 'Élèves Formés' },
]

function AnimatedCounter({ value, suffix = '' }: { value: string; suffix?: string }) {
  const numValue = parseInt(value)
  const [count, setCount] = useState(0)

  useEffect(() => {
    const duration = 2000
    const steps = 60
    const increment = numValue / steps
    let current = 0

    const timer = setInterval(() => {
      current += increment
      if (current >= numValue) {
        setCount(numValue)
        clearInterval(timer)
      } else {
        setCount(Math.floor(current))
      }
    }, duration / steps)

    return () => clearInterval(timer)
  }, [numValue])

  return (
    <span>
      {count}
      {suffix}
    </span>
  )
}

export default function Stats() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section ref={ref} className="py-20 bg-gradient-to-b from-background to-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="text-center p-6 glass rounded-2xl shadow-soft hover:shadow-xl transition-all"
            >
              <div className="flex justify-center mb-4 text-primary">
                {stat.icon}
              </div>
              <div className="text-4xl md:text-5xl font-display font-bold text-primary mb-2">
                {isInView ? <AnimatedCounter value={stat.value} suffix={stat.suffix} /> : '0'}
              </div>
              <div className="text-background-dark/70 font-body font-medium">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

