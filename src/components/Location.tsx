import React from "react";
import { motion } from "motion/react";
import babyShowerImage from "../assets/images/baby_shower_decor_1783935185109.jpg";

export default function Location() {
  const characteristics = [
    {
      title: "Arredi e Sedute Chiavari",
      desc: "Eleganti sedute Chiavari bianche che donano un aspetto raffinato, pulito e lussuoso alla sala.",
    },
    {
      title: "Parete Scenografica in Erba Sintetica",
      desc: "Un elemento distintivo e scenografico, perfetto come sfondo per foto memorabili del tuo evento.",
    },
    {
      title: "Illuminazione Soffusa e Sospensioni",
      desc: "Sospensioni di design e luci calde regolabili per creare atmosfere intime ed eleganti.",
    },
    {
      title: "Catering & Buffet Personalizzato",
      desc: "Ampia scelta gastronomica su richiesta: pasticceria salata, lasagne, taglieri di salumi e dolci artigianali.",
    },
    {
      title: "Area Gioco per Bambini",
      desc: "Uno spazio sicuro dotato di gonfiabile per intrattenere i più piccoli in tutta tranquillità.",
    },
    {
      title: "Posizione Centrale & Parcheggio",
      desc: "Situato nel cuore di Paternò in Corso Sicilia, facile da raggiungere e con ampie possibilità di parcheggio.",
    },
  ];

  const tags = [
    "Sedute Chiavari",
    "Parete Scenografica",
    "Angolo foto",
    "Illuminazione Soffusa",
    "Buffet su richiesta",
    "Area bimbi",
    "Parcheggio comodo",
  ];

  return (
    <section id="location" className="bg-carta-scura py-24 md:py-36 border-b border-pietra/20">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Title */}
        <div className="mb-16 md:mb-20">
          <span className="text-[10px] uppercase tracking-[0.25em] text-verde-pino font-semibold mb-3 block">
            LO SPAZIO
          </span>
          <h2 className="font-display text-4xl md:text-5xl text-inchiostro font-normal tracking-tight">
            Un'atmosfera pensata <br />
            per <span className="italic font-light">ogni dettaglio.</span>
          </h2>
        </div>

        {/* 2 Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Authentic image representing the space */}
          <div className="lg:col-span-5 w-full">
            <div className="relative group overflow-hidden border border-pietra/50 bg-carta p-2">
              <img
                src={babyShowerImage}
                alt="Allestimento scenografico con neon Oh Baby e parete verde"
                referrerPolicy="no-referrer"
                className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-102"
              />
              <div className="absolute top-6 left-6 bg-inchiostro text-carta font-mono text-[9px] uppercase tracking-widest px-3 py-1 border border-white/10">
                La colonna scenografica
              </div>
            </div>
            
            {/* Note on Capacity (Honest, Unconfirmed) */}
            <div className="mt-6 p-4 border border-pietra/50 bg-carta/50 text-left">
              <span className="font-mono text-[10px] uppercase tracking-widest text-inchiostro-tenue block mb-1">
                INFORMAZIONI DI SERVIZIO
              </span>
              <p className="font-sans text-xs text-inchiostro-tenue leading-relaxed">
                Capienza massima della sala: <span className="font-medium text-inchiostro">[Capienza da confermare su richiesta]</span>. Vi invitiamo a contattarci per valutare insieme la configurazione ideale in base al tipo di evento.
              </p>
            </div>
          </div>

          {/* Right Column: Characteristics list */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-10">
              {characteristics.map((char) => (
                <div key={char.title} className="flex flex-col text-left">
                  <h3 className="font-display text-xl font-normal text-inchiostro mb-2">
                    {char.title}
                  </h3>
                  <p className="font-sans text-xs text-inchiostro-tenue leading-relaxed">
                    {char.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* Tags Row */}
            <div className="mt-12 pt-10 border-t border-pietra/50">
              <span className="font-sans text-[10px] uppercase tracking-[0.2em] text-inchiostro-tenue block mb-4 text-left">
                SERVIZI COMPRESI & OPZIONI
              </span>
              <div className="flex flex-wrap gap-2.5">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-sans text-[10px] text-inchiostro bg-pietra px-3 py-1.5 rounded-full uppercase tracking-wider font-medium hover:bg-verde-pino hover:text-carta transition-all duration-300 cursor-default"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
