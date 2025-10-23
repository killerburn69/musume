"use client";

import { motion } from "framer-motion";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import Link from "next/link";
import { useState } from "react";
import { useParams } from "next/navigation";

const exhibitData: Record<
  number,
  {
    title: string;
    year: string;
    description: string;
    longDescription: string;
    sketchfabId: string;
    details: string[];
    relatedExhibits: number[];
  }
> = {
  1: {
    title: "Ancient Egyptian Artifacts",
    year: "3000 BC",
    description:
      "Discover the mysteries of ancient Egypt with rare artifacts and hieroglyphic treasures.",
    longDescription:
      "The ancient Egyptian civilization left behind an incredible legacy of artifacts that reveal their sophisticated understanding of art, architecture, and spirituality. This exhibit showcases some of the most remarkable pieces from the Old Kingdom through the New Kingdom periods.",
    sketchfabId: "b5d78ecd5e62483192d7ccd193bc063b",
    details: [
      "Crafted during the reign of Pharaoh Khufu",
      "Made from limestone and granite",
      "Discovered in the Valley of the Kings",
      "Represents the height of Egyptian craftsmanship",
      "Contains hieroglyphic inscriptions",
      "Over 4,500 years old",
    ],
    relatedExhibits: [4,5,3],
  },
  2: {
    title: "Medieval Armor Collection",
    year: "1400 AD",
    description:
      "Explore the craftsmanship of medieval knights through our extensive armor collection.",
    longDescription:
      "Medieval armor represents one of the most sophisticated achievements in metalworking and engineering. Each piece in this collection tells the story of knights, warfare, and the technological innovations of the Middle Ages.",
    sketchfabId: "a1b2c3d4e5f6g7h8",
    details: [
      "Handcrafted by master armorers",
      "Made from high-quality steel",
      "Weighs approximately 50-60 pounds",
      "Features intricate engravings",
      "Used in major European battles",
      "Preserved for over 600 years",
    ],
    relatedExhibits: [3,5],
  },
  3: {
    title: "Renaissance Sculptures",
    year: "1500 AD",
    description:
      "Experience the beauty and elegance of Renaissance art and sculptural masterpieces.",
    longDescription:
      "The Renaissance period marked a rebirth of classical artistic principles. This collection features sculptures that exemplify the period's emphasis on human form, emotion, and technical mastery.",
    sketchfabId: "049280a05c4a49fca4933ffa2584ab25",
    details: [
      "Created by renowned Renaissance masters",
      "Carved from Carrara marble",
      "Demonstrates anatomical precision",
      "Influenced by classical Greek art",
      "Housed in major European galleries",
      "Represents the height of artistic achievement",
    ],
    relatedExhibits: [2,4],
  },
  4: {
    title: "Ancient Greek Pottery",
    year: "500 BC",
    description:
      "Witness the intricate designs and techniques of ancient Greek ceramic artistry.",
    longDescription:
      "Ancient Greek pottery is renowned for its distinctive black-figure and red-figure techniques. These vessels served both practical and ceremonial purposes, and their decorative designs provide insights into Greek mythology and daily life.",
    sketchfabId: "b0232236c2df44aa8c7e55c1362b18a3",
    details: [
      "Hand-thrown on pottery wheels",
      "Decorated with mythological scenes",
      "Used for storing wine and oil",
      "Features intricate geometric patterns",
      "Discovered in archaeological digs",
      "Over 2,500 years old",
    ],
    relatedExhibits: [1],
  },
  5: {
    title: "Victorian Era Jewelry",
    year: "1800 AD",
    description:
      "Admire the elegance and craftsmanship of Victorian-era jewelry and accessories.",
    longDescription:
      "Victorian jewelry represents an era of opulence and intricate craftsmanship. This collection showcases the finest examples of jewelry design from the reign of Queen Victoria, featuring precious metals and gemstones.",
    sketchfabId: "335732e069d64197b22cf1093900430e",
    details: [
      "Crafted from gold and silver",
      "Set with precious gemstones",
      "Features intricate filigree work",
      "Reflects Victorian aesthetics",
      "Worn by nobility and royalty",
      "Preserved in pristine condition",
    ],
    relatedExhibits: [2, 3],
  },
};

export default function ExhibitPage() {
  const { id } = useParams();
  const exhibit = exhibitData[Number(id)];
  const [isModelLoaded, setIsModelLoaded] = useState(false);

  if (!exhibit) {
    return (
      <main className="min-h-screen bg-background">
        <Navigation />
        <div className="pt-32 pb-20 px-4 text-center">
          <h1 className="text-4xl font-bold text-foreground mb-4">
            Exhibit Not Found
          </h1>
          <Link href="/" className="text-accent hover:underline">
            Return to Home
          </Link>
        </div>
        <Footer />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-card to-background">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, type: "spring", stiffness: 100 }}
            className="mb-8"
          >
            <motion.div
              whileHover={{ x: -4 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <Link
                href="/"
                className="text-accent hover:underline text-sm font-semibold mb-4 inline-block"
              >
                ← Back to Home
              </Link>
            </motion.div>
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-4">
              {exhibit.title}
            </h1>
            <div className="flex items-center gap-4">
              <span className="bg-accent text-accent-foreground px-4 py-2 rounded-full text-sm font-semibold shadow-md">
                {exhibit.year}
              </span>
              <p className="text-muted-foreground text-lg">
                {exhibit.description}
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3D Model Section */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="mb-8"
          >
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Interactive 3D Model
            </h2>
            <p className="text-muted-foreground mb-6">
              Explore this artifact from every angle. Use your mouse to rotate,
              scroll to zoom, and right-click to pan.
            </p>
          </motion.div>

          {/* Sketchfab Embed */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, type: "spring", stiffness: 100 }}
            viewport={{ once: true }}
            className="relative w-full bg-card rounded-lg overflow-hidden border border-border shadow-lg"
            style={{ aspectRatio: "16 / 9" }}
          >
            <div className="sketchfab-embed-wrapper">
              {" "}
              <iframe
                title="Tu Duc's Tomb - Stele Building (CyArk Dataset)"
                frameBorder="0"
                allowFullScreen
                allow="autoplay; fullscreen; xr-spatial-tracking"
                xr-spatial-tracking
                execution-while-out-of-viewport
                execution-while-not-rendered
                web-share
                src={`https://sketchfab.com/models/${exhibit.sketchfabId}/embed`}
                height={900}
                className="w-full h-[800px]"
              >
                {/* */}
              </iframe>
              <p
                style={{
                  fontSize: 13,
                  fontWeight: "normal",
                  margin: 5,
                  color: "#4A4A4A",
                }}
              >
                <a
                  href={`https://sketchfab.com/3d-models/tu-ducs-tomb-stele-building-cyark-dataset-${exhibit.sketchfabId}?utm_medium=embed&utm_campaign=share-popup&utm_content=${exhibit.sketchfabId}`}
                  target="_blank"
                  rel="nofollow"
                  style={{ fontWeight: "bold", color: "#1CAAD9" }}
                >
                  {" "}
                  Tu Duc's Tomb - Stele Building (CyArk Dataset){" "}
                </a>{" "}
                by{" "}
                <a
                  href={`https://sketchfab.com/vashar?utm_medium=embed&utm_campaign=share-popup&utm_content=${exhibit.sketchfabId}`}
                  target="_blank"
                  rel="nofollow"
                  style={{ fontWeight: "bold", color: "#1CAAD9" }}
                >
                  {" "}
                  Vasilis Haroupas{" "}
                </a>{" "}
                on{" "}
                <a
                  href={`https://sketchfab.com?utm_medium=embed&utm_campaign=share-popup&utm_content=${exhibit.sketchfabId}`}
                  target="_blank"
                  rel="nofollow"
                  style={{ fontWeight: "bold", color: "#1CAAD9" }}
                >
                  Sketchfab
                </a>
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Details Section */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-card border-y border-border">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {/* Description */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, type: "spring", stiffness: 100 }}
              viewport={{ once: true }}
              className="md:col-span-2"
            >
              <h2 className="text-3xl font-bold text-foreground mb-6">
                About This Artifact
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                {exhibit.longDescription}
              </p>
              <div className="space-y-3">
                {exhibit.details.map((detail, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.3,
                      delay: index * 0.05,
                      type: "spring",
                      stiffness: 200,
                    }}
                    viewport={{ once: true }}
                    className="flex items-start gap-3 hover:translate-x-1 transition-transform"
                  >
                    <span className="text-accent font-bold mt-1">◆</span>
                    <p className="text-foreground">{detail}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Sidebar */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, type: "spring", stiffness: 100 }}
              viewport={{ once: true }}
              className="bg-background rounded-lg p-6 border border-border h-fit shadow-md hover:shadow-lg transition-shadow"
            >
              <h3 className="text-xl font-bold text-foreground mb-4">
                Quick Facts
              </h3>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Period</p>
                  <p className="font-semibold text-foreground">
                    {exhibit.year}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Status</p>
                  <p className="font-semibold text-accent">On Display</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">
                    Condition
                  </p>
                  <p className="font-semibold text-foreground">Excellent</p>
                </div>
                <motion.button
                  whileHover={{
                    scale: 1.05,
                    boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
                  }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="w-full mt-6 px-4 py-3 bg-accent text-accent-foreground font-semibold rounded-lg hover:shadow-lg transition-shadow"
                >
                  Learn More
                </motion.button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Related Exhibits */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-foreground mb-8"
          >
            Related Exhibits
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {exhibit.relatedExhibits.map((relatedId, index) => {
              const relatedExhibit = exhibitData[relatedId];
              return (
                <motion.div
                  key={relatedId}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.1,
                    type: "spring",
                    stiffness: 100,
                  }}
                  viewport={{ once: true }}
                >
                  <Link href={`/exhibit/${relatedId}`}>
                    <motion.div
                      whileHover={{
                        y: -6,
                        boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
                      }}
                      transition={{ type: "spring", stiffness: 300 }}
                      className="group cursor-pointer p-6 bg-card rounded-lg border border-border hover:border-accent transition-colors"
                    >
                      <h3 className="text-xl font-bold text-foreground group-hover:text-accent transition-colors mb-2">
                        {relatedExhibit.title}
                      </h3>
                      <p className="text-sm text-muted-foreground mb-4">
                        {relatedExhibit.description}
                      </p>
                      <motion.span
                        className="text-accent font-semibold text-sm inline-block"
                        whileHover={{ x: 4 }}
                        transition={{ type: "spring", stiffness: 300 }}
                      >
                        Explore →
                      </motion.span>
                    </motion.div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
