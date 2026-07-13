import React, { useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

export default function Services() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const servicesData = [
    {
      num: "01",
      title: "Compleanni",
      description: "Allestimenti su misura ispirati ai temi preferiti dei più piccoli o eleganti palette blu e oro con palloncini scenografici per feste memorabili.",
    },
    {
      num: "02",
      title: "Baby shower",
      description: "La magia dell'attesa ricreata con raffinati elementi decorativi, archi di palloncini organici e scritte luminose a neon personalizzate.",
    },
    {
      num: "03",
      title: "Addio al nubilato / celibato",
      description: "Un'atmosfera chic ed esclusiva caratterizzata da dettagli scenografici, un buffet riservato e una sofisticata illuminazione d'atmosfera.",
    },
    {
      num: "04",
      title: "Ricorrenze private / anniversari",
      description: "Festeggiamenti personalizzati e anniversari intimi progettati con dedizione per valorizzare ogni pietra miliare della tua vita.",
    },
  ];

  return (
    <section id="servizi" className="bg-carta py-24 md:py-36 border-b border-pietra/20">
      <div className="max-w-5xl mx-auto px-6 md:px-12">
        {/* Section Heading */}
        <div className="mb-16 md:mb-24 flex flex-col md:flex-row md:items-baseline justify-between gap-4">
          <div className="max-w-md">
            <span className="text-[10px] uppercase tracking-[0.25em] text-verde-pino font-semibold mb-3 block">
              I NOSTRI SERVIZI
            </span>
            <h2 className="font-display text-4xl md:text-5xl text-inchiostro font-normal tracking-tight">
              Sartorialità in ogni <br />
              <span className="italic font-light">allestimento.</span>
            </h2>
          </div>
          <p className="font-sans text-xs uppercase tracking-widest text-inchiostro-tenue max-w-xs md:text-right">
            Ogni momento speciale viene progettato da zero intorno alle vostre preferenze.
          </p>
        </div>

        {/* 
          <!-- Eventuale sezione eventi aziendali, da confermare in futuro. Non pubblicata per ora -->
        */}

        {/* Elegant Flat List of Services */}
        <div className="border-t border-pietra">
          {servicesData.map((service, index) => (
            <div
              key={service.num}
              className="relative border-b border-pietra py-10 md:py-12 transition-all duration-300"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {/* Subtle hover background transition (using our light accent) */}
              <div
                className={`absolute inset-0 -mx-6 px-6 transition-all duration-500 bg-carta-scura/40 opacity-0 ${
                  hoveredIndex === index ? "opacity-100 scale-100" : "scale-[0.98]"
                }`}
                style={{ zIndex: 0 }}
              ></div>

              <div className="relative z-10 flex flex-col md:flex-row md:items-center gap-6 md:gap-12 justify-between">
                {/* Number & Title */}
                <div className="flex items-baseline gap-6 md:gap-12 min-w-[320px]">
                  <span className="font-mono text-xs text-inchiostro-tenue tracking-widest">
                    {service.num}
                  </span>
                  <h3 className="font-display text-2xl md:text-3xl font-normal text-inchiostro">
                    {service.title}
                  </h3>
                </div>

                {/* Description */}
                <p className="font-sans text-sm text-inchiostro-tenue max-w-xl leading-relaxed">
                  {service.description}
                </p>

                {/* Elegant Minimal Link Trigger */}
                <div className="md:text-right">
                  <a
                    href="https://wa.me/393773945391"
                    target="_blank"
                    referrerPolicy="no-referrer"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-1 text-[11px] uppercase tracking-widest font-medium transition-colors duration-300 ${
                      hoveredIndex === index ? "text-verde-pino" : "text-inchiostro-tenue"
                    }`}
                  >
                    Dettagli
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
