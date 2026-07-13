import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";

interface Review {
  quote: string;
  author: string;
  role: string;
}

export default function Reviews() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const reviews: Review[] = [
    {
      quote: "La gentilezza e l’attenzione delle proprietarie sono il vero cuore di questo spazio. Una gestione interamente al femminile che si traduce in cure meticolose, massima flessibilità ed un allestimento sartoriale dei tavoli e dei palloncini che ha lasciato tutti i nostri ospiti a bocca aperta.",
      author: "Stefania B.",
      role: "Genitore & Ospite",
    },
    {
      quote: "Location pulitissima, moderna e arredata con un gusto eccezionale. Abbiamo festeggiato qui il primo compleanno di mio figlio: l'angolo foto personalizzato a tema era un piccolo capolavoro di design e l’area giochi con il gonfiabile ha garantito il divertimento dei bimbi in totale sicurezza.",
      author: "Vincenzo R.",
      role: "Recensione Google",
    },
    {
      quote: "Il buffet su richiesta è stato eccellente, con ingredienti freschi, taglieri ben disposti e ottimi sfizi salati. Le iconiche sedute Chiavari bianche conferiscono un tono elegante ed esclusivo che distingue nettamente Spazio Eventi da qualsiasi altra sala feste a Paternò.",
      author: "Maria T.",
      role: "Ospite privato",
    },
    {
      quote: "Allestimento spettacolare per il nostro Baby Shower! La parete con la scritta neon 'Oh Baby' circondata dal verde sintetico è stata l'attrazione fotografica dell'evento. Le proprietarie ti accolgono come in famiglia e pianificano ogni singolo dettaglio affinché tutto sia perfetto.",
      author: "Alessia G.",
      role: "Futura Mamma",
    },
  ];

  // Auto-play reviews every 7 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev === reviews.length - 1 ? 0 : prev + 1));
    }, 7000);
    return () => clearInterval(timer);
  }, [reviews.length]);

  return (
    <section id="recensioni" className="bg-carta-scura py-24 md:py-36 border-b border-pietra/20">
      <div className="max-w-4xl mx-auto px-6 text-center">
        {/* Subtle label */}
        <span className="text-[10px] uppercase tracking-[0.25em] text-verde-pino font-semibold mb-6 block">
          COSA DICE CHI CI SCEGLIE
        </span>

        {/* Large Decorative Quotes Symbol */}
        <div className="font-display text-7xl text-pietra/80 select-none leading-none -mb-2">
          “
        </div>

        {/* Slider container with fixed height limits to prevent layout jumping */}
        <div className="min-h-[220px] md:min-h-[160px] flex items-center justify-center relative px-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col items-center justify-center"
            >
              {/* Quote text in elegant display serif and italics */}
              <blockquote className="font-display text-xl sm:text-2xl md:text-3xl italic text-inchiostro font-light leading-relaxed max-w-2xl">
                {reviews[currentIndex].quote}
              </blockquote>

              {/* Author & Context */}
              <cite className="not-italic mt-8 flex items-center gap-2">
                <span className="font-sans text-xs uppercase tracking-widest font-semibold text-inchiostro">
                  {reviews[currentIndex].author}
                </span>
                <span className="w-1.5 h-[1px] bg-pietra"></span>
                <span className="font-sans text-[11px] text-inchiostro-tenue tracking-wider">
                  {reviews[currentIndex].role}
                </span>
              </cite>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Clickable Dots below */}
        <div className="flex justify-center items-center gap-3 mt-12">
          {reviews.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`h-2 transition-all duration-300 rounded-full cursor-pointer ${
                currentIndex === index ? "w-6 bg-verde-pino" : "w-2 bg-pietra hover:bg-inchiostro-tenue"
              }`}
              aria-label={`Vai alla recensione ${index + 1}`}
            ></button>
          ))}
        </div>

        {/* Read All Google Reviews Button (Elegant & Minimalist) */}
        <div className="mt-14">
          <a
            href="https://www.google.com/search?sca_esv=20b4b65056ec4911&sxsrf=APpeQnvQ1dWlZ46czOoYdUjZe0-HLaE2CQ:1783935932745&q=Spazio+Eventi+Paterno%27+corso+sicilia+Recensioni&rflfq=1&num=20&stick=H4sIAAAAAAAAAONgkxI2tjCwNDEzsDAzN7MwMTazMDcz2cDI-IpRP7ggsSozX8G1LDWvJFMhILEktSgvX10hOb-oOF-hODM5MyczUSEoNTk1rzgzPy9zESupOgDuZanTfgAAAA&rldimm=3809460867684368764&tbm=lcl&hl=it-IT&sa=X&ved=2ahUKEwiPwMqcr8-VAxUqgv0HHRVXKXQQ9fQKegQIOBAG#lkt=LocalPoiReviews"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 text-xs uppercase tracking-widest font-semibold border border-pietra text-inchiostro hover:bg-verde-pino hover:text-white hover:border-verde-pino transition-all duration-300"
          >
            <span>Leggi le recensioni su Google</span>
            <span className="text-[10px]">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}
