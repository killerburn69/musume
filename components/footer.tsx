"use client"

import { motion } from "framer-motion"
import Link from "next/link"

export function Footer() {
  const currentYear = new Date().getFullYear()

  const footerLinks = [
    { label: "Privacy", href: "#" },
    { label: "Terms", href: "#" },
    { label: "Contact", href: "#" },
    { label: "Social", href: "#" },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4 },
    },
  }

  return (
    <footer className="bg-primary text-primary-foreground py-12 border-t border-border shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8"
        >
          {/* Brand */}
          <motion.div variants={itemVariants}>
            <h3 className="text-xl font-bold mb-2">◆ Museum</h3>
            <p className="text-sm opacity-75">Exploring history through interactive 3D experiences</p>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={itemVariants}>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <motion.div whileHover={{ x: 4 }} transition={{ type: "spring", stiffness: 300 }}>
                  <Link href="/" className="hover:text-accent transition-colors">
                    Home
                  </Link>
                </motion.div>
              </li>
              <li>
                <motion.div whileHover={{ x: 4 }} transition={{ type: "spring", stiffness: 300 }}>
                  <Link href="/#exhibits" className="hover:text-accent transition-colors">
                    Exhibits
                  </Link>
                </motion.div>
              </li>
              <li>
                <motion.div whileHover={{ x: 4 }} transition={{ type: "spring", stiffness: 300 }}>
                  <Link href="/#about" className="hover:text-accent transition-colors">
                    About
                  </Link>
                </motion.div>
              </li>
            </ul>
          </motion.div>

          {/* Exhibits */}
          <motion.div variants={itemVariants}>
            <h4 className="font-semibold mb-4">Exhibits</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <motion.div whileHover={{ x: 4 }} transition={{ type: "spring", stiffness: 300 }}>
                  <Link href="/exhibit/1" className="hover:text-accent transition-colors">
                    Ancient Artifacts
                  </Link>
                </motion.div>
              </li>
              <li>
                <motion.div whileHover={{ x: 4 }} transition={{ type: "spring", stiffness: 300 }}>
                  <Link href="/exhibit/2" className="hover:text-accent transition-colors">
                    Medieval Treasures
                  </Link>
                </motion.div>
              </li>
              <li>
                <motion.div whileHover={{ x: 4 }} transition={{ type: "spring", stiffness: 300 }}>
                  <Link href="/exhibit/3" className="hover:text-accent transition-colors">
                    Renaissance Art
                  </Link>
                </motion.div>
              </li>
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div variants={itemVariants}>
            <h4 className="font-semibold mb-4">Contact</h4>
            <p className="text-sm opacity-75">Email: info@museum.com</p>
            <p className="text-sm opacity-75">Phone: +1 (555) 123-4567</p>
          </motion.div>
        </motion.div>

        {/* Footer Bottom */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          viewport={{ once: true }}
          className="border-t border-primary-foreground/20 pt-8 flex flex-col md:flex-row justify-between items-center text-sm opacity-75"
        >
          <p>&copy; {currentYear} Museum. All rights reserved.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            {footerLinks.map((link) => (
              <motion.div key={link.href} whileHover={{ y: -2 }} transition={{ type: "spring", stiffness: 300 }}>
                <Link href={link.href} className="hover:text-accent transition-colors">
                  {link.label}
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </footer>
  )
}
