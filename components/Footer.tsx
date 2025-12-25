'use client'

import { motion } from 'framer-motion'
import { Facebook, Instagram, Linkedin, Mail } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const socialLinks = [
    { icon: <Facebook className="w-5 h-5" />, href: '#', label: 'Facebook' },
    { icon: <Instagram className="w-5 h-5" />, href: '#', label: 'Instagram' },
    { icon: <Linkedin className="w-5 h-5" />, href: '#', label: 'LinkedIn' },
    { icon: <Mail className="w-5 h-5" />, href: 'mailto:contact@asc.tn', label: 'Email' },
  ]

  return (
    <footer className="bg-background-dark text-white py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-display font-bold mb-4">ASC</h3>
            <p className="text-white/70 font-body mb-4">
              Académie Sacré Cœur - Centre d'excellence pour la préparation du Bac Français à Tunis.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  whileHover={{ scale: 1.2, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-2 bg-white/10 rounded-lg hover:bg-primary transition-colors"
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Liens rapides</h4>
            <ul className="space-y-2 font-body">
              <li>
                <a href="#home" className="text-white/70 hover:text-secondary transition-colors">
                  Accueil
                </a>
              </li>
              <li>
                <a href="#why" className="text-white/70 hover:text-secondary transition-colors">
                  Pourquoi ASC
                </a>
              </li>
              <li>
                <a href="#programs" className="text-white/70 hover:text-secondary transition-colors">
                  Programmes
                </a>
              </li>
              <li>
                <a href="#contact" className="text-white/70 hover:text-secondary transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 font-body text-white/70">
              <li>Lac 3, Tunis</li>
              <li>Tunisie</li>
              <li>
                <a href="mailto:contact@asc.tn" className="hover:text-secondary transition-colors">
                  contact@asc.tn
                </a>
              </li>
              <li>
                <a href="tel:+216XXXXXXXXX" className="hover:text-secondary transition-colors">
                  +216 XX XXX XXX
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-white/10 pt-8 text-center">
          <p className="text-white/70 font-body">
            © {currentYear} Académie Sacré Cœur. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  )
}

