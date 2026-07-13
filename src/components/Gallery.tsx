import React, { useState } from "react";
import { X, ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

import img1 from "../assets/images/hero_venue_hall_1783935171667.jpg";
import img2 from "../assets/images/baby_shower_decor_1783935185109.jpg";
import img3 from "../assets/images/birthday_elegant_blue_gold_1783935198649.jpg";
import img4 from "../assets/images/catering_buffet_1783935214197.jpg";

interface GalleryItem {
  id: number;
  src: string;
  title: string;
  subtitle: string;
  aspect: string; // Tailwind class for layout
}

export default function Gallery() {
  const [activePhotoIndex, setActivePhotoIndex] = useState<number | null>(null);

  const galleryItems: GalleryItem[] = [
    {
      id: 0,
      src: img1,
      title: "La Sala Ricevimenti",
      subtitle: "Arredamento minimale con sedute Chiavari",
      aspect: "aspect-video md:aspect-[4/3]",
    },
    {
      id: 1,
      src: img2,
      title: "Dettaglio Baby Shower",
      subtitle: "Neon 'Oh Baby' su parete sintetica verde",
      aspect: "aspect-square",
    },
    {
      id: 2,
      src: img3,
      title: "Allestimento Blu & Oro",
      subtitle: "Tavolo di compleanno con finiture d'oro",
      aspect: "aspect-[4/3] md:aspect-square",
    },
    {
      id: 3,
      src: img4,
      title: "Presentazione Catering",
      subtitle: "Buffet gourmet salato e pasticceria fine",
      aspect: "aspect-[3/4]",
    },
  ];

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activePhotoIndex !== null) {
      setActivePhotoIndex((prev) => (prev === 0 ? galleryItems.length - 1 : (prev as number) - 1));
    }
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activePhotoIndex !== null) {
      setActivePhotoIndex((prev) => (prev === galleryItems.length - 1 ? 0 : (prev as number) + 1));
    }
  };

  return (
    <section id="galleria" className="bg-carta py-24 md:py-36 border-b border-pietra/20">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Title and Intro */}
        <div className="mb-16 md:mb-24 flex flex-col md:flex-row md:items-baseline justify-between gap-4">
          <div>
            <span className="text-[10px] uppercase tracking-[0.25em] text-verde-pino font-semibold mb-3 block">
              PORTFOLIO EVENTI
            </span>
            <h2 className="font-display text-4xl md:text-5xl text-inchiostro font-normal tracking-tight">
              Ispirazione per il <br />
              tuo prossimo <span className="italic font-light">momento.</span>
            </h2>
          </div>
          <p className="font-sans text-xs uppercase tracking-widest text-inchiostro-tenue max-w-xs md:text-right">
            Ogni allestimento è unico ed interamente ideato e realizzato dalle proprietarie.
          </p>
        </div>

        {/* Masonry Columns (Tailwind columns-1 sm:columns-2 gap-6) */}
        <div className="columns-1 sm:columns-2 gap-8 space-y-8">
          {galleryItems.map((item, index) => (
            <div
              key={item.id}
              onClick={() => setActivePhotoIndex(index)}
              className="relative break-inside-avoid block border border-pietra bg-carta-scura p-2 group overflow-hidden cursor-pointer"
            >
              <div className={`relative overflow-hidden ${item.aspect} w-full`}>
                <img
                  src={item.src}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-103"
                />

                {/* Cover Overlay visible ONLY on hover */}
                <div className="absolute inset-0 bg-inchiostro/80 opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex flex-col justify-between p-6 z-10">
                  <div className="flex justify-end">
                    <Maximize2 className="w-4 h-4 text-white/60" />
                  </div>
                  <div className="text-left text-white">
                    <h4 className="font-display text-xl font-normal tracking-tight mb-1">
                      {item.title}
                    </h4>
                    <p className="font-sans text-xs text-white/70 tracking-wide font-light">
                      {item.subtitle}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* LIGHTBOX MODAL */}
      <AnimatePresence>
        {activePhotoIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActivePhotoIndex(null)}
            className="fixed inset-0 z-50 bg-inchiostro/95 backdrop-blur-md flex items-center justify-center p-4 md:p-12"
          >
            {/* Close Button */}
            <button
              onClick={() => setActivePhotoIndex(null)}
              className="absolute top-6 right-6 text-white/70 hover:text-white p-2 focus:outline-hidden"
              aria-label="Chiudi galleria"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Prev Arrow */}
            <button
              onClick={handlePrev}
              className="absolute left-4 md:left-8 text-white/50 hover:text-white p-3 bg-white/5 rounded-full backdrop-blur-xs transition-colors focus:outline-hidden"
              aria-label="Immagine precedente"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Lightbox Content Container */}
            <motion.div
              key={activePhotoIndex}
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 180 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl max-h-[80vh] flex flex-col items-center"
            >
              <img
                src={galleryItems[activePhotoIndex].src}
                alt={galleryItems[activePhotoIndex].title}
                referrerPolicy="no-referrer"
                className="max-w-full max-h-[70vh] object-contain border border-white/10"
              />
              
              <div className="text-center text-white mt-4 max-w-md">
                <h3 className="font-display text-xl md:text-2xl font-light">
                  {galleryItems[activePhotoIndex].title}
                </h3>
                <p className="font-sans text-xs text-white/60 tracking-wider uppercase mt-1">
                  {galleryItems[activePhotoIndex].subtitle}
                </p>
              </div>
            </motion.div>

            {/* Next Arrow */}
            <button
              onClick={handleNext}
              className="absolute right-4 md:right-8 text-white/50 hover:text-white p-3 bg-white/5 rounded-full backdrop-blur-xs transition-colors focus:outline-hidden"
              aria-label="Immagine successiva"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Index Counter */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/60 font-mono text-xs">
              {activePhotoIndex + 1} / {galleryItems.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
