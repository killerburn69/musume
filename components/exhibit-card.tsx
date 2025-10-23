"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import Image from "next/image"

interface ExhibitCardProps {
  id: number
  title: string
  description: string
  image: string
  year: string
}

export function ExhibitCard({ id, title, description, image, year }: ExhibitCardProps) {
  return (
    <Link href={`/exhibit/${id}`}>
      <motion.div
        whileHover={{ y: -12 }}
        transition={{ duration: 0.3, type: "spring", stiffness: 300 }}
        className="group cursor-pointer h-full"
      >
        <div className="relative overflow-hidden rounded-lg bg-card border border-border h-64 mb-4 shadow-md hover:shadow-xl transition-shadow duration-300">
          {/* Image Container */}
          <motion.div
            whileHover={{ scale: 1.08 }}
            transition={{ duration: 0.4, type: "spring", stiffness: 200 }}
            className="w-full h-full relative"
          >
            <Image src={image || "/placeholder.svg"} alt={title} fill className="object-cover" />
            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0 bg-black/40 flex items-center justify-center"
            >
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                whileHover={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.3, type: "spring", stiffness: 300 }}
                className="text-white text-center"
              >
                <p className="text-sm font-semibold">View Exhibit</p>
                <p className="text-xs opacity-75">with 3D Model</p>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Year Badge */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileHover={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute top-4 left-4 bg-accent text-accent-foreground px-3 py-1 rounded-full text-xs font-semibold shadow-lg"
          >
            {year}
          </motion.div>
        </div>

        {/* Content */}
        <motion.div initial={{ opacity: 0.8 }} whileHover={{ opacity: 1 }} transition={{ duration: 0.3 }}>
          <h3 className="text-lg font-bold text-foreground group-hover:text-accent transition-colors duration-300">
            {title}
          </h3>
          <p className="text-sm text-muted-foreground mt-2 line-clamp-2">{description}</p>
        </motion.div>
      </motion.div>
    </Link>
  )
}
