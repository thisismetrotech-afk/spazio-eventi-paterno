import React from "react";
import { motion } from "motion/react";

export default function About() {
  return (
    <section id="chi-siamo" className="bg-carta py-24 md:py-36 border-b border-pietra/20">
      <div className="max-w-4xl mx-auto px-6 text-center">
        {/* Subtle Section Tag */}
        <span className="text-[10px] uppercase tracking-[0.25em] text-verde-pino font-semibold mb-6 block">
          L'ESSENZA DI SPAZIO EVENTI
        </span>

        {/* The core philosophy statement (high-impact editorial text) */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="font-display text-2xl sm:text-3xl md:text-4xl text-inchiostro font-light leading-relaxed tracking-tight mb-16 max-w-3xl mx-auto"
        >
          Nato e guidato da una sensibilità interamente <span className="italic">al femminile</span>, la nostra sala è pensata per offrire un’esperienza esclusiva, dove l’accoglienza premurosa, la sartorialità dell'allestimento e l'assoluta precisione nei dettagli si fondono per dare vita a celebrazioni impeccabili.
        </motion.p>

        {/* Thin divider line */}
        <div className="w-16 h-[1px] bg-pietra mx-auto mb-16"></div>

        {/* The 3 Highlighted Stats - Framed in an elegant, geometrically balanced grid container */}
        <div id="stats-container" className="grid grid-cols-1 sm:grid-cols-3 border-t border-b border-pietra divide-y sm:divide-y-0 sm:divide-x divide-pietra">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-col items-center py-8 sm:py-10"
          >
            <a
              href="https://www.google.com/search?sca_esv=20b4b65056ec4911&sxsrf=APpeQnvQ1dWlZ46czOoYdUjZe0-HLaE2CQ:1783935932745&q=Spazio+Eventi+Paterno%27+corso+sicilia+Recensioni&rflfq=1&num=20&stick=H4sIAAAAAAAAAONgkxI2tjCwNDEzsDAzN7MwMTazMDcz2cDI-IpRP7ggsSozX8G1LDWvJFMhILEktSgvX10hOb-oOF-hODM5MyczUSEoNTk1rzgzPy9zESupOgDuZanTfgAAAA&rldimm=3809460867684368764&tbm=lcl&hl=it-IT&sa=X&ved=2ahUKEwiPwMqcr8-VAxUqgv0HHRVXKXQQ9fQKegQIOBAG#lkt=LocalPoiReviews"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center group focus:outline-hidden"
            >
              <span className="font-display text-5xl md:text-6xl font-normal text-inchiostro tracking-tight group-hover:text-verde-pino transition-colors duration-300">
                4,9★
              </span>
              <span className="text-[10px] font-sans uppercase tracking-[0.2em] text-inchiostro-tenue mt-3 group-hover:text-verde-pino transition-colors duration-300">
                Valutazione Google
              </span>
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col items-center py-8 sm:py-10"
          >
            <a
              href="https://www.google.com/search?sca_esv=20b4b65056ec4911&sxsrf=APpeQnvQ1dWlZ46czOoYdUjZe0-HLaE2CQ:1783935932745&q=Spazio+Eventi+Paterno%27+corso+sicilia+Recensioni&rflfq=1&num=20&stick=H4sIAAAAAAAAAONgkxI2tjCwNDEzsDAzN7MwMTazMDcz2cDI-IpRP7ggsSozX8G1LDWvJFMhILEktSgvX10hOb-oOF-hODM5MyczUSEoNTk1rzgzPy9zESupOgDuZanTfgAAAA&rldimm=3809460867684368764&tbm=lcl&hl=it-IT&sa=X&ved=2ahUKEwiPwMqcr8-VAxUqgv0HHRVXKXQQ9fQKegQIOBAG#lkt=LocalPoiReviews"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center group focus:outline-hidden"
            >
              <span className="font-display text-5xl md:text-6xl font-normal text-inchiostro tracking-tight group-hover:text-verde-pino transition-colors duration-300">
                176
              </span>
              <span className="text-[10px] font-sans uppercase tracking-[0.2em] text-inchiostro-tenue mt-3 group-hover:text-verde-pino transition-colors duration-300">
                Recensioni Reali
              </span>
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col items-center py-8 sm:py-10"
          >
            <span className="font-display text-5xl md:text-6xl font-normal text-inchiostro tracking-tight">
              24/7
            </span>
            <span className="text-[10px] font-sans uppercase tracking-[0.2em] text-inchiostro-tenue mt-3">
              Su Prenotazione
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
