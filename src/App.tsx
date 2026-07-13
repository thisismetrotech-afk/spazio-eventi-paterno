import React from "react";
import { motion } from "motion/react";

import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import VisualBreak from "./components/VisualBreak";
import Services from "./components/Services";
import Location from "./components/Location";
import Gallery from "./components/Gallery";
import Reviews from "./components/Reviews";
import ContactCTA from "./components/ContactCTA";
import Footer from "./components/Footer";

export default function App() {
  const handleNavClick = (sectionId: string) => {
    // If scrolling to top (hero)
    if (sectionId === "hero") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const element = document.getElementById(sectionId);
    if (element) {
      // Offset slightly for the fixed header
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = elementPosition - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  const handleExploreClick = () => {
    handleNavClick("location");
  };

  return (
    <div className="min-h-screen bg-carta text-inchiostro font-sans selection:bg-verde-pino/20 selection:text-verde-pino">
      {/* 1. HEADER (Trasparente -> Solido/Sfocato su Scroll) */}
      <Header onNavClick={handleNavClick} />

      {/* 2. HERO SECTION (Zoom Ken Burns + Overlay) */}
      <Hero onExploreClick={handleExploreClick} />

      {/* Main Content Wrapper with elegant layout animations */}
      <main id="main-content">
        {/* 3. CHI SIAMO (Spazio Bianco, Gestione al femminile, 3 Statistiche) */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 0.8 }}
        >
          <About />
        </motion.div>

        {/* 4. IMMAGINE A PIENA LARGHEZZA (Breathing pause con foto buffet) */}
        <VisualBreak />

        {/* 5. SERVIZI (Design piatto, linee sottili, numerazione elegante) */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 0.8 }}
        >
          <Services />
        </motion.div>

        {/* 6. LOCATION (2 colonne, caratteristiche, tag fisici, capienza in evidenza) */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 0.8 }}
        >
          <Location />
        </motion.div>

        {/* 7. GALLERIA (Masonry, click-lightbox con frecce, hover-labels) */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 0.8 }}
        >
          <Gallery />
        </motion.div>

        {/* 8. RECENSIONI (Slider di una citazione alla volta in corsivo con dots) */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 0.8 }}
        >
          <Reviews />
        </motion.div>

        {/* 9 & 10. CTA FINALE & CONTATTI (Sfondo scuro CTA, Dati reali + Google Maps Live iframe) */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 0.8 }}
        >
          <ContactCTA />
        </motion.div>
      </main>

      {/* 11. FOOTER (Riga minimale, copyright, brand-tagline) */}
      <Footer />
    </div>
  );
}
