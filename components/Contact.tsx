'use client'

import React, { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { MapPin, Phone, Mail, Send } from 'lucide-react'

export default function Contact() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission here
    console.log('Form submitted:', formData)
    alert('Merci pour votre message ! Nous vous contacterons bientôt.')
    setFormData({ name: '', email: '', phone: '', message: '' })
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  return (
    <section id="contact" ref={ref} className="py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold text-background-dark mb-4">
            Contactez-<span className="text-primary">nous</span>
          </h2>
          <p className="text-xl text-background-dark/70 max-w-2xl mx-auto">
            Prêt à commencer votre parcours vers l'excellence ? Prenez contact avec nous
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass rounded-2xl p-8 shadow-soft"
          >
            <h3 className="text-2xl font-display font-bold text-background-dark mb-6">
              Envoyez-nous un message
            </h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-background-dark/70 font-medium mb-2">
                  Nom complet
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-background-dark/20 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all bg-white"
                  placeholder="Votre nom"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-background-dark/70 font-medium mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-background-dark/20 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all bg-white"
                  placeholder="votre.email@example.com"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-background-dark/70 font-medium mb-2">
                  Téléphone
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-background-dark/20 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all bg-white"
                  placeholder="+216 XX XXX XXX"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-background-dark/70 font-medium mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 rounded-lg border border-background-dark/20 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all bg-white resize-none"
                  placeholder="Votre message..."
                />
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full px-6 py-4 bg-gradient-to-r from-primary to-primary-dark text-white rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2"
              >
                Envoyer le message
                <Send className="w-5 h-5" />
              </motion.button>
            </form>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-6"
          >
            <div className="glass rounded-2xl p-8 shadow-soft">
              <h3 className="text-2xl font-display font-bold text-background-dark mb-6">
                Informations de contact
              </h3>

              <div className="space-y-6">
                <motion.div
                  whileHover={{ x: 5 }}
                  className="flex items-start gap-4"
                >
                  <div className="p-3 bg-primary/10 rounded-lg text-primary">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-background-dark mb-1">Adresse</h4>
                    <p className="text-background-dark/70">
                      Lac 3, Tunis<br />
                      Tunisie
                    </p>
                  </div>
                </motion.div>

                <motion.a
                  href="tel:+216XXXXXXXXX"
                  whileHover={{ x: 5 }}
                  className="flex items-start gap-4 cursor-pointer"
                >
                  <div className="p-3 bg-primary/10 rounded-lg text-primary">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-background-dark mb-1">Téléphone</h4>
                    <p className="text-background-dark/70">+216 XX XXX XXX</p>
                  </div>
                </motion.a>

                <motion.a
                  href="mailto:contact@asc.tn"
                  whileHover={{ x: 5 }}
                  className="flex items-start gap-4 cursor-pointer"
                >
                  <div className="p-3 bg-primary/10 rounded-lg text-primary">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-background-dark mb-1">Email</h4>
                    <p className="text-background-dark/70">contact@asc.tn</p>
                  </div>
                </motion.a>
              </div>
            </div>

            {/* Map placeholder */}
            <div className="glass rounded-2xl p-8 shadow-soft h-64 flex items-center justify-center">
              <div className="text-center text-background-dark/50">
                <MapPin className="w-12 h-12 mx-auto mb-2 text-primary/30" />
                <p className="font-body">Carte interactive</p>
                <p className="text-sm">Lac 3, Tunis</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

