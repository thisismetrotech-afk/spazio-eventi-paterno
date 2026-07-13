import React from "react";
import cateringImage from "../assets/images/catering_buffet_1783935214197.jpg";

export default function VisualBreak() {
  return (
    <section id="visual-break" className="relative w-full h-[55vh] md:h-[65vh] overflow-hidden bg-inchiostro">
      {/* Visual pause full-width image with slight parallax-like feel */}
      <img
        src={cateringImage}
        alt="Dettaglio allestimento e buffet Spazio Eventi"
        referrerPolicy="no-referrer"
        className="w-full h-full object-cover object-center scale-100 filter brightness-90"
      />
      
      {/* Soft overlay representing quiet minimalist luxury */}
      <div className="absolute inset-0 bg-gradient-to-t from-inchiostro/40 to-transparent"></div>
      
      {/* Small subtle caption in bottom-right matching editorial layout */}
      <div className="absolute bottom-6 right-6 md:right-12 text-white/80 font-mono text-[9px] uppercase tracking-widest bg-inchiostro/50 backdrop-blur-xs px-3 py-1.5 border border-white/10">
        Catering e buffet su richiesta • Paternò
      </div>
    </section>
  );
}
