"use client";

import { motion } from "framer-motion";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { ExhibitCard } from "@/components/exhibit-card";

const exhibits = [
  {
    id: 1,
    title: "Ancient Egyptian Artifacts",
    description:
      "Discover the mysteries of ancient Egypt with rare artifacts and hieroglyphic treasures.",
    image: "/ancient-egyptian-artifacts-museum.jpg",
    year: "3000 BC",
  },
  {
    id: 2,
    title: "Medieval Armor Collection",
    description:
      "Explore the craftsmanship of medieval knights through our extensive armor collection.",
    image: "/medieval-armor-knight-museum.jpg",
    year: "1400 AD",
  },
  {
    id: 3,
    title: "Renaissance Sculptures",
    description:
      "Experience the beauty and elegance of Renaissance art and sculptural masterpieces.",
    image: "/renaissance-sculpture-art-museum.jpg",
    year: "1500 AD",
  },
  {
    id: 4,
    title: "Ancient Greek Pottery",
    description:
      "Witness the intricate designs and techniques of ancient Greek ceramic artistry.",
    image: "/ancient-greek-pottery-vase-museum.jpg",
    year: "500 BC",
  },
  {
    id: 5,
    title: "Victorian Era Jewelry",
    description:
      "Admire the elegance and craftsmanship of Victorian-era jewelry and accessories.",
    image: "/victorian-jewelry-museum.jpg",
    year: "1800 AD",
  },
];

export default function ExhibitsPage() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.2,
      },
    },
  };

  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-card to-background">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
            className="text-center mb-16"
          >
            <motion.h1
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                duration: 0.8,
                delay: 0.1,
                type: "spring",
                stiffness: 100,
              }}
              className="text-5xl md:text-7xl font-bold text-foreground mb-6 text-balance"
            >
              Our <span className="text-accent">Exhibits</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-balance"
            >
              Explore our complete collection of historical artifacts with
              interactive 3D models. Each exhibit tells a unique story from
              across the centuries.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Exhibits Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {exhibits.map((exhibit) => (
              <motion.div
                key={exhibit.id}
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: {
                      duration: 0.6,
                      type: "spring",
                      stiffness: 100,
                    },
                  },
                }}
              >
                <ExhibitCard {...exhibit} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-card border-t border-border">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-foreground mb-6">
              Ready to Explore?
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              Click on any exhibit to view the interactive 3D model and learn
              more about the artifact.
            </p>
            <motion.button
              whileHover={{
                scale: 1.08,
                boxShadow: "0 20px 50px rgba(0,0,0,0.15)",
              }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="px-8 py-4 bg-accent text-accent-foreground font-semibold rounded-lg hover:shadow-lg transition-shadow"
            >
              Visit Museum
            </motion.button>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
