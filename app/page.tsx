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

export default function Home() {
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
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
            className="text-center lg:text-left"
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
              Explore Timeless <span className="text-accent">Artifacts</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto lg:mx-0 text-balance"
            >
              Step into history with our interactive 3D museum experience.
              Discover rare artifacts and historical treasures from around the
              world.
            </motion.p>

            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex justify-center lg:justify-start mt-10"
            >
              <motion.button
                whileHover={{
                  scale: 1.08,
                  boxShadow: "0 20px 50px rgba(0,0,0,0.15)",
                }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="px-8 py-4 bg-accent text-accent-foreground font-semibold rounded-lg hover:shadow-lg transition-shadow"
              >
                Start Exploring
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Right Image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.2,
              type: "spring",
              stiffness: 100,
            }}
            className="relative w-full h-80 md:h-[500px] rounded-2xl overflow-hidden shadow-2xl"
          >
            <motion.img
              src="https://images.pexels.com/photos/1674049/pexels-photo-1674049.jpeg"
              alt="Museum interior with ancient artifacts"
              className="object-cover w-full h-full"
              initial={{ scale: 1.1 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
            />

            {/* Floating Glow */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-transparent"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.5 }}
            />
          </motion.div>
        </div>
      </section>

      {/* Exhibits Section */}
      <section id="exhibits" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Featured Exhibits
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Explore our curated collection of historical artifacts with
              interactive 3D models
            </p>
          </motion.div>

          {/* Exhibits Grid */}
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

      {/* About Section */}
      <section
        id="about"
        className="py-20 px-4 sm:px-6 lg:px-8 bg-card border-y border-border"
      >
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, type: "spring", stiffness: 100 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold text-foreground mb-6">
                About Our Museum
              </h2>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                Our museum is dedicated to preserving and showcasing the world's
                most remarkable historical artifacts. With cutting-edge 3D
                technology, we bring history to life in ways never before
                possible.
              </p>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Each exhibit features interactive 3D models that allow you to
                explore artifacts from every angle, providing an immersive
                educational experience.
              </p>
              <motion.button
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
                }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="px-6 py-3 bg-primary text-primary-foreground font-semibold rounded-lg hover:shadow-lg transition-shadow"
              >
                Learn More
              </motion.button>
            </motion.div>

            {/* Right Image */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, type: "spring", stiffness: 100 }}
              viewport={{ once: true }}
              className="relative h-96 rounded-lg overflow-hidden bg-gradient-to-br from-accent/20 to-primary/20 shadow-lg"
            >
              <motion.div
                animate={{ y: [0, -15, 0] }}
                transition={{
                  duration: 4,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                }}
                className="w-full h-full flex items-center justify-center text-6xl"
              >
                <motion.img
                  src="https://images.pexels.com/photos/16037756/pexels-photo-16037756.jpeg"
                  alt="Museum interior with ancient artifacts"
                  className="object-cover w-full h-full"
                  initial={{ scale: 1.1 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 1.2, ease: "easeOut" }}
                />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-foreground mb-6">
              Get In Touch
            </h2>
            <p className="text-muted-foreground mb-8 text-lg">
              Have questions about our exhibits? We'd love to hear from you.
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
              Contact Us
            </motion.button>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
