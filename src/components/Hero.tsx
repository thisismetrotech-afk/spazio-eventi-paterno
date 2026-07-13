import React from "react";
import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import heroImage from "../assets/images/hero_venue_hall_1783935171667.jpg";

interface HeroProps {
  onExploreClick: () => void;
}

export default function Hero({ onExploreClick }: HeroProps) {
  return (
    <section
      id="hero"
      className="relative w-full h-screen overflow-hidden flex items-center justify-center bg-inchiostro"
    >
      {/* Background Image Container with Ken Burns effect */}
      <div className="absolute inset-0 w-full h-full overflow-hidden">
        <img
          src={heroImage}
          alt="Spazio Eventi Paternò Hall"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover origin-center animate-kenburns scale-105"
        />
        {/* Elegant gradient dark overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-inchiostro via-inchiostro/60 to-inchiostro/40"></div>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-12 text-center text-white flex flex-col items-center">
        {/* Tagline / Location */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-6 flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-white/80 font-medium"
        >
          <span>Paternò</span>
          <span className="w-1.5 h-1.5 rounded-full bg-verde-pino"></span>
          <span>Corso Sicilia</span>
        </motion.div>

        {/* Display Title */}
        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4 }}
          className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-normal tracking-tight leading-[1.05] mb-6"
        >
          Il tuo evento, <br className="hidden sm:block" />
          <span className="italic font-light">senza pensieri.</span>
        </motion.h1>

        {/* Subtitle (one-liner) */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="font-sans text-sm md:text-base text-white/75 max-w-2xl font-light tracking-wide leading-relaxed mb-10"
        >
          Una sala raffinata ed esclusiva interamente dedicata alle tue ricorrenze più importanti, progettata per stupire e accogliere.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
        >
          <a
            id="hero-cta-whatsapp"
            href="https://wa.me/393773945391"
            target="_blank"
            referrerPolicy="no-referrer"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-inchiostro font-sans text-xs uppercase tracking-widest font-semibold hover:bg-verde-pino hover:text-white transition-all duration-300"
          >
            Scrivici su WhatsApp
            <ArrowUpRight className="w-4 h-4" />
          </a>
          <button
            id="hero-cta-explore"
            onClick={onExploreClick}
            className="w-full sm:w-auto px-8 py-4 bg-transparent border border-white/30 text-white font-sans text-xs uppercase tracking-widest font-medium hover:border-white hover:bg-white/5 transition-all duration-300 cursor-pointer"
          >
            Scopri la location
          </button>
        </motion.div>
      </div>

      {/* Decorative Elegant Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 hidden md:flex flex-col items-center gap-2 opacity-50 hover:opacity-100 transition-opacity">
        <span className="text-[9px] uppercase tracking-[0.25em] text-white font-medium">Scorri</span>
        <div className="w-[1px] h-10 bg-gradient-to-b from-white to-transparent"></div>
      </div>
    </section>
  );
}
